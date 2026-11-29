// TrueSize — AI pipeline.
// Stage 02 (embedding) and stage 03 (reasoning) talk to the Google Gemini API.
// Constraints: free-tier quota is about 5 requests/minute, so an analysis costs
// exactly 2 calls, retries are backoff-based, and three models fail over in
// sequence because free-tier endpoints go 503 during demand spikes.

import { API_KEY, MODELS, EMBED_MODEL } from './config.js';

const BASE = 'https://generativelanguage.googleapis.com/v1beta';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * POST with backoff. 429/503 are retryable, anything else fails immediately
 * so the model failover loop can move on to the next model.
 */
async function post(path, body, { tries = 1 } = {}) {
  let lastErr;
  for (let attempt = 0; attempt < tries; attempt++) {
    if (attempt) await sleep(600 * 2 ** attempt);
    let res;
    try {
      res = await fetch(`${BASE}/${path}?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
    } catch (e) {
      lastErr = e; // network error: worth one more shot
      continue;
    }
    if (res.ok) return res.json();
    const err = await res.json().catch(() => ({}));
    const code = err?.error?.code || res.status;
    lastErr = new Error(`${code}: ${err?.error?.message || res.statusText}`);
    if (code === 429 || code === 503 || code >= 500) continue;
    throw lastErr;
  }
  throw lastErr || new Error('request failed');
}

// ---------------------------------------------------------------- stage 02

export const EMBED_DIM = 512;

/**
 * Vectors a batch of texts in ONE request. Used for the customer profile
 * query and for reviews pasted into the custom product form.
 */
export async function embedTexts(texts) {
  const data = await post(`models/${EMBED_MODEL}:batchEmbedContents`, {
    requests: texts.map((t) => ({
      model: `models/${EMBED_MODEL}`,
      content: { parts: [{ text: t }] },
      outputDimensionality: EMBED_DIM,
    })),
  }, { tries: 3 });
  return (data.embeddings || []).map((e) => e.values);
}

// ---------------------------------------------------------------- stage 03

const SCHEMA = {
  type: 'OBJECT',
  properties: {
    recommendedSize: { type: 'STRING' },
    direction: { type: 'STRING', enum: ['runs-small', 'true-to-size', 'runs-large'] },
    returnRisk: { type: 'INTEGER' },
    confidence: { type: 'INTEGER' },
    verdictLine: { type: 'STRING' },
    notes: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          note: { type: 'STRING' },
          evidence: { type: 'STRING' },
          reviewIndex: { type: 'INTEGER' },
        },
        required: ['note', 'evidence', 'reviewIndex'],
      },
    },
    crossBrand: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: { brand: { type: 'STRING' }, equivalent: { type: 'STRING' } },
        required: ['brand', 'equivalent'],
      },
    },
    washAdvice: { type: 'STRING' },
    questionToAsk: { type: 'STRING' },
  },
  required: [
    'recommendedSize', 'direction', 'returnRisk', 'confidence',
    'verdictLine', 'notes', 'crossBrand', 'washAdvice', 'questionToAsk',
  ],
};

export function buildPrompt({ product, chart, reviews, profile, custom }) {
  const lines = [];
  lines.push(`You are the fit engine of TrueSize. Decide the recommended size and the return risk for one product from a ${custom ? 'customer-pasted' : 'demo'} catalogue.`);
  lines.push('');
  lines.push(`PRODUCT: ${product}`);
  lines.push(`SIZE CHART (all measurements in cm):\n${chart}`);
  lines.push('');
  lines.push('FIT SIGNALS (retrieved fit reviews, one per line: index | author profile | verdict | text):');
  reviews.forEach((r, i) => lines.push(`[${i}] ${r.profile} | ${r.verdict} | ${r.text}`));
  lines.push('');
  lines.push('CUSTOMER PROFILE:');
  lines.push(`height ${profile.height}cm, weight ${profile.weight}kg, usually size ${profile.usualSize} at ${profile.usualBrand}, size in the cart: ${profile.targetSize}, washes at 40°C often: ${profile.wash === 'yes' ? 'yes' : 'no'}${profile.notes ? `, notes: ${profile.notes}` : ''}`);
  lines.push('');
  lines.push('RULES:');
  lines.push('- All answers in English.');
  lines.push('- The customer only gave height and weight: never invent bust, waist or hip measurements. Say so through the confidence score instead.');
  lines.push('- Evidence hierarchy: 1) verdict of the reviews whose profile is closest to this customer, 2) the brand direction derived from the reviews, 3) declared shrinkage, 4) the size chart. If two similar profiles say true-to-size, do not jump a size just because the customer washes at 40°C.');
  lines.push('- returnRisk = probability that this order comes back, 0-100. Weigh the gap between the size in the cart and the customer profile, declared shrinkage and how well the retrieved reviews match.');
  lines.push('- confidence = 0-100: how well the available data supports the call. If no retrieved review matches this body type, lower it.');
  lines.push("- notes: maximum 3. Every note quotes the exact evidence of one review, and reviewIndex must be correct.");
  lines.push('- crossBrand: 2-3 rows mapping this size onto other brands the customer shops at.');
  lines.push('- verdictLine: one single human sentence the customer can act on right away.');
  lines.push('- questionToAsk: the one question this customer should ask the seller before paying.');
  lines.push('- Reply with the JSON only.');
  return lines.join('\n');
}

/** One model, one body: tries 1 (fast failover) or more (backoff). */
async function attempt(model, body, tries) {
  const data = await post(`models/${model}:generateContent`, body, { tries });
  const text = data?.candidates?.[0]?.content?.parts
    ?.map((p) => p.text || '').join('').trim();
  if (!text) throw new Error('empty response');
  return { ...JSON.parse(text), modelUsed: data?.modelVersion || model };
}

/** Stage 03: reasoning with a constrained JSON schema. */
export async function reason(payload) {
  const body = {
    contents: [{ role: 'user', parts: [{ text: buildPrompt(payload) }] }],
    generationConfig: {
      temperature: 0.15,
      maxOutputTokens: 1400,
      thinkingConfig: { thinkingBudget: 0 },
      responseMimeType: 'application/json',
      responseSchema: SCHEMA,
    },
  };

  let lastErr;
  // Pass 1: race all three models at once, first valid JSON wins. Serial
  // failover cost 15-20s on 503 spikes; the race keeps the first answer at
  // single-call latency and burns quota only when models are actually down.
  const raced = await Promise.allSettled(MODELS.map((m) => attempt(m, body, 1)));
  const winner = raced.find((r) => r.status === 'fulfilled');
  if (winner) return winner.value;
  lastErr = raced.map((r) => r.reason).find(Boolean) || new Error('empty response');

  // Pass 2: everyone was busy, wait and walk the list again with backoff.
  for (const model of MODELS) {
    await sleep(1200);
    try {
      return await attempt(model, body, 2);
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error('no model available');
}

/** Free-text follow-up after the analysis: one extra call, context included. */
export async function askExpert({ context, question }) {
  const body = {
    contents: [{
      role: 'user',
      parts: [{ text: `${context}\n\nCUSTOMER QUESTION: ${question}\nAnswer in English, maximum 3 sentences, no markdown.` }],
    }],
    generationConfig: { temperature: 0.4, maxOutputTokens: 500, thinkingConfig: { thinkingBudget: 0 } },
  };
  let lastErr;
  for (const model of MODELS) {
    try {
      const data = await post(`models/${model}:generateContent`, body, { tries: 2 });
      const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
      if (text) return text;
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error('fit expert unavailable right now');
}

/*
This document was developed with the assistance of generative AI tools for research, structuring, and content generation. Final content has been reviewed and validated by the author. Full compliance with: Reg. (EU) 2024/1689 (AI Act) Art. 50 · Italian Law 132/2025 Art. 13 · EU Code of Practice on AI Transparency (2026) · U.S. AI Labeling Act (S. 4915) · U.S. H.R.8479 · U.S. Executive Order on AI (Dec 2025) · California TFAIA & AB 2013 (eff. Jan 2026).
*/

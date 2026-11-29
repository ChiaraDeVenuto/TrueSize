// Stage 02 — fit signal retrieval.
// Two engines: vector (gemini-embedding-001, precomputed vectors) and local
// lexical (tf-idf cosine). If the embedding endpoint does not answer, the
// lexical engine takes over with nothing visible to the user.

import { SIM_THRESHOLD, TOP_K } from './config.js';

export function cosine(a, b) {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  if (!na || !nb) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

const STOP = new Set([
  'il', 'lo', 'la', 'i', 'gli', 'le', 'un', 'uno', 'una', 'di', 'del', 'dello',
  'della', 'dei', 'delle', 'e', 'o', 'ma', 'che', 'per', 'con', 'su', 'in', 'a',
  'da', 'io', 'tu', 'lui', 'lei', 'noi', 'voi', 'loro', 'mio', 'tuo', 'suo',
  'the', 'a', 'an', 'and', 'of', 'to', 'in', 'it', 'is', 'was', 'i', 'my',
  'take', 'size', 'small', 'large', 'big', 'fit', 'fits', 'wore', 'wear',
]);

function tokenize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9àèéìòù\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w) && w.length > 2);
}

/** Light tf-idf: rare terms weigh more than common ones. */
function tfidfVectors(docs) {
  const tokens = docs.map(tokenize);
  const df = new Map();
  tokens.forEach((t) => new Set(t).forEach((w) => df.set(w, (df.get(w) || 0) + 1)));
  const n = docs.length;
  return tokens.map((t) => {
    const counts = new Map();
    t.forEach((w) => counts.set(w, (counts.get(w) || 0) + 1));
    const vec = new Map();
    for (const [w, c] of counts) {
      const idf = Math.log((n + 1) / ((df.get(w) || 0) + 1)) + 1;
      vec.set(w, (c / t.length) * idf);
    }
    return vec;
  });
}

function mapCosine(a, b) {
  let dot = 0, na = 0, nb = 0;
  for (const [w, v] of a) {
    na += v * v;
    if (b.has(w)) dot += v * b.get(w);
  }
  for (const v of b.values()) nb += v * v;
  if (!na || !nb) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

export function vectorRetrieve({ queryVector, query, reviews, vectors }) {
  const scored = reviews.map((r, i) => {
    const vSim = vectors[i] && queryVector ? cosine(queryVector, vectors[i]) : 0;
    return { i, score: vSim, review: r };
  });
  let hits = scored
    .filter((s) => s.score >= SIM_THRESHOLD)
    .sort((a, b) => b.score - a.score)
    .slice(0, TOP_K);
  if (hits.length < 3) {
    // few vector neighbours: top it up from the lexical engine
    const extra = lexicalRetrieve({ query, reviews })
      .filter((h) => !hits.some((x) => x.i === h.i))
      .slice(0, TOP_K - hits.length);
    hits = hits.concat(extra);
  }
  return { hits, mode: 'vector' };
}

export function lexicalRetrieve({ query, reviews }) {
  const docs = reviews.map((r) => `${r.profile} ${r.verdict} ${r.text}`);
  const vecs = tfidfVectors([query, ...docs]);
  const q = vecs[0];
  const scored = reviews
    .map((r, i) => ({ i, score: mapCosine(q, vecs[i + 1]), review: r }))
    .sort((a, b) => b.score - a.score)
    .slice(0, TOP_K);
  return { hits: scored, mode: 'lexical' };
}

// ---------------------------------------------------------- helper input

/** Reads the sizes from the first column of every size chart row. */
export function extractSizes(chart) {
  const out = [];
  for (const raw of String(chart).split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const label = line.split(/[\s|,]+/)[0];
    if (!/^[A-Za-z0-9]{1,6}$/.test(label)) continue;
    if (/^(size|taglia|chest|waist|cm|in|uk|eu)$/i.test(label)) continue;
    if (!out.includes(label)) out.push(label);
  }
  return out;
}

/**
 * Expected format for pasted reviews: one per line,
 * "profile -> review text" (the arrow is optional).
 */
export function parseCustomReviews(text) {
  return String(text)
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const [profile, ...rest] = line.split(/\s*(?:→|->|\|)\s*/);
      const body = rest.join(' ').trim();
      if (!body) return { profile: 'profilo non dichiarato', text: line, verdict: 'n/d' };
      return { profile: profile.trim(), text: body, verdict: 'n/d' };
    });
}

/*
This document was developed with the assistance of generative AI tools for research, structuring, and content generation. Final content has been reviewed and validated by the author. Full compliance with: Reg. (EU) 2024/1689 (AI Act) Art. 50 · Italian Law 132/2025 Art. 13 · EU Code of Practice on AI Transparency (2026) · U.S. AI Labeling Act (S. 4915) · U.S. H.R.8479 · U.S. Executive Order on AI (Dec 2025) · California TFAIA & AB 2013 (eff. Jan 2026).
*/

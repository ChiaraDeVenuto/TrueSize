// TrueSize — analysis orchestration.
// Flow: input → normalisation → retrieval (vector, lexical fallback) →
// constrained reasoning → render. A local cache keeps the free-tier quota safe.

import { CATALOG } from '../data/catalog.js';
import { embedTexts, reason, askExpert } from './pipeline.js';
import {
  vectorRetrieve, lexicalRetrieve, extractSizes, parseCustomReviews,
} from './retrieval.js';

const $ = (sel) => document.querySelector(sel);

const state = {
  mode: 'catalog',
  productId: CATALOG[0]?.id || null,
  vectors: null,      // { productId: number[][] }
  lastAnalysis: null, // context for follow-up questions
};

const stageEls = [...document.querySelectorAll('#stages li')];
const statusEl = $('#status');

// ------------------------------------------------------------------ catalogue

function productTile(p) {
  const btn = document.createElement('button');
  btn.className = 'tile' + (p.id === state.productId ? ' is-active' : '');
  btn.dataset.id = p.id;
  btn.innerHTML = `
    <span class="tile-art" style="background:linear-gradient(140deg, ${p.palette[0]}, ${p.palette[1]})">
      <span class="tile-glyph">${p.gender === 'women' ? '♀' : '♂'}</span>
    </span>
    <span class="tile-info">
      <span class="tile-brand">${p.brand}</span>
      <span class="tile-name">${p.name}</span>
      <span class="tile-price">₹${p.price.toLocaleString('en-IN')}</span>
    </span>`;
  btn.addEventListener('click', () => {
    state.productId = p.id;
    document.querySelectorAll('.tile').forEach((t) => t.classList.toggle('is-active', t.dataset.id === p.id));
    fillSizes();
  });
  return btn;
}

function renderCatalog() {
  const wrap = $('#catalog');
  wrap.innerHTML = '';
  CATALOG.forEach((p) => wrap.appendChild(productTile(p)));
}

function currentProduct() {
  return CATALOG.find((p) => p.id === state.productId) || CATALOG[0];
}

function fillSizes() {
  const sel = $('#target-size');
  const chart = state.mode === 'custom'
    ? $('#custom-chart').value
    : (currentProduct()?.sizeChart || '');
  const sizes = extractSizes(chart);
  sel.innerHTML = '<option value="">— pick from the size chart —</option>' +
    sizes.map((s) => `<option>${s}</option>`).join('');
}

// --------------------------------------------------------------------- tabs

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    state.mode = tab.dataset.tab;
    document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('is-active', t === tab));
    $('#tab-catalog').classList.toggle('hidden', state.mode !== 'catalog');
    $('#tab-custom').classList.toggle('hidden', state.mode !== 'custom');
    fillSizes();
  });
});

$('#custom-chart').addEventListener('input', fillSizes);

// ------------------------------------------------------------------- profile

function readProfile() {
  return {
    height: $('#height').value.trim(),
    weight: $('#weight').value.trim(),
    usualSize: $('#usual-size').value.trim(),
    usualBrand: $('#usual-brand').value.trim(),
    targetSize: $('#target-size').value,
    wash: $('#wash').value,
    notes: $('#body-notes').value.trim(),
  };
}

function queryText(profile) {
  return [
    `${profile.height} cm tall, ${profile.weight} kg`,
    `usually size ${profile.usualSize} at ${profile.usualBrand}`,
    `checking size ${profile.targetSize} of this product`,
    profile.wash === 'yes' ? 'often washes at 40°C' : 'rarely washes at 40°C',
    profile.notes ? `notes: ${profile.notes}` : '',
  ].filter(Boolean).join(', ');
}

// ---------------------------------------------------------------- embeddings

async function loadVectors() {
  if (state.vectors) return state.vectors;
  try {
    const res = await fetch('./data/embeddings.json');
    if (!res.ok) throw new Error('not found');
    state.vectors = await res.json();
  } catch {
    state.vectors = {}; // lexical-only mode
  }
  return state.vectors;
}

// ----------------------------------------------------------------- analysis

function setStage(i) {
  stageEls.forEach((li, idx) => {
    li.classList.toggle('is-done', idx < i);
    li.classList.toggle('is-active', idx === i);
  });
}

function show(which) {
  $('#empty').classList.toggle('hidden', which !== 'empty');
  $('#loading').classList.toggle('hidden', which !== 'loading');
  $('#result').classList.toggle('hidden', which !== 'result');
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  const profile = readProfile();
  const isCustom = state.mode === 'custom';

  if (!profile.height || !profile.weight || !profile.usualSize) {
    statusEl.textContent = 'Fill in height, weight and your usual size first.';
    return;
  }
  if (!profile.targetSize) {
    statusEl.textContent = 'Pick the size you are checking from the size chart.';
    return;
  }

  const product = isCustom
    ? { id: 'custom', name: 'Pasted product', brand: 'custom', category: 'Custom', price: 0 }
    : currentProduct();
  const chart = isCustom ? $('#custom-chart').value.trim() : product.sizeChart;
  const reviews = isCustom
    ? parseCustomReviews($('#custom-reviews').value)
    : product.reviews;

  if (!chart || reviews.length < 2) {
    statusEl.textContent = isCustom
      ? 'Paste a size chart and at least 2 fit reviews.'
      : 'Product data unavailable.';
    return;
  }

  const t0 = performance.now();
  $('#run').disabled = true;
  show('loading');
  setStage(0);
  $('#load-note').textContent = `Catalogue: ${reviews.length} fit signals · free-tier model`;

  try {
    // --- stage 01: the raw chart travels inside the reasoning prompt
    await sleep(120);
    setStage(1);

    // --- stage 02: retrieval
    const q = queryText(profile);
    let hits;
    let mode = 'lexical';
    const allVectors = await loadVectors();
    const pv = !isCustom ? allVectors[product.id] : null;

    if (pv && pv.length === reviews.length) {
      try {
        const [qv] = await embedTexts([q]);
        ({ hits } = vectorRetrieve({ queryVector: qv, query: q, reviews, vectors: pv }));
        mode = 'vector';
      } catch {
        hits = lexicalRetrieve({ query: q, reviews }).hits;
        mode = 'lexical (fallback)';
      }
    } else {
      hits = lexicalRetrieve({ query: q, reviews }).hits;
      mode = isCustom ? 'lexical (pasted data)' : 'lexical (fallback)';
    }

    // --- stage 03: reasoning
    setStage(2);
    const analysis = await reason({
      product: `${product.brand} ${product.name} — ${product.category || ''}`.trim(),
      chart,
      reviews: hits.map((h) => h.review),
      profile,
      custom: isCustom,
    });

    const latency = Math.round(performance.now() - t0);
    renderResult({ analysis, product, profile, hits, mode, latency });
    state.lastAnalysis = { analysis, product, profile, hits, chart, mode, reviews };
    show('result');
    statusEl.textContent = 'Analysis done. You can ask the fit expert anything below.';
  } catch (err) {
    show(state.lastAnalysis ? 'result' : 'empty');
    statusEl.textContent = `Analysis failed (${err.message}). Run it again: the free-tier quota clears within a minute.`;
  } finally {
    $('#run').disabled = false;
    stageEls.forEach((li) => li.classList.remove('is-active', 'is-done'));
  }
}

// -------------------------------------------------------------------- render

const DIRECTION_LABEL = {
  'runs-small': 'Runs small',
  'true-to-size': 'True to size',
  'runs-large': 'Runs large',
};

function renderResult({ analysis, product, profile, hits, mode, latency }) {
  $('#r-product').textContent =
    `${product.brand} ${product.name} · for you: ${profile.height}cm ${profile.weight}kg`;
  $('#r-verdict').textContent = `Buy ${analysis.recommendedSize}`;
  $('#r-line').textContent = analysis.verdictLine;

  const risk = Math.max(0, Math.min(100, analysis.returnRisk));
  const arc = $('#gauge-arc');
  const len = 157;
  arc.style.stroke = risk <= 25 ? 'var(--good)' : risk <= 50 ? 'var(--warn)' : 'var(--bad)';
  arc.style.transition = 'stroke-dashoffset 900ms cubic-bezier(.2,.7,.3,1)';
  requestAnimationFrame(() => { arc.style.strokeDashoffset = String(len - (len * risk) / 100); });
  $('#r-risk').textContent = `${risk}%`;

  $('#r-badges').innerHTML = `
    <span class="badge badge-dir badge-${analysis.direction}">${DIRECTION_LABEL[analysis.direction] || analysis.direction}</span>
    <span class="badge">Confidence ${analysis.confidence}%</span>
    <span class="badge badge-soft">${escapeHtml(analysis.washAdvice)}</span>`;

  $('#r-notes').innerHTML = (analysis.notes || []).map((n) => `
    <li>
      <span class="note">${escapeHtml(n.note)}</span>
      <span class="quote">“${escapeHtml(n.evidence)}”${n.reviewIndex != null && hits[n.reviewIndex] ? ` <em>— ${escapeHtml(hits[n.reviewIndex].review.profile)}</em>` : ''}</span>
    </li>`).join('');

  $('#r-xbrand').innerHTML = (analysis.crossBrand || []).map((c) => `
    <div class="xrow"><span class="xbrand-name">${escapeHtml(c.brand)}</span><span class="xarrow">→</span><span class="xsize">${escapeHtml(c.equivalent)}</span></div>`).join('');

  $('#r-conf').textContent = `confidence ${analysis.confidence}%`;
  $('#r-latency').textContent = `${(latency / 1000).toFixed(1)}s · 2 calls`;
  $('#r-model').textContent = analysis.modelUsed || 'gemini';
  $('#r-retrieved').textContent =
    `retrieval: ${mode} · top ${hits.length}/${product.reviews?.length || hits.length}`;

  $('#expert-a').classList.add('hidden');
  $('#expert-q').value = '';
}

function escapeHtml(s) {
  const amp = '&', lt = '<', gt = '>', quot = String.fromCharCode(34), apos = String.fromCharCode(39);
  const map = { '&': amp + 'amp;', '<': lt + 'lt;', '>': gt + 'gt;', [quot]: quot + 'quot;', [apos]: apos + '#39;' };
  return String(s ?? '').replace(/[&<>"']/g, (c) => map[c]);
}

// ---------------------------------------------------------------- fit expert

async function askExpertHandler() {
  const q = $('#expert-q').value.trim();
  if (!q || !state.lastAnalysis) return;
  const { analysis, product, profile, hits } = state.lastAnalysis;
  const ctx = [
    `Product: ${product.brand} ${product.name}`,
    `Recommended size: ${analysis.recommendedSize} · return risk ${analysis.returnRisk}% · confidence ${analysis.confidence}%`,
    `Customer: ${queryText(profile)}`,
    `Fit signals: ${hits.map((h) => `${h.review.profile} → ${h.review.text}`).join(' / ')}`,
    `Wash advice: ${analysis.washAdvice}`,
  ].join('\n');

  const box = $('#expert-a');
  box.classList.remove('hidden');
  box.textContent = 'Reasoning over the fit signals…';
  $('#expert-go').disabled = true;
  try {
    box.textContent = await askExpert({ context: ctx, question: q });
  } catch (e) {
    box.textContent = `Fit expert unavailable: ${e.message}. Try again in a minute.`;
  } finally {
    $('#expert-go').disabled = false;
  }
}

// --------------------------------------------------------------------- boot

$('#run').addEventListener('click', run);
$('#expert-go').addEventListener('click', askExpertHandler);
$('#expert-q').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') askExpertHandler();
});

renderCatalog();
fillSizes();
show('empty');

/*
This document was developed with the assistance of generative AI tools for research, structuring, and content generation. Final content has been reviewed and validated by the author. Full compliance with: Reg. (EU) 2024/1689 (AI Act) Art. 50 · Italian Law 132/2025 Art. 13 · EU Code of Practice on AI Transparency (2026) · U.S. AI Labeling Act (S. 4915) · U.S. H.R.8479 · U.S. Executive Order on AI (Dec 2025) · California TFAIA & AB 2013 (eff. Jan 2026).
*/

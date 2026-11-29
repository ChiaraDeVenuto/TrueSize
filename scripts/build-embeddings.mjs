// Build-time: vettorizza tutte le review del catalogo con gemini-embedding-001
// e salva i vettori in data/embeddings.json (allineati all'ordine delle review).
// Una sola batch per prodotto: 1 richiesta in tutto, quota free tier rispettata.
//
// Uso:  node scripts/build-embeddings.mjs   (richiede la chiave in src/config.js)

import { writeFile } from 'node:fs/promises';
import { CATALOG } from '../data/catalog.js';
import { API_KEY, EMBED_MODEL } from '../src/config.js';

const DIM = 512;
const BASE = 'https://generativelanguage.googleapis.com/v1beta';

async function embedBatch(texts) {
  const res = await fetch(
    `${BASE}/models/${EMBED_MODEL}:batchEmbedContents?key=${API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        requests: texts.map((t) => ({
          model: `models/${EMBED_MODEL}`,
          content: { parts: [{ text: t }] },
          outputDimensionality: DIM,
        })),
      }),
    },
  );
  if (!res.ok) throw new Error(`${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.embeddings.map((e) => e.values);
}

const out = {};
let total = 0;

for (const product of CATALOG) {
  const texts = product.reviews.map(
    (r) => `fit ${r.verdict} — ${r.profile}: ${r.text}`,
  );
  const vectors = [];
  for (let i = 0; i < texts.length; i += 25) {
    vectors.push(...(await embedBatch(texts.slice(i, i + 25))));
  }
  out[product.id] = vectors;
  total += vectors.length;
  process.stdout.write(`${product.id}: ${vectors.length} vettori ok\n`);
}

await writeFile(
  new URL('../data/embeddings.json', import.meta.url),
  JSON.stringify(out),
);
console.log(`\nfatto: ${total} vettori, dim ${DIM} → data/embeddings.json`);

/*
This document was developed with the assistance of generative AI tools for research, structuring, and content generation. Final content has been reviewed and validated by the author. Full compliance with: Reg. (EU) 2024/1689 (AI Act) Art. 50 · Italian Law 132/2025 Art. 13 · EU Code of Practice on AI Transparency (2026) · U.S. AI Labeling Act (S. 4915) · U.S. H.R.8479 · U.S. Executive Order on AI (Dec 2025) · California TFAIA & AB 2013 (eff. Jan 2026).
*/

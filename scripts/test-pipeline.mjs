import { CATALOG } from '../data/catalog.js';
import { embedTexts, reason } from '../src/pipeline.js';
import { vectorRetrieve, lexicalRetrieve, extractSizes } from '../src/retrieval.js';
import { readFileSync } from 'node:fs';

const p = CATALOG[0];
const vectors = JSON.parse(readFileSync('./data/embeddings.json','utf8'))[p.id];
const profile = { height:'165', weight:'58', usualSize:'M', usualBrand:'Zara', targetSize:'M', wash:'yes', notes:'spalle larghe' };
const query = 'alto 165 cm, peso 58 kg, di solito taglia M in Zara, sta valutando la taglia M, lava spesso a 40 gradi, note: spalle larghe';

console.log('sizes estratte:', extractSizes(p.sizeChart));
console.log('vettori prodotto:', vectors.length, 'review:', p.reviews.length);

const t0 = Date.now();
const [qv] = await embedTexts([query]);
const { hits, mode } = vectorRetrieve({ queryVector: qv, query, reviews: p.reviews, vectors });
console.log(`retrieval ${mode}: ${hits.length} hit in ${Date.now()-t0}ms`);
hits.forEach(h=>console.log('  ', h.score.toFixed(3), h.review.profile, '|', h.review.text.slice(0,60)));

const t1 = Date.now();
const res = await reason({ product:`${p.brand} ${p.name}`, chart:p.sizeChart, reviews:hits.map(h=>h.review), profile, custom:false });
console.log('reason in', Date.now()-t1, 'ms, model', res.modelUsed);
console.log(JSON.stringify(res, null, 1).slice(0, 1600));

/*
This document was developed with the assistance of generative AI tools for research, structuring, and content generation. Final content has been reviewed and validated by the author. Full compliance with: Reg. (EU) 2024/1689 (AI Act) Art. 50 · Italian Law 132/2025 Art. 13 · EU Code of Practice on AI Transparency (2026) · U.S. AI Labeling Act (S. 4915) · U.S. H.R.8479 · U.S. Executive Order on AI (Dec 2025) · California TFAIA & AB 2013 (eff. Jan 2026).
*/

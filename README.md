# TrueSize

**Know the size fits before you pay for it.**
Submission for **Code to Cart: AI × E-commerce Hackathon — KartAI × CodeXcelerate** (Unstop), Round 2 buildathon, 28–29 November 2026. Team: ChiaraDev.

---

## The problem

Indian e-commerce loses more money on returns than on fraud. Fashion and footwear sit at the top: roughly **one order in three comes back** (Economic Times, reporting the category study, 2026), category benchmarks put apparel at **23.8% of delivered orders** with a per-return cost around **₹945** once reverse logistics, handling and lost margin are added up (ProfitBox360, India category benchmarks). Pragma's estimate puts the total annual damage to Indian e-commerce near **₹2 lakh crore**.

The number one stated reason is not price and not quality. It is *size and fit*, and it is decided by the shopper in about eight seconds, alone, on a screen, with a size chart nobody reads.

**TrueSize answers one question before checkout: which size do I take so this order does not come back?**

## What it does

1. Pick a product from the demo catalogue (6 Indian-market products: Anouk, Levis, HERE&NOW, Nike, Allen Solly, Manyavar) or paste your own size chart and fit reviews.
2. Enter the profile: height, weight, size you normally wear and where, size you are checking, whether you wash at 40°C.
3. Get: **recommended size**, **return risk %**, **confidence**, three notes that quote the exact review behind each claim, a **cross-brand size map**, and the question worth asking the seller before paying.
4. Keep asking: *Ask the fit expert* answers follow-up questions in context ("I am between M and L with broad shoulders").

Everything runs client-side against the Gemini API. No account, no server, no personal data stored anywhere: only the numbers you type, in your browser.

## Architecture

```
                     browser (static site, no build step)
  ┌────────────────────────────────────────────────────────────────┐
  │  profile + product                                             │
  │      │                                                         │
  │      ▼                                                         │
  │ [01] size-chart normalisation                                 │
  │      local parser on the demo catalogue rows (cm)              │
  │      gemini structured output when the chart is pasted         │
  │      │                                                         │
  │      ▼                                                         │
  │ [02] hybrid retrieval of fit signals                           │
  │      72 reviews embedded at build time (gemini-embedding-001, │
  │      512 dims, data/embeddings.json)                           │
  │      query embedding → cosine → threshold → top-k             │
  │      on 429: local tf-idf cosine takes over, silent            │
  │      │                                                         │
  │      ▼                                                         │
  │ [03] constrained reasoning                                     │
  │      gemini-3.6-flash raced against 3.5-flash and 3.1-lite,    │
  │      responseSchema = JSON only, temperature 0.15              │
  │      │                                                         │
  │      ▼                                                         │
  │      verdict · return risk · confidence · cited notes          │
  │      · cross-brand map · wash advice · question to ask         │
  └────────────────────────────────────────────────────────────────┘
```

**Stage 01 — normalisation.** The catalogue chart is already a clean table, so a local parser (`extractSizes`) turns it into size labels with zero cost. When a shopper pastes an arbitrary chart from any brand site, the model extracts it under a JSON schema instead of writing a brittle regex for every retailer's formatting.

**Stage 02 — hybrid retrieval.** Fit evidence is only useful if it comes from a body similar to yours. The 72 reviews are embedded once, offline, with `gemini-embedding-001` (512 dimensions, one batch request). At run time the profile is embedded once and scored by cosine; the threshold filters out irrelevant profiles, and anything below three hits is topped up by a local tf-idf cosine engine. That fallback is not decoration: it is what runs if the embedding endpoint is rate-limited, and the user never sees an error.

**Stage 03 — reasoning under a schema.** One call, `responseMimeType: application/json` plus an explicit `responseSchema`, so the UI never parses free text. The prompt fixes an evidence hierarchy: similar-profile review verdicts first, brand direction second, declared shrinkage third, size chart last. It forbids inventing body measurements the customer never gave, which is how sizing tools usually produce confident nonsense. Confidence is the model's own escape valve when the retrieval step found no similar body.

**Quota math.** An analysis costs exactly **2 API calls** (1 embedding + 1 reasoning). The reasoning call is issued as a three-way race across `gemini-3.6-flash`, `gemini-3.5-flash` and `gemini-3.1-flash-lite`: free-tier endpoints return 503 on demand spikes, and a serial retry chain measured 15–20 s of dead time. The race lands the first valid JSON at single-call latency and only burns extra quota when models are genuinely down. A second pass with exponential backoff catches a full outage.

## Models and data

| Piece | Model / technique | When |
|---|---|---|
| Profile → vector | `gemini-embedding-001`, 512 dims | run time, 1 batch call |
| Review → vector | `gemini-embedding-001`, 512 dims | build time, 1 batch call |
| Chart extraction (pasted) | `gemini-3.x-flash`, structured output | run time, merged into stage 03 |
| Fit decision | `gemini-3.6-flash` / `3.5-flash` / `3.1-flash-lite`, JSON schema, temp 0.15 | run time, race |
| Follow-up answers | same three models, plain text | run time, on demand |
| Fallback retrieval | local tf-idf cosine (no API) | run time, automatic |

**Seed dataset declaration.** The catalogue holds 6 products and 72 fit reviews written for this prototype. No real review text was copied from any retailer, no real customer data is used anywhere, and no product image is loaded from a third party (product tiles are generated from a colour palette). Return-rate figures are published sector estimates, cited above. The size charts follow the public size guides of the named brands as consulted in November 2026; they are demo data and must be re-verified against the live brand page before real use.

## Run it locally

```bash
git clone <this repo> && cd TrueSize
python3 -m http.server 8080     # or: npx serve
open http://localhost:8080
```

No build step, no dependencies: plain ES modules, one CSS file, one data file.

Rebuild the embedding index after editing the catalogue:

```bash
npm run embeddings     # 1 batch request → data/embeddings.json
```

Pipeline smoke test (hits the API, prints retrieval scores and the JSON verdict):

```bash
node scripts/test-pipeline.mjs
```

## Files

```
index.html               UI shell
src/app.js               orchestration, render, cache
src/pipeline.js          Gemini calls: embedding, structured reasoning, failover
src/retrieval.js         cosine, tf-idf fallback, size-chart and review parsing
src/config.js            key, model list, retrieval thresholds
data/catalog.js          6 products, 72 fit reviews (seed, declared)
data/embeddings.json     72 × 512 precomputed vectors
scripts/build-embeddings.mjs   rebuild the index
scripts/test-pipeline.mjs      end-to-end smoke test
```

## Limits, honestly

- One free-tier key serves the public demo. If Google's endpoints return 429, the app retries with backoff and asks you to run it again in a minute; that is a demo constraint, not an architectural one. A production build keeps the key server-side behind a session quota.
- The return-risk percentage is a calibrated model estimate on a seeded catalogue, not a measured conversion rate. Measuring it needs seller-side order and return data.
- Cross-brand size mapping is inferred from review language and brand direction, not from an official brand-to-brand table.

## Submission fields

- **Prototype:** this site, served from GitHub Pages.
- **Repository:** public, first commit dated 28 November 2026 (buildathon day).
- **Demo video:** 2–3 minutes, unlisted YouTube link.
- **Short description:** *Online fashion orders in India come back at roughly one in three, mostly over fit. TrueSize reads the size chart, retrieves the fit signals of shoppers with a similar body from 72 embedded reviews, and returns the size to buy plus a return-risk score with cited evidence. Stack: Gemini 3.6 Flash with JSON-schema structured output, gemini-embedding-001 vectors with cosine retrieval and a tf-idf fallback, all in a static client app with 2 API calls per analysis.*

---

*This document was developed with the assistance of generative AI tools for research, structuring, and content generation. Final content has been reviewed and validated by the author. Full compliance with: Reg. (EU) 2024/1689 (AI Act) Art. 50 · Italian Law 132/2025 Art. 13 · EU Code of Practice on AI Transparency (2026) · U.S. AI Labeling Act (S. 4915) · U.S. H.R.8479 · U.S. Executive Order on AI (Dec 2025) · California TFAIA & AB 2013 (eff. Jan 2026).*

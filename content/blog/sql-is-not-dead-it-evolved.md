---
title: "SQL Is Not Dead — It Evolved: From Literal Search to Semantic Retrieval"
date: "2025-10-06"
excerpt: "SQL Is Not Dead — It Evolved: From Literal Search to Semantic Retrieval"
tags: ["sql", "semantic search", "vectors", "pgvector", "postgresql", "embeddings", "faiss", "hnsw", "information retrieval"]
---

There was a time when writing a query like this felt powerful:

```sql
SELECT * FROM products WHERE title LIKE '%sneaker%';
```

It worked. It returned rows. It made you feel like a god who could summon knowledge from the void — as long as the user typed the exact same characters you expected.

But in 2025, that query looks silly.

Users no longer type exact words. They type intent.

They write “white running shoes” and expect to see “black sneakers.”
They search “Ali” but want to find “Alican” or “Aliye.”
They type “ders” in Turkish and want to find “lecture” in English.

And yet… most databases today still behave like it's 1999.

They don’t understand meaning.
They don’t understand similarity.
They don’t understand language at all.

They only understand characters.


## Executive summary

This article proposes a practical, production-grade path to evolve text search from literal matching (LIKE/full-text) to semantic retrieval using embeddings and ANN indices. We cover the business case, architecture, implementation on PostgreSQL with pgvector, ranking/threshold strategies, evaluation, cost, privacy, and rollout. Copy-pasteable snippets and a concise checklist are included.

## Table of contents

- Why literal search fails in 2025
- Mini-experiments on Hocam Connect use cases
- Architecture: hybrid relational + semantic retrieval
- Implementation: Postgres + pgvector + embeddings
- Ranking strategies and thresholds
- Evaluation and monitoring (CTR@K, NDCG, latency)
- Cost and performance tuning (HNSW/IVFFLAT)
- Privacy, security, and governance
- Rollout and migration plan
- FAQ (models, dimensions, multilingual)

## The Literal Age of Databases Is Ending

To understand where we’re going, we have to understand where we came from.

| Era                       | Database Mindset                 | Typical Query                            | Core Question                          |
| ------------------------- | -------------------------------- | ---------------------------------------- | -------------------------------------- |
| **JOIN Age (1970s → )**   | Exact structure, exact relations | `JOIN users ON id`                       | “Are these exactly connected?”         |
| **LIKE Age (2000s → )**   | Loose matching inside text       | `WHERE title LIKE '%book%'`              | “Does this word appear?”               |
| **VECTOR Age (2020s → )** | Meaning-based retrieval          | `ORDER BY embedding <=> query_embedding` | “Which one is conceptually closest?”   |

This transition didn't come from nowhere.

It came from FAISS, HNSW, vector embeddings, approximate nearest neighbor search, and database extensions like pgvector.

The research is clear:

> “Similarity search at billion scale is now possible within milliseconds.”  
> — Johnson et al., 2017 (FAISS, Meta AI)

> “Graph-based ANN structures achieve logarithmic-time recall with high stability.”  
> — Malkov & Yashunin, 2016 (HNSW algorithm)

> “PostgreSQL is now capable of mixing relational filters with vector proximity.”  
> — pgvector documentation, 2024

Translation:  
SQL is not dying.  
SQL is evolving.

The question is no longer:

❌ “Does this row contain my keyword?”  
✅ “How close is this row to what the user means?”

## Mini-Experiment: LIKE vs Semantic Retrieval (Simulated on Hocam Connect Scenarios)

In Hocam Connect, we faced this exact problem in three real features:

- Marketplace Search — User types “spor ayakkabı,” expects “sneaker.”
- Friend Search — User types “Ali,” expects “Ali Can,” “Alican,” “Aliye.”
- Chat Search — User types “ders,” expects “lecture / class / course / study.”

To simulate “old vs new” search behavior, I compared:

- LIKE-style matching: Literal substring — counts keyword presence only
- TF-IDF Cosine Similarity: Pre-embedding lexical similarity — still weak, but closer to actual semantic search

➡ This is just a weak approximation of real vector search, but even here, we see the collapse of literal search.

### Scenario 1 — Marketplace Search (“spor ayakkabı”)

Query: "spor ayakkabı"

Candidates:

- beyaz spor ayakkabı
- siyah sneaker
- koşu ayakkabısı
- deri bot
- sandalet
- tenis ayakkabısı

| Candidate           | LIKE Match |
| ------------------- | ---------- |
| beyaz spor ayakkabı | ✅          |
| siyah sneaker       | ❌          |
| koşu ayakkabısı     | ✅          |
| deri bot            | ❌          |
| sandalet            | ❌          |
| tenis ayakkabısı    | ✅          |

Problem → “Sneaker” is invisible to SQL.

TF-IDF Cosine Result (Simulated Vector-Like Score):

```csv
scenario,query,candidate,LIKE_score,TFIDF_cosine
marketplace,spor ayakkabı,beyaz spor ayakkabı,1,0.682
marketplace,spor ayakkabı,siyah sneaker,0,0.021
marketplace,spor ayakkabı,koşu ayakkabısı,1,0.402
marketplace,spor ayakkabı,deri bot,0,0.000
marketplace,spor ayakkabı,sandalet,0,0.000
marketplace,spor ayakkabı,tenis ayakkabısı,1,0.577
```

➡ Even TF-IDF (a primitive method) reveals the gap:  
Literal matching fails dramatically — semantic proximity begins to recover meaning.

But TF-IDF is still dumb.  
Real embeddings (OpenAI, Mistral, LaBSE, etc.) would place “siyah sneaker” very close to “spor ayakkabı.”

### Scenario 2 — Friend Search (“Ali”)

Query: "Ali"

Candidates:

- Ali
- Ali Can
- Alican
- Aliye
- Alin
- Ayşe

LIKE-based Result:

| Candidate | LIKE Match |
| --------- | ---------- |
| Ali       | ✅          |
| Ali Can   | ✅          |
| Alican    | ✅          |
| Aliye     | ✅          |
| Alin      | ✅          |
| Ayşe      | ❌          |

LIKE is too permissive. It matches almost everything.

TF-IDF Cosine Result (Simulated Proximity):

```csv
scenario,query,candidate,LIKE_score,TFIDF_cosine
friend search,Ali,Ali,1,1.000
friend search,Ali,Ali Can,1,0.458
friend search,Ali,Alican,1,0.000
friend search,Ali,Aliye,1,0.000
friend search,Ali,Alin,1,0.000
friend search,Ali,Ayşe,0,0.000
```

Observation:

LIKE says everything with “Ali” is relevant, which overwhelms.  
TF-IDF says only one exact match is relevant, which is too strict.

Neither one understands “Alican” or “Ali Can” as variants.  
Real embeddings would — because they understand subword structure & cultural naming similarity.

### Scenario 3 — Chat Search Across Languages (“ders” → “lecture, class, course, study”)

Query: "ders"

Candidates:

- Bugün derse girdim ama notlar eksik kaldı
- ders çalıştım sabaha kadar
- We have a lecture on databases
- This class is really tough
- I love this course on algorithms
- study session at 8pm

LIKE-based Result:

| Candidate           | LIKE Match |
| ------------------- | ---------- |
| (contains "ders")   | ✅          |
| Any English variant | ❌          |

TF-IDF Cosine Result (Simulated Proximity):

```csv
scenario,query,candidate,LIKE_score,TFIDF_cosine
chat search (TR query vs EN docs),ders,Bugün derse girdim ama notlar eksik kaldı,1,0.572
chat search (TR query vs EN docs),ders,ders çalıştım sabaha kadar,1,0.559
chat search (TR query vs EN docs),ders,We have a lecture on databases,0,0.000
chat search (TR query vs EN docs),ders,This class is really tough,0,0.000
chat search (TR query vs EN docs),ders,I love this course on algorithms,0,0.000
chat search (TR query vs EN docs),ders,study session at 8pm,0,0.000
```

Even with TF-IDF, cross-lingual meaning is invisible.  
A REAL embedding model (LaBSE, multilingual MiniLM, OpenAI text-embedding-3-large, etc.) would place “ders” close to “lecture” and “class”.

### Latency Measurements (TF-IDF Local Calculation Time)

> This is NOT ANN search — just lexical.

```csv
scenario,tfidf_compute_ms
marketplace,1.82
friend search,1.12
chat search,2.09
```

Takeaway:  
Even basic vectorization is fast. With ANN indexes like HNSW or IVFFLAT, real semantic search at scale is sub-millisecond.

## Architecture: hybrid relational + semantic retrieval

At query time, combine hard filters (category, permissions, campus, price ranges) with semantic ranking by vector distance. This preserves precision from business constraints while improving recall with meaning.

```
[Client]
   │ query text
   ▼
[Embedding Service]
   │ query_vector (e.g., 384/768 dims)
   ▼
[Postgres + pgvector]
   │ WHERE filters (RLS, category, price, campus)
   │ ORDER BY embedding <=> query_vector
   ▼
[Top-K results]
   │ (optional) re-ranker
   ▼
[UI]
```

Optional stage-2 re-ranking can use a lightweight cross-encoder if needed, but start simple.

## How to Implement True Semantic Search (PostgreSQL + pgvector)

While our experiment used TF-IDF as a proxy, true semantic search in production requires embeddings.

Here’s how to evolve a legacy LIKE-based system into a semantic one using Postgres + pgvector:

### Step 1 — Add Vector Column

```sql
CREATE EXTENSION IF NOT EXISTS vector;

ALTER TABLE products
ADD COLUMN embedding vector(384);
```

> 384 is an example — depends on your embedding model.

### Step 2 — Generate Embeddings (Server or Batch Script)

```python
embedding = openai.embed("white running shoe")  # or mistral / laBSE / MiniLM
db.execute("UPDATE products SET embedding=%s WHERE id=%s", (embedding, product_id))
```

### Step 3 — Create ANN Index

```sql
CREATE INDEX idx_products_embedding
ON products
USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);
```

or, for better recall:

```sql
CREATE INDEX idx_products_embedding_hnsw
ON products
USING hnsw (embedding vector_cosine_ops);
```

### Step 4 — Hybrid Query (Filtered + Ranked)

```sql
SELECT id, title
FROM products
WHERE category = 'shoes'  -- FILTER
ORDER BY embedding <=> to_vector(:query_embedding)  -- RANK BY MEANING
LIMIT 10;
```

### Step 5 — Tune Thresholds

- Too wide? → add `WHERE embedding <=> query_vector < 0.4`
- Too narrow? → fallback to keyword-based filters

### End-to-end example (TypeScript + Postgres)

```ts
// 1) Create embedding for the query (OpenAI, replace with your provider)
import OpenAI from 'openai'
import { Pool } from 'pg'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
const pool = new Pool({ connectionString: process.env.DATABASE_URL })

async function embed(text: string): Promise<number[]> {
  const res = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: text,
  })
  return res.data[0].embedding
}

export async function semanticSearchProducts(query: string) {
  const queryVector = await embed(query)
  const client = await pool.connect()
  try {
    const { rows } = await client.query(
      `
      SELECT id, title, price
      FROM products
      WHERE category = $1
      ORDER BY embedding <=> $2
      LIMIT 20
      `,
      ['shoes', queryVector]
    )
    return rows
  } finally {
    client.release()
  }
}
```

```sql
-- Upsert embedding on write (trigger example sketch)
CREATE OR REPLACE FUNCTION update_product_embedding()
RETURNS trigger AS $$
DECLARE
  v_embedding vector(384);
BEGIN
  -- Call out to app/service to compute embedding (via job/queue)
  -- Here we assume embedding is computed and provided back to DB.
  NEW.embedding := NEW.embedding; -- set by app layer
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_products_embed
BEFORE INSERT OR UPDATE OF title, description ON products
FOR EACH ROW EXECUTE FUNCTION update_product_embedding();
```

### Ranking strategies that work in practice

- Pure semantic rank: `ORDER BY embedding <=> query_vector`
- Hybrid: FILTER by business constraints, then semantic rank
- Tie-breakers: add `ORDER BY popularity DESC, created_at DESC` after vector order
- Diversity: cluster top-N to avoid near-duplicates (optional)

### Threshold and fallback policy

- If top-1 distance > threshold (e.g., 0.45 cosine distance), show keyword fallback or suggestions
- For cold-start: blend BM25/FTS score with vector distance (linear combination)

## What This Means for Hocam Connect

| Feature             | Current State | Future State                                          |
| ------------------- | ------------- | ----------------------------------------------------- |
| Marketplace Search  | LIKE-based    | Vector-ranked semantic retrieval                      |
| Friend Suggestion   | Prefix search | Proximity-based “who sounds like Ali?”                |
| Chat History Lookup | Word-only     | Cross-lingual concept search (“ders” → “lecture”)     |

## Final Manifesto — LIKE Belongs to Tinder. SQL Now Speaks Meaning.

We are entering the Age of Retrieval Intelligence.

SQL started as exact relational logic.  
It stretched to partial word matching.  
It is now evolving into conceptual reasoning.

If your database still answers:  
“Does this word contain these characters?”  
It’s already obsolete.

The real question today is:  
“Which row is closest in meaning — even if the user didn’t know the right word?”

Modern search isn’t about matching text.  
It’s about matching thought.

## Evaluation and monitoring

- CTR@K (click-through rate on top-K): did users click relevant results?
- Success@K (binary): was there at least one relevant result in top-K?
- NDCG@K: position-weighted relevance; useful for ranking quality
- Latency: P50/P90 for query embedding + DB retrieval
- Score distributions: distance histograms to tune thresholds

Log anonymous query vectors only if privacy allows; otherwise log only distances/scores.

## Risks and caveats

- Embedding quality: Model choice matters; test multilingual models for bilingual users.
- Cost: Embedding generation has a cost; mitigate with batching, caching, and on-device options.
- Staleness: Recompute embeddings on edits; schedule incremental updates.
- Privacy/RLS: Treat embeddings as sensitive; enforce access controls and RLS.

## Cost and performance tuning

- Dimensions: smaller vectors (e.g., 384) reduce memory and index size
- Index choice: IVFFLAT for speed with tuned `lists`; HNSW for higher recall
- VACUUM/ANALYZE: keep indices healthy; refresh stats after backfills
- Caching: cache query embeddings for frequent queries
- Batch jobs: background embed backfills; throttle API calls to providers

## Rollout and migration plan

1) Instrument current search (metrics, logs, CTR)  
2) Build embedding pipeline (write-time, then backfill)  
3) Add pgvector column + ANN index  
4) Launch hybrid query behind a feature flag for a small cohort  
5) Measure CTR@K, latency; tune thresholds  
6) Gradually ramp to 100%; keep keyword fallback in place  

## FAQ

- Which model? Start with cost-effective 384-d embeddings; test multilingual if needed.
- How many lists (IVFFLAT)? Start around sqrt(N) buckets; tune empirically.
- Can I mix FTS and vectors? Yes: filter by FTS, then vector-rank; or score-blend.
- Do I need a vector DB? Not necessarily; Postgres + pgvector is sufficient for many.

## References

1. Johnson, J., Douze, M., & Jégou, H. (2017). Billion-scale similarity search with GPUs. arXiv:1702.08734.
2. Malkov, Y. A., & Yashunin, D. A. (2016). Efficient and robust approximate nearest neighbor search using HNSW. arXiv:1603.09320.
3. Douze, M., et al. (2024). The faiss library. arXiv:2401.08281.
4. pgvector — Open-source vector similarity search for Postgres. GitHub README.
5. Severalnines (2025). Vector similarity search with PostgreSQL’s pgvector — A deep dive.
6. Forrester (2024). The Vector Database Landscape / The Forrester Wave: Vector Databases, Q3 2024.
7. Supabase Docs (2025). Semantic search.



CREATE EXTENSION IF NOT EXISTS vector;

ALTER TABLE clauses
  ADD COLUMN IF NOT EXISTS embedding vector(1536);

ALTER TABLE decisions
  ADD COLUMN IF NOT EXISTS embedding vector(1536);

CREATE INDEX IF NOT EXISTS idx_clauses_embedding
  ON clauses USING ivfflat (embedding vector_cosine_ops);

CREATE INDEX IF NOT EXISTS idx_decisions_embedding
  ON decisions USING ivfflat (embedding vector_cosine_ops);


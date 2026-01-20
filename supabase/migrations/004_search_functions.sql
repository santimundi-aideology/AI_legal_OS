CREATE OR REPLACE FUNCTION search_clauses(
  query_embedding vector(1536),
  match_threshold float,
  match_count int,
  filter_jurisdiction text DEFAULT NULL,
  filter_clause_type text DEFAULT NULL
)
RETURNS TABLE (
  id uuid,
  clause_type text,
  jurisdiction text,
  text text,
  usage_count int,
  similarity float
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    c.id,
    c.clause_type,
    c.jurisdiction,
    c.text,
    c.usage_count,
    1 - (c.embedding <=> query_embedding) as similarity
  FROM clauses c
  WHERE c.embedding IS NOT NULL
    AND 1 - (c.embedding <=> query_embedding) > match_threshold
    AND (filter_jurisdiction IS NULL OR c.jurisdiction = filter_jurisdiction)
    AND (filter_clause_type IS NULL OR c.clause_type = filter_clause_type)
  ORDER BY c.embedding <=> query_embedding
  LIMIT match_count;
END;
$$;

CREATE OR REPLACE FUNCTION search_decisions(
  query_embedding vector(1536),
  match_threshold float,
  match_count int
)
RETURNS TABLE (
  id uuid,
  clause_name text,
  rationale text,
  contract_id uuid,
  outcome text,
  similarity float
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    d.id,
    d.clause_name,
    d.rationale,
    d.contract_id,
    d.outcome,
    1 - (d.embedding <=> query_embedding) as similarity
  FROM decisions d
  WHERE d.embedding IS NOT NULL
    AND 1 - (d.embedding <=> query_embedding) > match_threshold
  ORDER BY d.embedding <=> query_embedding
  LIMIT match_count;
END;
$$;


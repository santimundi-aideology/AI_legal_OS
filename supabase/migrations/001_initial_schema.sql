-- Core schema (without vector columns)

CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  logo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  organization_id UUID REFERENCES organizations(id),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT CHECK (role IN ('admin', 'legal', 'business-reviewer', 'read-only')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE contracts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES organizations(id) NOT NULL,
  title TEXT NOT NULL,
  counterparty TEXT NOT NULL,
  type TEXT CHECK (type IN ('nda', 'msa', 'sow', 'dpa', 'vendor', 'employment', 'license')),
  status TEXT CHECK (status IN ('draft', 'in-review', 'waiting-approval', 'approved', 'signed')),
  owner_id UUID REFERENCES profiles(id),
  summary TEXT,
  risk_rating TEXT CHECK (risk_rating IN ('low', 'medium', 'high')),
  key_terms JSONB DEFAULT '{}',
  tags JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE contract_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_id UUID REFERENCES contracts(id) ON DELETE CASCADE,
  version_number INT NOT NULL,
  content TEXT NOT NULL,
  content_json JSONB,
  diff_from_previous TEXT,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE clauses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES organizations(id),
  clause_type TEXT NOT NULL,
  jurisdiction TEXT NOT NULL,
  stance TEXT CHECK (stance IN ('strict', 'standard', 'flexible')),
  text TEXT NOT NULL,
  metadata JSONB DEFAULT '{}',
  usage_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE suggestions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_id UUID REFERENCES contracts(id) ON DELETE CASCADE,
  version_id UUID REFERENCES contract_versions(id),
  location JSONB NOT NULL,
  before_text TEXT NOT NULL,
  after_text TEXT NOT NULL,
  rationale TEXT,
  risk_level TEXT CHECK (risk_level IN ('low', 'medium', 'high')),
  status TEXT CHECK (status IN ('pending', 'applied', 'rejected')) DEFAULT 'pending',
  created_by TEXT DEFAULT 'AI',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE comment_threads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_id UUID REFERENCES contracts(id) ON DELETE CASCADE,
  clause_id TEXT,
  text_range JSONB,
  status TEXT CHECK (status IN ('open', 'resolved')) DEFAULT 'open',
  assigned_to UUID REFERENCES profiles(id),
  decision_tag TEXT,
  decision_rationale TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE comment_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  thread_id UUID REFERENCES comment_threads(id) ON DELETE CASCADE,
  author_id UUID REFERENCES profiles(id),
  text TEXT NOT NULL,
  mentions UUID[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE decisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES organizations(id),
  contract_id UUID REFERENCES contracts(id),
  clause_id TEXT,
  clause_name TEXT NOT NULL,
  outcome TEXT CHECK (outcome IN ('accepted', 'rejected', 'exception', 'needs-escalation')),
  rationale TEXT NOT NULL,
  approver_id UUID REFERENCES profiles(id),
  clause_text_at_decision TEXT,
  changes_from_standard TEXT,
  ai_recommended_stance TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE obligations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_id UUID REFERENCES contracts(id) ON DELETE CASCADE,
  obligation_text TEXT NOT NULL,
  owner_id UUID REFERENCES profiles(id),
  due_date DATE,
  status TEXT CHECK (status IN ('open', 'done', 'at-risk')) DEFAULT 'open',
  risk_note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE contract_reviewers (
  contract_id UUID REFERENCES contracts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  PRIMARY KEY (contract_id, user_id)
);

CREATE TABLE audit_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES organizations(id),
  actor_id UUID REFERENCES profiles(id),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_contracts_org ON contracts(organization_id);
CREATE INDEX idx_contracts_status ON contracts(status);
CREATE INDEX idx_comment_threads_contract ON comment_threads(contract_id);
CREATE INDEX idx_suggestions_contract ON suggestions(contract_id);


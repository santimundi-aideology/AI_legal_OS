ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE contract_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE clauses ENABLE ROW LEVEL SECURITY;
ALTER TABLE suggestions ENABLE ROW LEVEL SECURITY;
ALTER TABLE comment_threads ENABLE ROW LEVEL SECURITY;
ALTER TABLE comment_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE decisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE obligations ENABLE ROW LEVEL SECURITY;
ALTER TABLE contract_reviewers ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "org_access" ON organizations
  FOR SELECT
  USING (id = (SELECT organization_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "profile_self_access" ON profiles
  FOR SELECT
  USING (id = auth.uid());

CREATE POLICY "contracts_org_access" ON contracts
  FOR ALL
  USING (organization_id = (SELECT organization_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "contract_versions_org_access" ON contract_versions
  FOR ALL
  USING (
    contract_id IN (
      SELECT id FROM contracts
      WHERE organization_id = (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "clauses_org_access" ON clauses
  FOR ALL
  USING (organization_id = (SELECT organization_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "suggestions_org_access" ON suggestions
  FOR ALL
  USING (
    contract_id IN (
      SELECT id FROM contracts
      WHERE organization_id = (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "comment_threads_org_access" ON comment_threads
  FOR ALL
  USING (
    contract_id IN (
      SELECT id FROM contracts
      WHERE organization_id = (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "comment_messages_org_access" ON comment_messages
  FOR ALL
  USING (
    thread_id IN (
      SELECT id FROM comment_threads
      WHERE contract_id IN (
        SELECT id FROM contracts
        WHERE organization_id = (SELECT organization_id FROM profiles WHERE id = auth.uid())
      )
    )
  );

CREATE POLICY "decisions_org_access" ON decisions
  FOR ALL
  USING (organization_id = (SELECT organization_id FROM profiles WHERE id = auth.uid()));

CREATE POLICY "obligations_org_access" ON obligations
  FOR ALL
  USING (
    contract_id IN (
      SELECT id FROM contracts
      WHERE organization_id = (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "contract_reviewers_org_access" ON contract_reviewers
  FOR ALL
  USING (
    contract_id IN (
      SELECT id FROM contracts
      WHERE organization_id = (SELECT organization_id FROM profiles WHERE id = auth.uid())
    )
  );

CREATE POLICY "audit_events_org_access" ON audit_events
  FOR ALL
  USING (organization_id = (SELECT organization_id FROM profiles WHERE id = auth.uid()));


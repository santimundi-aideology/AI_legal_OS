-- Seed data derived from lib/mock-data.ts
-- NOTE: Profiles/auth users are not seeded here. Owner/approver fields are NULL.

INSERT INTO organizations (id, name, logo_url, created_at)
VALUES
  ('00000000-0000-0000-0000-000000000001', 'Meridian Legal Group', NULL, NOW()),
  ('00000000-0000-0000-0000-000000000002', 'Atlas Corporate Law', NULL, NOW()),
  ('00000000-0000-0000-0000-000000000003', 'Northstar Holdings', NULL, NOW());

-- Demo auth users (password for all users: "password")
INSERT INTO auth.users (
  id,
  instance_id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at,
  raw_app_meta_data,
  raw_user_meta_data
)
VALUES
  (
    '00000000-0000-0000-0000-000000010001',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'sarah.chen@meridian.law',
    '$2a$10$7EqJtq98hPqEX7fNZaFWoO5T1QvZ1tcHTfb3e8Dqg3Ojaxctq6nW',
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Sarah Chen"}'
  ),
  (
    '00000000-0000-0000-0000-000000010002',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'michael.torres@meridian.law',
    '$2a$10$7EqJtq98hPqEX7fNZaFWoO5T1QvZ1tcHTfb3e8Dqg3Ojaxctq6nW',
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Michael Torres"}'
  ),
  (
    '00000000-0000-0000-0000-000000010003',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'emily.watson@meridian.law',
    '$2a$10$7EqJtq98hPqEX7fNZaFWoO5T1QvZ1tcHTfb3e8Dqg3Ojaxctq6nW',
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Emily Watson"}'
  ),
  (
    '00000000-0000-0000-0000-000000010004',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'james.miller@meridian.law',
    '$2a$10$7EqJtq98hPqEX7fNZaFWoO5T1QvZ1tcHTfb3e8Dqg3Ojaxctq6nW',
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"James Miller"}'
  ),
  (
    '00000000-0000-0000-0000-000000010005',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'lisa.park@meridian.law',
    '$2a$10$7EqJtq98hPqEX7fNZaFWoO5T1QvZ1tcHTfb3e8Dqg3Ojaxctq6nW',
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Lisa Park"}'
  ),
  (
    '00000000-0000-0000-0000-000000010006',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'priya.nair@northstar.com',
    '$2a$10$7EqJtq98hPqEX7fNZaFWoO5T1QvZ1tcHTfb3e8Dqg3Ojaxctq6nW',
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Priya Nair"}'
  ),
  (
    '00000000-0000-0000-0000-000000010007',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'daniel.ortiz@northstar.com',
    '$2a$10$7EqJtq98hPqEX7fNZaFWoO5T1QvZ1tcHTfb3e8Dqg3Ojaxctq6nW',
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Daniel Ortiz"}'
  ),
  (
    '00000000-0000-0000-0000-000000010008',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'hannah.lee@atlaslaw.com',
    '$2a$10$7EqJtq98hPqEX7fNZaFWoO5T1QvZ1tcHTfb3e8Dqg3Ojaxctq6nW',
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Hannah Lee"}'
  ),
  (
    '00000000-0000-0000-0000-000000010009',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'avery.collins@northstar.com',
    '$2a$10$7EqJtq98hPqEX7fNZaFWoO5T1QvZ1tcHTfb3e8Dqg3Ojaxctq6nW',
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Avery Collins"}'
  ),
  (
    '00000000-0000-0000-0000-000000010010',
    '00000000-0000-0000-0000-000000000000',
    'authenticated',
    'authenticated',
    'noah.brooks@meridian.law',
    '$2a$10$7EqJtq98hPqEX7fNZaFWoO5T1QvZ1tcHTfb3e8Dqg3Ojaxctq6nW',
    NOW(),
    NOW(),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Noah Brooks"}'
  );

INSERT INTO profiles (
  id,
  organization_id,
  name,
  email,
  role,
  avatar_url,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000010001',
    '00000000-0000-0000-0000-000000000001',
    'Sarah Chen',
    'sarah.chen@meridian.law',
    'admin',
    NULL,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000010002',
    '00000000-0000-0000-0000-000000000001',
    'Michael Torres',
    'michael.torres@meridian.law',
    'legal',
    NULL,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000010003',
    '00000000-0000-0000-0000-000000000001',
    'Emily Watson',
    'emily.watson@meridian.law',
    'legal',
    NULL,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000010004',
    '00000000-0000-0000-0000-000000000001',
    'James Miller',
    'james.miller@meridian.law',
    'business-reviewer',
    NULL,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000010005',
    '00000000-0000-0000-0000-000000000001',
    'Lisa Park',
    'lisa.park@meridian.law',
    'read-only',
    NULL,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000010006',
    '00000000-0000-0000-0000-000000000003',
    'Priya Nair',
    'priya.nair@northstar.com',
    'legal',
    NULL,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000010007',
    '00000000-0000-0000-0000-000000000003',
    'Daniel Ortiz',
    'daniel.ortiz@northstar.com',
    'business-reviewer',
    NULL,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000010008',
    '00000000-0000-0000-0000-000000000002',
    'Hannah Lee',
    'hannah.lee@atlaslaw.com',
    'legal',
    NULL,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000010009',
    '00000000-0000-0000-0000-000000000003',
    'Avery Collins',
    'avery.collins@northstar.com',
    'admin',
    NULL,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000010010',
    '00000000-0000-0000-0000-000000000001',
    'Noah Brooks',
    'noah.brooks@meridian.law',
    'read-only',
    NULL,
    NOW()
  );

UPDATE contracts SET owner_id = '00000000-0000-0000-0000-000000010002' WHERE id = '00000000-0000-0000-0000-000000000101';
UPDATE contracts SET owner_id = '00000000-0000-0000-0000-000000010003' WHERE id = '00000000-0000-0000-0000-000000000102';
UPDATE contracts SET owner_id = '00000000-0000-0000-0000-000000010002' WHERE id = '00000000-0000-0000-0000-000000000103';
UPDATE contracts SET owner_id = '00000000-0000-0000-0000-000000010003' WHERE id = '00000000-0000-0000-0000-000000000104';
UPDATE contracts SET owner_id = '00000000-0000-0000-0000-000000010002' WHERE id = '00000000-0000-0000-0000-000000000105';
UPDATE contracts SET owner_id = '00000000-0000-0000-0000-000000010003' WHERE id = '00000000-0000-0000-0000-000000000106';
UPDATE contracts SET owner_id = '00000000-0000-0000-0000-000000010006' WHERE id = '00000000-0000-0000-0000-000000000107';
UPDATE contracts SET owner_id = '00000000-0000-0000-0000-000000010002' WHERE id = '00000000-0000-0000-0000-000000000108';
UPDATE contracts SET owner_id = '00000000-0000-0000-0000-000000010008' WHERE id = '00000000-0000-0000-0000-000000000109';
UPDATE contracts SET owner_id = '00000000-0000-0000-0000-000000010003' WHERE id = '00000000-0000-0000-0000-000000000110';

UPDATE contract_versions SET created_by = '00000000-0000-0000-0000-000000010002' WHERE id = '00000000-0000-0000-0000-000000001001';
UPDATE contract_versions SET created_by = '00000000-0000-0000-0000-000000010003' WHERE id = '00000000-0000-0000-0000-000000001002';
UPDATE contract_versions SET created_by = '00000000-0000-0000-0000-000000010002' WHERE id = '00000000-0000-0000-0000-000000001003';
UPDATE contract_versions SET created_by = '00000000-0000-0000-0000-000000010003' WHERE id = '00000000-0000-0000-0000-000000001004';
UPDATE contract_versions SET created_by = '00000000-0000-0000-0000-000000010002' WHERE id = '00000000-0000-0000-0000-000000001005';
UPDATE contract_versions SET created_by = '00000000-0000-0000-0000-000000010003' WHERE id = '00000000-0000-0000-0000-000000001006';
UPDATE contract_versions SET created_by = '00000000-0000-0000-0000-000000010006' WHERE id = '00000000-0000-0000-0000-000000001007';
UPDATE contract_versions SET created_by = '00000000-0000-0000-0000-000000010002' WHERE id = '00000000-0000-0000-0000-000000001008';
UPDATE contract_versions SET created_by = '00000000-0000-0000-0000-000000010008' WHERE id = '00000000-0000-0000-0000-000000001009';
UPDATE contract_versions SET created_by = '00000000-0000-0000-0000-000000010003' WHERE id = '00000000-0000-0000-0000-000000001010';

UPDATE comment_threads SET assigned_to = '00000000-0000-0000-0000-000000010002' WHERE id = '00000000-0000-0000-0000-000000004001';
UPDATE comment_messages SET author_id = '00000000-0000-0000-0000-000000010002' WHERE id = '00000000-0000-0000-0000-000000005001';
UPDATE decisions SET approver_id = '00000000-0000-0000-0000-000000010002' WHERE id = '00000000-0000-0000-0000-000000006001';
UPDATE obligations SET owner_id = '00000000-0000-0000-0000-000000010004' WHERE id = '00000000-0000-0000-0000-000000007001';
UPDATE audit_events SET actor_id = '00000000-0000-0000-0000-000000010002' WHERE id = '00000000-0000-0000-0000-000000008001';

INSERT INTO contracts (
  id,
  organization_id,
  title,
  counterparty,
  type,
  status,
  owner_id,
  summary,
  risk_rating,
  key_terms,
  tags,
  created_at,
  updated_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000000101',
    '00000000-0000-0000-0000-000000000001',
    'Master Services Agreement - TechCorp Solutions',
    'TechCorp Solutions Inc.',
    'msa',
    'in-review',
    NULL,
    'Three-year master services agreement for enterprise software development and maintenance services with TechCorp Solutions.',
    'medium',
    '{
      "effectiveDate": "2026-02-01",
      "expirationDate": "2029-01-31",
      "contractValue": "$2,400,000",
      "termLength": "36 months",
      "renewalTerms": "Auto-renewal for 12-month periods unless terminated with 90 days notice",
      "governingLaw": "State of Delaware",
      "liabilityCap": "$5,000,000 aggregate",
      "terminationNotice": "90 days"
    }',
    '[{"industry":"Technology"},{"region":"North America"}]',
    '2026-01-10T09:00:00Z',
    '2026-01-14T14:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000000102',
    '00000000-0000-0000-0000-000000000001',
    'Non-Disclosure Agreement - Quantum Dynamics',
    'Quantum Dynamics LLC',
    'nda',
    'waiting-approval',
    NULL,
    'Mutual NDA for preliminary discussions regarding potential strategic partnership in quantum computing research.',
    'low',
    '{
      "effectiveDate": "2026-01-15",
      "expirationDate": "2028-01-14",
      "termLength": "24 months",
      "governingLaw": "State of California"
    }',
    '[{"industry":"Research & Development"},{"region":"West Coast"}]',
    '2026-01-08T11:00:00Z',
    '2026-01-13T16:45:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000000103',
    '00000000-0000-0000-0000-000000000001',
    'Data Processing Agreement - CloudSecure',
    'CloudSecure Technologies',
    'dpa',
    'in-review',
    NULL,
    'GDPR-compliant data processing agreement for cloud infrastructure services handling EU customer data.',
    'high',
    '{
      "effectiveDate": "2026-02-01",
      "expirationDate": "2027-01-31",
      "contractValue": "$180,000/year",
      "termLength": "12 months",
      "governingLaw": "Ireland",
      "liabilityCap": "Unlimited for data breaches"
    }',
    '[{"industry":"Cloud Services"},{"region":"EU"}]',
    '2026-01-05T08:30:00Z',
    '2026-01-14T10:15:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000000104',
    '00000000-0000-0000-0000-000000000001',
    'Statement of Work - DataFlow Analytics',
    'DataFlow Analytics Corp',
    'sow',
    'draft',
    NULL,
    'SOW for implementing predictive analytics dashboard with machine learning capabilities.',
    'medium',
    '{
      "effectiveDate": "2026-03-01",
      "contractValue": "$450,000",
      "termLength": "6 months",
      "governingLaw": "State of New York"
    }',
    '[{"industry":"Analytics"},{"region":"East Coast"}]',
    '2026-01-12T14:00:00Z',
    '2026-01-12T14:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000000105',
    '00000000-0000-0000-0000-000000000001',
    'Vendor Agreement - SecureIT Systems',
    'SecureIT Systems',
    'vendor',
    'approved',
    NULL,
    'Cybersecurity vendor agreement for managed security services including SOC monitoring and incident response.',
    'low',
    '{
      "effectiveDate": "2026-01-15",
      "expirationDate": "2027-01-14",
      "contractValue": "$360,000/year",
      "termLength": "12 months",
      "renewalTerms": "Annual renewal with 60 days notice",
      "governingLaw": "State of Texas",
      "liabilityCap": "$1,000,000"
    }',
    '[{"industry":"Cybersecurity"},{"region":"Central"}]',
    '2025-12-15T10:00:00Z',
    '2026-01-05T09:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000000106',
    '00000000-0000-0000-0000-000000000001',
    'Software License Agreement - InnovateTech',
    'InnovateTech Software',
    'license',
    'signed',
    NULL,
    'Enterprise software license for document management platform with unlimited user seats.',
    'low',
    '{
      "effectiveDate": "2026-01-01",
      "expirationDate": "2028-12-31",
      "contractValue": "$250,000/year",
      "termLength": "36 months",
      "governingLaw": "State of Washington"
    }',
    '[{"industry":"Software"},{"region":"Pacific Northwest"}]',
    '2025-11-20T09:00:00Z',
    '2025-12-18T11:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000000107',
    '00000000-0000-0000-0000-000000000003',
    'Employment Agreement - Jordan Rivera',
    'Jordan Rivera',
    'employment',
    'approved',
    NULL,
    'Employment agreement for Head of Operations with equity grant and confidentiality obligations.',
    'medium',
    '{
      "effectiveDate": "2026-01-15",
      "contractValue": "$180,000/year",
      "termLength": "12 months",
      "governingLaw": "State of Illinois",
      "terminationNotice": "30 days"
    }',
    '[{"industry":"Operations"},{"region":"Midwest"}]',
    '2025-12-01T12:00:00Z',
    '2026-01-02T09:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000000108',
    '00000000-0000-0000-0000-000000000001',
    'Statement of Work - Lumina Health',
    'Lumina Health Systems',
    'sow',
    'in-review',
    NULL,
    'SOW for patient engagement analytics implementation across three hospital sites.',
    'medium',
    '{
      "effectiveDate": "2026-02-15",
      "contractValue": "$620,000",
      "termLength": "9 months",
      "governingLaw": "State of Massachusetts"
    }',
    '[{"industry":"Healthcare"},{"region":"Northeast"}]',
    '2026-01-11T13:00:00Z',
    '2026-01-14T12:10:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000000109',
    '00000000-0000-0000-0000-000000000003',
    'Vendor Agreement - GreenLine Logistics',
    'GreenLine Logistics Ltd.',
    'vendor',
    'waiting-approval',
    NULL,
    'Vendor agreement for nationwide freight tracking and last-mile delivery services.',
    'high',
    '{
      "effectiveDate": "2026-02-01",
      "expirationDate": "2028-01-31",
      "contractValue": "$1,100,000/year",
      "termLength": "24 months",
      "governingLaw": "State of New Jersey",
      "liabilityCap": "$2,000,000",
      "terminationNotice": "60 days"
    }',
    '[{"industry":"Logistics"},{"region":"East Coast"}]',
    '2026-01-03T10:30:00Z',
    '2026-01-13T18:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000000110',
    '00000000-0000-0000-0000-000000000001',
    'Software License Agreement - FinEdge',
    'FinEdge Capital',
    'license',
    'draft',
    NULL,
    'License for risk modeling software with enterprise analytics module.',
    'medium',
    '{
      "effectiveDate": "2026-03-01",
      "expirationDate": "2029-02-28",
      "contractValue": "$900,000/year",
      "termLength": "36 months",
      "governingLaw": "State of New York"
    }',
    '[{"industry":"Financial Services"},{"region":"North America"}]',
    '2026-01-09T09:30:00Z',
    '2026-01-09T09:30:00Z'
  );

INSERT INTO contract_versions (
  id,
  contract_id,
  version_number,
  content,
  diff_from_previous,
  created_by,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000001001',
    '00000000-0000-0000-0000-000000000101',
    3,
    'MASTER SERVICES AGREEMENT\n\nThis Master Services Agreement ("Agreement") is entered into as of February 1, 2026 ("Effective Date") by and between:\n\nMeridian Legal Group ("Client")\nand\nTechCorp Solutions Inc. ("Provider")\n\n1. SERVICES\nProvider agrees to provide software development and maintenance services as described in individual Statements of Work ("SOW") attached hereto.\n\n2. TERM\nThis Agreement shall commence on the Effective Date and continue for thirty-six (36) months unless earlier terminated in accordance with Section 8.\n\n3. COMPENSATION\nClient shall pay Provider in accordance with the fees set forth in each SOW. Payment terms are Net 30 from invoice date.\n\n4. INTELLECTUAL PROPERTY\n4.1 All work product created by Provider specifically for Client under this Agreement shall be owned by Client upon full payment.\n4.2 Provider retains all rights to pre-existing intellectual property and general methodologies.\n\n5. CONFIDENTIALITY\nEach party agrees to maintain the confidentiality of the other party''s Confidential Information and not to disclose such information to any third party without prior written consent.\n\n6. INDEMNIFICATION\n6.1 Provider shall indemnify Client against any claims arising from Provider''s negligence or willful misconduct.\n6.2 Client shall indemnify Provider against any claims arising from Client''s use of deliverables in violation of this Agreement.\n\n7. LIMITATION OF LIABILITY\n7.1 NEITHER PARTY SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES.\n7.2 Provider''s total aggregate liability shall not exceed $5,000,000.\n\n8. TERMINATION\nEither party may terminate this Agreement with ninety (90) days written notice. Either party may terminate immediately upon material breach not cured within thirty (30) days of notice.\n\n9. GOVERNING LAW\nThis Agreement shall be governed by the laws of the State of Delaware.',
    'Updated liability cap from $3M to $5M; Added IP ownership clarification in Section 4.1',
    NULL,
    '2026-01-14T14:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000001002',
    '00000000-0000-0000-0000-000000000102',
    2,
    'MUTUAL NON-DISCLOSURE AGREEMENT\n\nThis Mutual Non-Disclosure Agreement ("Agreement") is entered into as of January 15, 2026 by and between:\n\nMeridian Legal Group ("Party A")\nand\nQuantum Dynamics LLC ("Party B")\n\nWHEREAS, the parties wish to explore a potential business relationship and, in connection therewith, may disclose to each other certain confidential and proprietary information.\n\n1. DEFINITION OF CONFIDENTIAL INFORMATION\n"Confidential Information" means any non-public information disclosed by either party, whether orally, in writing, or electronically, including but not limited to: trade secrets, business plans, customer lists, financial information, and technical data.\n\n2. OBLIGATIONS\n2.1 Each party agrees to hold the other''s Confidential Information in strict confidence.\n2.2 Each party shall use the Confidential Information solely for evaluating the potential business relationship.\n2.3 Each party shall limit disclosure to employees and advisors with a need to know.\n\n3. EXCLUSIONS\nThis Agreement does not apply to information that: (a) is or becomes publicly available; (b) was rightfully in the receiving party''s possession; (c) is independently developed; or (d) is disclosed pursuant to legal requirement.\n\n4. TERM\nThis Agreement shall remain in effect for twenty-four (24) months from the Effective Date.\n\n5. GOVERNING LAW\nThis Agreement shall be governed by the laws of the State of California.',
    NULL,
    NULL,
    '2026-01-13T16:45:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000001003',
    '00000000-0000-0000-0000-000000000103',
    4,
    'DATA PROCESSING AGREEMENT\n\nThis Data Processing Agreement ("DPA") is entered into as of February 1, 2026 between:\n\nMeridian Legal Group ("Controller")\nand\nCloudSecure Technologies ("Processor")\n\n1. SCOPE\nProcessor shall process Personal Data only on documented instructions from Controller.\n\n2. SECURITY\nProcessor shall implement appropriate technical and organizational measures to ensure a level of security appropriate to the risk.\n\n3. SUB-PROCESSORS\nProcessor may engage sub-processors with prior notice to Controller and shall remain fully liable for their performance.\n\n4. DATA BREACH\nProcessor shall notify Controller of any personal data breach without undue delay.\n\n5. AUDIT RIGHTS\nController may audit Processor''s compliance upon reasonable notice.\n\n6. TERM\nThis DPA shall remain in effect for the duration of the Services Agreement and for any required retention period.',
    'Added sub-processor notice requirements and clarified audit scope.',
    NULL,
    '2026-01-14T10:15:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000001004',
    '00000000-0000-0000-0000-000000000104',
    1,
    'STATEMENT OF WORK\n\nProject: Predictive Analytics Dashboard\nClient: Meridian Legal Group\nProvider: DataFlow Analytics Corp\n\n1. SCOPE OF SERVICES\nProvider will design and deploy a predictive analytics dashboard with monthly KPI reporting.\n\n2. DELIVERABLES\nDeliverables include data ingestion pipelines, dashboard UI, and documentation.\n\n3. TIMELINE\nProject duration is six (6) months from Effective Date.\n\n4. FEES\nTotal fees are $450,000 billed in monthly milestones.\n\n5. ACCEPTANCE\nClient shall have ten (10) business days to accept or reject deliverables.',
    NULL,
    NULL,
    '2026-01-12T14:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000001005',
    '00000000-0000-0000-0000-000000000105',
    5,
    'VENDOR AGREEMENT\n\nThis Vendor Agreement ("Agreement") is between Meridian Legal Group and SecureIT Systems.\n\n1. SERVICES\nSecureIT will provide managed security monitoring and incident response services.\n\n2. SERVICE LEVELS\nCritical incidents will be acknowledged within 30 minutes and resolved within 4 hours.\n\n3. INSURANCE\nVendor shall maintain cyber liability coverage of not less than $5,000,000.\n\n4. LIMITATION OF LIABILITY\nVendor liability is capped at $1,000,000 aggregate.\n\n5. TERM\nInitial term of twelve (12) months with automatic annual renewals.',
    'Updated SLA response times and increased cyber coverage requirements.',
    NULL,
    '2026-01-05T09:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000001006',
    '00000000-0000-0000-0000-000000000106',
    3,
    'SOFTWARE LICENSE AGREEMENT\n\nThis Agreement is between Meridian Legal Group and InnovateTech Software.\n\n1. LICENSE GRANT\nVendor grants a non-exclusive, enterprise-wide license to use the platform.\n\n2. SUPPORT\nStandard support includes 24/7 critical incident coverage and quarterly upgrades.\n\n3. FEES\nAnnual license fee is $250,000 due net 30.\n\n4. DATA SECURITY\nVendor will maintain SOC 2 Type II certification during the term.\n\n5. TERM\nInitial term of three (3) years.',
    NULL,
    NULL,
    '2025-12-18T11:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000001007',
    '00000000-0000-0000-0000-000000000107',
    2,
    'EMPLOYMENT AGREEMENT\n\nThis Employment Agreement is between Northstar Holdings ("Company") and Jordan Rivera ("Employee").\n\n1. POSITION\nEmployee will serve as Head of Operations and report to the COO.\n\n2. COMPENSATION\nBase salary of $180,000 and eligibility for annual bonus.\n\n3. CONFIDENTIALITY\nEmployee shall keep Company Confidential Information in strict confidence.\n\n4. NON-SOLICITATION\nEmployee will not solicit Company employees for twelve (12) months post-termination.\n\n5. TERMINATION\nEither party may terminate with thirty (30) days notice.',
    'Added non-solicitation period and clarified bonus eligibility.',
    NULL,
    '2026-01-02T09:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000001008',
    '00000000-0000-0000-0000-000000000108',
    1,
    'STATEMENT OF WORK\n\nProject: Patient Engagement Analytics\nClient: Lumina Health Systems\nProvider: Meridian Legal Group\n\n1. SCOPE\nDeploy analytics platform across three hospital locations with training support.\n\n2. DELIVERABLES\nDashboards, data governance documentation, and staff training sessions.\n\n3. FEES\nTotal fixed fee of $620,000 payable in four milestones.\n\n4. TIMELINE\nProject duration of nine (9) months from Effective Date.\n\n5. DATA PRIVACY\nProvider will comply with HIPAA data handling requirements.',
    NULL,
    NULL,
    '2026-01-11T13:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000001009',
    '00000000-0000-0000-0000-000000000109',
    2,
    'VENDOR AGREEMENT\n\nThis Agreement is between Northstar Holdings and GreenLine Logistics Ltd.\n\n1. SERVICES\nGreenLine will provide nationwide freight tracking and delivery services.\n\n2. SERVICE LEVELS\nOn-time delivery targets set at 96% monthly.\n\n3. TERMINATION\nEither party may terminate with sixty (60) days notice.\n\n4. LIABILITY\nVendor liability is capped at $2,000,000 with carve-outs for gross negligence.\n\n5. DATA SECURITY\nVendor shall encrypt shipment data at rest and in transit.',
    'Revised SLA target and added data security requirements.',
    NULL,
    '2026-01-13T18:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000001010',
    '00000000-0000-0000-0000-000000000110',
    1,
    'SOFTWARE LICENSE AGREEMENT\n\nThis Agreement is between Meridian Legal Group and FinEdge Capital.\n\n1. LICENSE GRANT\nLicense to use risk modeling software with enterprise analytics module.\n\n2. FEES\nAnnual license fee of $900,000 payable net 30.\n\n3. SUPPORT\nStandard support includes 24/7 critical coverage and quarterly upgrades.\n\n4. DATA SECURITY\nVendor will maintain ISO 27001 certification.\n\n5. TERM\nInitial term of three (3) years.',
    NULL,
    NULL,
    '2026-01-09T09:30:00Z'
  );

INSERT INTO clauses (
  id,
  organization_id,
  clause_type,
  jurisdiction,
  stance,
  text,
  metadata,
  usage_count,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000002001',
    '00000000-0000-0000-0000-000000000001',
    'Limitation of Liability',
    'Delaware',
    'standard',
    'NEITHER PARTY SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES ARISING OUT OF THIS AGREEMENT. THE TOTAL AGGREGATE LIABILITY OF EITHER PARTY SHALL NOT EXCEED THE TOTAL FEES PAID OR PAYABLE UNDER THIS AGREEMENT DURING THE TWELVE (12) MONTH PERIOD PRECEDING THE CLAIM.',
    '{"category":"Risk Allocation","lastAcceptedDate":"2026-01-10","commonOutcomes":["Accepted as-is","Modified to include carve-outs for IP and confidentiality","Cap increased to 24 months of fees"]}',
    47,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000002002',
    '00000000-0000-0000-0000-000000000001',
    'Indemnification',
    'Delaware',
    'strict',
    'Provider shall defend, indemnify, and hold harmless Client and its officers, directors, employees, and agents from and against any and all claims, damages, losses, costs, and expenses (including reasonable attorneys'' fees) arising from: (a) Provider''s breach of this Agreement; (b) Provider''s negligence or willful misconduct; (c) any claim that the deliverables infringe third-party intellectual property rights.',
    '{"category":"Risk Allocation","lastAcceptedDate":"2026-01-08","commonOutcomes":["Mutual indemnification added","Cap on indemnification obligations","Knowledge qualifier added"]}',
    38,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000002003',
    '00000000-0000-0000-0000-000000000001',
    'Confidentiality',
    'California',
    'standard',
    'Each party agrees to maintain the confidentiality of the other party''s Confidential Information and to use such information solely for the purposes contemplated by this Agreement. Confidential Information shall not be disclosed to any third party without the prior written consent of the disclosing party, except to employees, contractors, and advisors with a need to know who are bound by confidentiality obligations at least as protective as those contained herein.',
    '{"category":"Data Protection","lastAcceptedDate":"2026-01-12","commonOutcomes":["Accepted as-is","Duration extended to 5 years","Residuals clause added"]}',
    62,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000002004',
    '00000000-0000-0000-0000-000000000001',
    'Data Processing',
    'EU/Ireland',
    'strict',
    'Processor shall process Personal Data only on documented instructions from Controller, including with regard to transfers of Personal Data to a third country or an international organization. Processor shall ensure that persons authorized to process Personal Data have committed themselves to confidentiality. Processor shall implement appropriate technical and organizational measures to ensure a level of security appropriate to the risk.',
    '{"category":"Data Protection","lastAcceptedDate":"2026-01-05","commonOutcomes":["GDPR Standard Contractual Clauses incorporated","Sub-processor list required","Audit rights expanded"]}',
    24,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000002005',
    '00000000-0000-0000-0000-000000000001',
    'Termination for Convenience',
    'Delaware',
    'flexible',
    'Either party may terminate this Agreement for convenience upon sixty (60) days prior written notice to the other party. Upon termination for convenience by Client, Client shall pay Provider for all services rendered through the termination date plus any non-cancellable commitments made by Provider in reliance on this Agreement.',
    '{"category":"Term & Termination","lastAcceptedDate":"2025-12-20","commonOutcomes":["Notice period extended to 90 days","Wind-down services provision added","Termination fee negotiated"]}',
    31,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000002006',
    '00000000-0000-0000-0000-000000000001',
    'Intellectual Property Ownership',
    'Delaware',
    'standard',
    'All work product, deliverables, and materials created by Provider specifically for Client under this Agreement ("Work Product") shall be owned by Client upon full payment. Provider hereby assigns to Client all right, title, and interest in and to the Work Product, including all intellectual property rights therein. Provider retains all rights to its pre-existing intellectual property, tools, methodologies, and know-how ("Provider IP"), and grants Client a non-exclusive license to use Provider IP solely as embedded in the Work Product.',
    '{"category":"Intellectual Property","lastAcceptedDate":"2026-01-14","commonOutcomes":["Joint ownership for certain deliverables","License-back to Provider for portfolio use","Escrow arrangement for source code"]}',
    44,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000002007',
    '00000000-0000-0000-0000-000000000001',
    'Force Majeure',
    'New York',
    'standard',
    'Neither party shall be liable for delays caused by events beyond reasonable control, including acts of God, war, riots, strikes, or government actions.',
    '{"category":"General Provisions","lastAcceptedDate":"2025-11-30","commonOutcomes":["Pandemic specifically included","Mitigation obligations added","Termination right after 90 days"]}',
    28,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000002008',
    '00000000-0000-0000-0000-000000000001',
    'Non-Solicitation',
    'Texas',
    'flexible',
    'During the term and for twelve (12) months thereafter, neither party shall solicit for employment any employee of the other party who was materially involved in the Agreement.',
    '{"category":"Employment","lastAcceptedDate":"2025-12-15","commonOutcomes":["Duration reduced to 6 months","Recruitment fee alternative","Mutual obligation confirmed"]}',
    19,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000002009',
    '00000000-0000-0000-0000-000000000001',
    'Audit Rights',
    'EU/Ireland',
    'strict',
    'Controller shall have the right to conduct audits to verify Processor''s compliance with this Agreement and applicable data protection laws.',
    '{"category":"Data Protection","lastAcceptedDate":"2026-01-03","commonOutcomes":["Third-party audit reports accepted","Frequency limited to annual","Cost-sharing for audits"]}',
    16,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000002010',
    '00000000-0000-0000-0000-000000000001',
    'Insurance Requirements',
    'Delaware',
    'standard',
    'Provider shall maintain Commercial General Liability, Professional Liability, and Cyber Liability insurance with coverage limits appropriate to the engagement.',
    '{"category":"Risk Allocation","lastAcceptedDate":"2025-12-10","commonOutcomes":["Coverage amounts increased","Additional insured endorsement required","Waiver of subrogation added"]}',
    22,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000002011',
    '00000000-0000-0000-0000-000000000001',
    'Change of Control',
    'New York',
    'standard',
    'Either party may terminate this Agreement if the other party undergoes a change of control to a direct competitor, with at least sixty (60) days prior notice.',
    '{"category":"Corporate Governance","lastAcceptedDate":"2026-01-07","commonOutcomes":["Notice period shortened to 30 days","Termination right limited to direct competitors"]}',
    14,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000002012',
    '00000000-0000-0000-0000-000000000001',
    'Assignment',
    'California',
    'flexible',
    'Neither party may assign this Agreement without prior written consent, except to an affiliate or in connection with a merger or sale of substantially all assets.',
    '{"category":"General Provisions","lastAcceptedDate":"2026-01-04","commonOutcomes":["Consent not unreasonably withheld added","Affiliate assignment clarified"]}',
    27,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000002013',
    '00000000-0000-0000-0000-000000000001',
    'Service Level Credits',
    'Texas',
    'strict',
    'If Vendor fails to meet Service Levels, Client will receive service credits equal to 5% of monthly fees per breach, up to 25% of monthly fees.',
    '{"category":"Service Levels","lastAcceptedDate":"2026-01-09","commonOutcomes":["Credits increased to 10% per breach","Credits apply to chronic failures"]}',
    18,
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000002014',
    '00000000-0000-0000-0000-000000000001',
    'Data Retention and Deletion',
    'EU/Ireland',
    'strict',
    'Upon termination, Processor shall delete or return Personal Data and certify deletion within thirty (30) days unless retention is required by law.',
    '{"category":"Data Protection","lastAcceptedDate":"2026-01-02","commonOutcomes":["Deletion window extended to 60 days","Return option limited to export format"]}',
    12,
    NOW()
  );

INSERT INTO suggestions (
  id,
  contract_id,
  version_id,
  location,
  before_text,
  after_text,
  rationale,
  risk_level,
  status,
  created_by,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000003001',
    '00000000-0000-0000-0000-000000000101',
    '00000000-0000-0000-0000-000000001001',
    '{"sectionAnchor":"section-7","lineNumber":42}',
    'Provider''s total aggregate liability shall not exceed $5,000,000.',
    'Provider''s total aggregate liability shall not exceed the greater of $5,000,000 or the total fees paid under this Agreement during the preceding twelve (12) month period.',
    'Adding a floor tied to fees paid provides additional protection as the contract value grows over time.',
    'medium',
    'pending',
    'AI',
    '2026-01-14T15:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003002',
    '00000000-0000-0000-0000-000000000101',
    '00000000-0000-0000-0000-000000001001',
    '{"sectionAnchor":"section-6","lineNumber":36}',
    'Provider shall indemnify Client against any claims arising from Provider''s negligence or willful misconduct.',
    'Provider shall defend, indemnify, and hold harmless Client against any third-party claims arising from: (a) Provider''s negligence or willful misconduct; (b) Provider''s breach of this Agreement; (c) any claim that the deliverables infringe third-party intellectual property rights.',
    'Expanding indemnification to include defense obligations and IP infringement protection aligns with the MSA playbook.',
    'high',
    'pending',
    'AI',
    '2026-01-14T15:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003003',
    '00000000-0000-0000-0000-000000000101',
    '00000000-0000-0000-0000-000000001001',
    '{"sectionAnchor":"section-4","lineNumber":22}',
    'All work product created by Provider specifically for Client under this Agreement shall be owned by Client upon full payment.',
    'All work product created by Provider specifically for Client under this Agreement ("Work Product") shall be owned by Client. Provider hereby assigns to Client all right, title, and interest in and to the Work Product, including all intellectual property rights therein. Provider shall execute any documents reasonably requested by Client to perfect such ownership.',
    'Strengthening IP assignment language removes ambiguity about when ownership transfers and adds perfection obligations.',
    'medium',
    'pending',
    'AI',
    '2026-01-14T15:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003004',
    '00000000-0000-0000-0000-000000000101',
    '00000000-0000-0000-0000-000000001001',
    '{"sectionAnchor":"section-5","lineNumber":28}',
    'Each party agrees to maintain the confidentiality of the other party''s Confidential Information and not to disclose such information to any third party without prior written consent.',
    'Each party agrees to: (a) maintain the confidentiality of the other party''s Confidential Information using at least the same degree of care used to protect its own confidential information, but no less than reasonable care; (b) use Confidential Information solely for purposes of this Agreement; (c) limit disclosure to employees and contractors with a need to know who are bound by confidentiality obligations. Confidentiality obligations shall survive termination for five (5) years.',
    'Adding standard of care, use restrictions, and survival period strengthens confidentiality protection.',
    'low',
    'pending',
    'AI',
    '2026-01-14T15:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003005',
    '00000000-0000-0000-0000-000000000101',
    '00000000-0000-0000-0000-000000001001',
    '{"sectionAnchor":"section-8","lineNumber":45}',
    'Either party may terminate this Agreement with ninety (90) days written notice.',
    'Either party may terminate this Agreement for convenience upon ninety (90) days prior written notice. Upon termination by Client, Client shall pay Provider for: (a) all services rendered through the termination date; (b) non-cancellable commitments made by Provider; and (c) a wind-down fee equal to one month of average monthly fees.',
    'Adding payment obligations upon termination protects against sudden termination losses.',
    'medium',
    'pending',
    'AI',
    '2026-01-14T15:05:00Z'
  );

INSERT INTO comment_threads (
  id,
  contract_id,
  clause_id,
  text_range,
  status,
  assigned_to,
  decision_tag,
  decision_rationale,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000004001',
    '00000000-0000-0000-0000-000000000101',
    'section-7',
    '{"start":0,"end":0}',
    'open',
    NULL,
    NULL,
    NULL,
    '2026-01-14T10:00:00Z'
  );

INSERT INTO comment_messages (
  id,
  thread_id,
  author_id,
  text,
  mentions,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000005001',
    '00000000-0000-0000-0000-000000004001',
    NULL,
    'The $5M cap seems high for a 3-year MSA. Our standard is typically 12 months of fees.',
    '{}',
    '2026-01-14T10:00:00Z'
  );

INSERT INTO decisions (
  id,
  organization_id,
  contract_id,
  clause_id,
  clause_name,
  outcome,
  rationale,
  approver_id,
  clause_text_at_decision,
  changes_from_standard,
  ai_recommended_stance,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000006001',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000101',
    'clause-1',
    'Limitation of Liability',
    'needs-escalation',
    'TechCorp requesting $5M aggregate cap which is higher than our standard (would be ~$800K based on annual fees). Need GC approval given contract value and strategic importance.',
    NULL,
    'Provider''s total aggregate liability shall not exceed $5,000,000.',
    'Cap is 6x higher than standard formula. Exception requires GC approval.',
    NULL,
    '2026-01-14T14:30:00Z'
  );

INSERT INTO obligations (
  id,
  contract_id,
  obligation_text,
  owner_id,
  due_date,
  status,
  risk_note,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000007001',
    '00000000-0000-0000-0000-000000000101',
    'Provide quarterly service performance reports to Client within 15 days of quarter end',
    NULL,
    '2026-04-15',
    'open',
    'First report due Q1 2026. Ensure TechCorp understands reporting requirements.',
    '2026-01-14T09:00:00Z'
  );

INSERT INTO audit_events (
  id,
  organization_id,
  actor_id,
  action,
  entity_type,
  entity_id,
  metadata,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000008001',
    '00000000-0000-0000-0000-000000000001',
    NULL,
    'applied_redline',
    'contract',
    '00000000-0000-0000-0000-000000000101',
    '{"suggestionId":"00000000-0000-0000-0000-000000003001","section":"Intellectual Property"}',
    '2026-01-14T14:30:00Z'
  );

-- Contract reviewers
INSERT INTO contract_reviewers (contract_id, user_id)
VALUES
  ('00000000-0000-0000-0000-000000000101', '00000000-0000-0000-0000-000000010003'),
  ('00000000-0000-0000-0000-000000000101', '00000000-0000-0000-0000-000000010004'),
  ('00000000-0000-0000-0000-000000000102', '00000000-0000-0000-0000-000000010002'),
  ('00000000-0000-0000-0000-000000000103', '00000000-0000-0000-0000-000000010003'),
  ('00000000-0000-0000-0000-000000000103', '00000000-0000-0000-0000-000000010004'),
  ('00000000-0000-0000-0000-000000000105', '00000000-0000-0000-0000-000000010003'),
  ('00000000-0000-0000-0000-000000000106', '00000000-0000-0000-0000-000000010002'),
  ('00000000-0000-0000-0000-000000000106', '00000000-0000-0000-0000-000000010004'),
  ('00000000-0000-0000-0000-000000000107', '00000000-0000-0000-0000-000000010009'),
  ('00000000-0000-0000-0000-000000000108', '00000000-0000-0000-0000-000000010007'),
  ('00000000-0000-0000-0000-000000000108', '00000000-0000-0000-0000-000000010003'),
  ('00000000-0000-0000-0000-000000000109', '00000000-0000-0000-0000-000000010006'),
  ('00000000-0000-0000-0000-000000000109', '00000000-0000-0000-0000-000000010007'),
  ('00000000-0000-0000-0000-000000000110', '00000000-0000-0000-0000-000000010002'),
  ('00000000-0000-0000-0000-000000000110', '00000000-0000-0000-0000-000000010004');

-- Additional comment threads
INSERT INTO comment_threads (
  id,
  contract_id,
  clause_id,
  text_range,
  status,
  assigned_to,
  decision_tag,
  decision_rationale,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000004002',
    '00000000-0000-0000-0000-000000000101',
    'section-4',
    '{"start":0,"end":0}',
    'resolved',
    '00000000-0000-0000-0000-000000010003',
    'accepted',
    'Updated IP section to use standard assignment language. Provider agreed to immediate ownership with payment terms remaining Net 30.',
    '2026-01-13T14:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000004003',
    '00000000-0000-0000-0000-000000000101',
    'section-6',
    '{"start":0,"end":0}',
    'open',
    '00000000-0000-0000-0000-000000010003',
    NULL,
    NULL,
    '2026-01-14T09:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000004004',
    '00000000-0000-0000-0000-000000000101',
    'section-8',
    '{"start":0,"end":0}',
    'resolved',
    '00000000-0000-0000-0000-000000010004',
    'accepted',
    'Accepted 90-day termination notice as reasonable for engagement size.',
    '2026-01-13T11:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000004005',
    '00000000-0000-0000-0000-000000000101',
    'section-3',
    '{"start":0,"end":0}',
    'open',
    '00000000-0000-0000-0000-000000010003',
    NULL,
    NULL,
    '2026-01-12T16:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000004006',
    '00000000-0000-0000-0000-000000000101',
    'section-5',
    '{"start":0,"end":0}',
    'open',
    '00000000-0000-0000-0000-000000010003',
    NULL,
    NULL,
    '2026-01-14T08:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000004007',
    '00000000-0000-0000-0000-000000000103',
    'data-breach',
    '{"start":0,"end":0}',
    'open',
    '00000000-0000-0000-0000-000000010002',
    NULL,
    NULL,
    '2026-01-14T09:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000004008',
    '00000000-0000-0000-0000-000000000108',
    'section-5',
    '{"start":0,"end":0}',
    'open',
    '00000000-0000-0000-0000-000000010002',
    NULL,
    NULL,
    '2026-01-14T11:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000004009',
    '00000000-0000-0000-0000-000000000109',
    'section-2',
    '{"start":0,"end":0}',
    'open',
    '00000000-0000-0000-0000-000000010008',
    NULL,
    NULL,
    '2026-01-13T16:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000004010',
    '00000000-0000-0000-0000-000000000107',
    'section-4',
    '{"start":0,"end":0}',
    'resolved',
    '00000000-0000-0000-0000-000000010006',
    'accepted',
    'Maintained 12-month non-solicit due to executive position.',
    '2026-01-02T08:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000004011',
    '00000000-0000-0000-0000-000000000110',
    'section-4',
    '{"start":0,"end":0}',
    'open',
    '00000000-0000-0000-0000-000000010003',
    NULL,
    NULL,
    '2026-01-09T10:00:00Z'
  );

INSERT INTO comment_messages (
  id,
  thread_id,
  author_id,
  text,
  mentions,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000005002',
    '00000000-0000-0000-0000-000000004001',
    '00000000-0000-0000-0000-000000010003',
    'Agreed, but TechCorp pushed back hard on this in the last round. They initially wanted unlimited liability for us. The $5M was their compromise.',
    '{}',
    '2026-01-14T10:15:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005003',
    '00000000-0000-0000-0000-000000004001',
    '00000000-0000-0000-0000-000000010004',
    'From a business perspective, we really need this deal. Can we accept with a carve-out for IP infringement and data breaches?',
    '{}',
    '2026-01-14T11:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005004',
    '00000000-0000-0000-0000-000000004002',
    '00000000-0000-0000-0000-000000010003',
    'We should clarify the IP ownership language. "Upon full payment" could create issues if there''s a payment dispute.',
    '{}',
    '2026-01-13T14:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005005',
    '00000000-0000-0000-0000-000000004002',
    '00000000-0000-0000-0000-000000010002',
    'Good catch. Let''s use our standard assignment language with immediate ownership and a security interest for Provider until payment.',
    '{}',
    '2026-01-13T14:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005006',
    '00000000-0000-0000-0000-000000004003',
    '00000000-0000-0000-0000-000000010002',
    'TechCorp''s indemnification is one-sided. We need mutual indemnification with IP carve-outs.',
    '{}',
    '2026-01-14T09:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005007',
    '00000000-0000-0000-0000-000000004003',
    '00000000-0000-0000-0000-000000010003',
    '@james.miller can you confirm business is okay with us pushing back on this?',
    '{}',
    '2026-01-14T09:15:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005008',
    '00000000-0000-0000-0000-000000004003',
    '00000000-0000-0000-0000-000000010004',
    'Yes, mutual indemnification is a must-have. Don''t compromise on this one.',
    '{}',
    '2026-01-14T09:45:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005009',
    '00000000-0000-0000-0000-000000004004',
    '00000000-0000-0000-0000-000000010004',
    '90 days notice for termination seems long. Can we negotiate down to 60?',
    '{}',
    '2026-01-13T11:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005010',
    '00000000-0000-0000-0000-000000004004',
    '00000000-0000-0000-0000-000000010002',
    'TechCorp needs the longer notice to reallocate resources. 90 days is reasonable for an MSA this size.',
    '{}',
    '2026-01-13T11:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005011',
    '00000000-0000-0000-0000-000000004005',
    '00000000-0000-0000-0000-000000010004',
    'Net 30 works, but we should add late payment interest to incentivize timely payments.',
    '{}',
    '2026-01-12T16:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005012',
    '00000000-0000-0000-0000-000000004005',
    '00000000-0000-0000-0000-000000010003',
    'Standard is 1.5% per month. I''ll add it to the redlines.',
    '{}',
    '2026-01-12T16:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005013',
    '00000000-0000-0000-0000-000000004005',
    '00000000-0000-0000-0000-000000010002',
    'Make sure it says "lesser of 1.5% or max legal rate" to avoid usury issues.',
    '{}',
    '2026-01-12T17:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005014',
    '00000000-0000-0000-0000-000000004006',
    '00000000-0000-0000-0000-000000010003',
    'Missing survival period for confidentiality. Should be 5 years post-termination minimum.',
    '{}',
    '2026-01-14T08:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005015',
    '00000000-0000-0000-0000-000000004006',
    '00000000-0000-0000-0000-000000010002',
    'Agreed. Also add the standard of care language - "reasonable care" at minimum.',
    '{}',
    '2026-01-14T08:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005016',
    '00000000-0000-0000-0000-000000004007',
    '00000000-0000-0000-0000-000000010002',
    'CloudSecure wants 72-hour breach notification. GDPR best practice is 48 hours. We should push back.',
    '{}',
    '2026-01-14T09:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005017',
    '00000000-0000-0000-0000-000000004007',
    '00000000-0000-0000-0000-000000010003',
    'Agreed. Also need to ensure the notification includes all Article 33 requirements.',
    '{}',
    '2026-01-14T09:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005018',
    '00000000-0000-0000-0000-000000004008',
    '00000000-0000-0000-0000-000000010002',
    'We need to confirm HIPAA compliance language is strong enough for Lumina.',
    '{}',
    '2026-01-14T11:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005019',
    '00000000-0000-0000-0000-000000004008',
    '00000000-0000-0000-0000-000000010007',
    'Business is aligned as long as we can meet the data residency requirement.',
    '{}',
    '2026-01-14T11:20:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005020',
    '00000000-0000-0000-0000-000000004009',
    '00000000-0000-0000-0000-000000010008',
    'GreenLine wants to hold at 96% on-time delivery. We should push for 97.5%.',
    '{}',
    '2026-01-13T16:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005021',
    '00000000-0000-0000-0000-000000004009',
    '00000000-0000-0000-0000-000000010006',
    'Agree. Add service credits if they miss two months in a row.',
    '{}',
    '2026-01-13T17:10:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005022',
    '00000000-0000-0000-0000-000000004010',
    '00000000-0000-0000-0000-000000010006',
    'We should keep the non-solicit at 12 months, not 6.',
    '{}',
    '2026-01-02T08:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005023',
    '00000000-0000-0000-0000-000000004010',
    '00000000-0000-0000-0000-000000010009',
    'Approved. 12 months aligns with leadership roles.',
    '{}',
    '2026-01-02T08:45:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005024',
    '00000000-0000-0000-0000-000000004011',
    '00000000-0000-0000-0000-000000010003',
    'FinEdge is willing to provide ISO certification but not SOC 2 reports.',
    '{}',
    '2026-01-09T10:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000005025',
    '00000000-0000-0000-0000-000000004011',
    '00000000-0000-0000-0000-000000010002',
    'We should insist on SOC 2 or equivalent third-party audit evidence.',
    '{}',
    '2026-01-09T10:15:00Z'
  );

INSERT INTO suggestions (
  id,
  contract_id,
  version_id,
  location,
  before_text,
  after_text,
  rationale,
  risk_level,
  status,
  created_by,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000003006',
    '00000000-0000-0000-0000-000000000101',
    '00000000-0000-0000-0000-000000001001',
    '{"sectionAnchor":"section-3","lineNumber":18}',
    'Payment terms are Net 30 from invoice date.',
    'Payment terms are Net 30 from invoice date. Late payments shall accrue interest at the lesser of 1.5% per month or the maximum rate permitted by law. Client shall reimburse Provider for reasonable collection costs, including attorneys'' fees.',
    'Adding late payment penalties incentivizes timely payment and covers collection costs if needed.',
    'low',
    'pending',
    'AI',
    '2026-01-14T15:06:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003007',
    '00000000-0000-0000-0000-000000000101',
    '00000000-0000-0000-0000-000000001001',
    '{"sectionAnchor":"section-2","lineNumber":14}',
    'This Agreement shall commence on the Effective Date and continue for thirty-six (36) months unless earlier terminated in accordance with Section 8.',
    'This Agreement shall commence on the Effective Date and continue for an initial term of thirty-six (36) months (the "Initial Term"). Thereafter, this Agreement shall automatically renew for successive twelve (12) month periods (each a "Renewal Term") unless either party provides written notice of non-renewal at least ninety (90) days prior to the end of the then-current term.',
    'Clarifying auto-renewal terms prevents ambiguity at contract end and ensures continuity of services.',
    'low',
    'pending',
    'AI',
    '2026-01-14T15:07:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003008',
    '00000000-0000-0000-0000-000000000101',
    '00000000-0000-0000-0000-000000001001',
    '{"sectionAnchor":"section-9","lineNumber":48}',
    'This Agreement shall be governed by the laws of the State of Delaware.',
    'This Agreement shall be governed by the laws of the State of Delaware, without regard to its conflict of laws principles. Any dispute arising under this Agreement shall be resolved exclusively in the state or federal courts located in Wilmington, Delaware, and each party consents to personal jurisdiction in such courts.',
    'Adding venue selection and personal jurisdiction consent prevents forum shopping disputes.',
    'low',
    'pending',
    'AI',
    '2026-01-14T15:08:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003009',
    '00000000-0000-0000-0000-000000000101',
    '00000000-0000-0000-0000-000000001001',
    '{"sectionAnchor":"section-1","lineNumber":10}',
    'Provider agrees to provide software development and maintenance services as described in individual Statements of Work ("SOW") attached hereto.',
    'Provider agrees to provide software development and maintenance services as described in individual Statements of Work ("SOW") attached hereto and incorporated by reference. Each SOW shall specify: (a) scope of services; (b) deliverables and acceptance criteria; (c) timeline and milestones; (d) fees and payment schedule; and (e) Provider personnel assigned. In the event of conflict between this Agreement and any SOW, this Agreement shall control.',
    'Specifying required SOW contents and establishing document hierarchy prevents scope disputes and ensures completeness.',
    'medium',
    'pending',
    'AI',
    '2026-01-14T15:09:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003010',
    '00000000-0000-0000-0000-000000000101',
    '00000000-0000-0000-0000-000000001001',
    '{"sectionAnchor":"section-6","lineNumber":38}',
    'Client shall indemnify Provider against any claims arising from Client''s use of deliverables in violation of this Agreement.',
    'Client shall defend, indemnify, and hold harmless Provider against any third-party claims arising from: (a) Client''s use of deliverables in violation of this Agreement; (b) Client''s breach of any representation or warranty herein; (c) Client materials provided to Provider that infringe third-party rights.',
    'Mutual indemnification structure ensures balanced risk allocation between parties.',
    'medium',
    'pending',
    'AI',
    '2026-01-14T15:10:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003011',
    '00000000-0000-0000-0000-000000000101',
    '00000000-0000-0000-0000-000000001001',
    '{"sectionAnchor":"section-7","lineNumber":40}',
    'NEITHER PARTY SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES.',
    'NEITHER PARTY SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, PUNITIVE, OR EXEMPLARY DAMAGES, INCLUDING LOSS OF PROFITS, REVENUE, DATA, OR BUSINESS OPPORTUNITY, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. This limitation shall not apply to: (a) breaches of confidentiality; (b) indemnification obligations; (c) willful misconduct or gross negligence.',
    'Adding carve-outs for critical obligations ensures consequential damages exclusion doesn''t undermine key protections.',
    'high',
    'pending',
    'AI',
    '2026-01-14T15:11:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003012',
    '00000000-0000-0000-0000-000000000101',
    '00000000-0000-0000-0000-000000001001',
    '{"sectionAnchor":"section-4","lineNumber":25}',
    'Provider retains all rights to pre-existing intellectual property and general methodologies.',
    'Provider retains all rights to its pre-existing intellectual property, tools, frameworks, and general methodologies ("Provider IP"). Provider grants Client a non-exclusive, perpetual, royalty-free license to use Provider IP solely as embedded in or necessary to use the Work Product delivered hereunder.',
    'Explicit license grant for Provider IP ensures Client can use deliverables without ongoing restrictions.',
    'medium',
    'pending',
    'AI',
    '2026-01-14T15:12:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003013',
    '00000000-0000-0000-0000-000000000103',
    '00000000-0000-0000-0000-000000001003',
    '{"sectionAnchor":"data-breach","lineNumber":15}',
    'Processor shall notify Controller of any personal data breach without undue delay.',
    'Processor shall notify Controller of any personal data breach without undue delay and in any event within forty-eight (48) hours of becoming aware of such breach. Notification shall include: (a) description of the nature of the breach; (b) categories and approximate number of data subjects affected; (c) likely consequences; (d) measures taken or proposed to address the breach.',
    'GDPR requires notification "without undue delay" but specifying 48 hours provides operational clarity and is consistent with your DPA playbook. The detailed notification requirements help ensure compliance with Article 33.',
    'high',
    'pending',
    'AI',
    '2026-01-14T10:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003014',
    '00000000-0000-0000-0000-000000000105',
    '00000000-0000-0000-0000-000000001005',
    '{"sectionAnchor":"section-3","lineNumber":14}',
    'Vendor shall maintain cyber liability coverage of not less than $5,000,000.',
    'Vendor shall maintain cyber liability coverage of not less than $5,000,000 and provide certificates of insurance annually. Coverage shall include incident response and data restoration costs.',
    'Adding certificate delivery and explicit coverage scope ensures the insurance requirement is enforceable and aligned with the incident response obligations.',
    'medium',
    'pending',
    'AI',
    '2026-01-14T12:20:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003015',
    '00000000-0000-0000-0000-000000000107',
    '00000000-0000-0000-0000-000000001007',
    '{"sectionAnchor":"section-3","lineNumber":12}',
    'Employee shall keep Company Confidential Information in strict confidence.',
    'Employee shall keep Company Confidential Information in strict confidence and return all Company materials within five (5) days of termination. Confidentiality obligations shall survive for five (5) years.',
    'Adding return obligations and survival period improves enforceability and data hygiene.',
    'low',
    'pending',
    'AI',
    '2026-01-02T10:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003016',
    '00000000-0000-0000-0000-000000000108',
    '00000000-0000-0000-0000-000000001008',
    '{"sectionAnchor":"section-2","lineNumber":8}',
    'Dashboards, data governance documentation, and staff training sessions.',
    'Dashboards, data governance documentation, staff training sessions, and an acceptance checklist with objective criteria for each deliverable.',
    'Objective acceptance criteria reduces disputes and accelerates milestone approval.',
    'medium',
    'pending',
    'AI',
    '2026-01-14T12:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003017',
    '00000000-0000-0000-0000-000000000109',
    '00000000-0000-0000-0000-000000001009',
    '{"sectionAnchor":"section-2","lineNumber":8}',
    'On-time delivery targets set at 96% monthly.',
    'On-time delivery targets set at 97.5% monthly with service credits triggered for performance below target.',
    'Raising the SLA target and adding credits aligns the contract with current logistics benchmarks.',
    'high',
    'pending',
    'AI',
    '2026-01-13T18:20:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000003018',
    '00000000-0000-0000-0000-000000000110',
    '00000000-0000-0000-0000-000000001010',
    '{"sectionAnchor":"section-4","lineNumber":14}',
    'Vendor will maintain ISO 27001 certification.',
    'Vendor will maintain ISO 27001 certification and provide annual SOC 2 Type II reports upon request.',
    'Adding SOC 2 reporting provides ongoing assurance beyond certification status.',
    'medium',
    'pending',
    'AI',
    '2026-01-09T10:30:00Z'
  );

INSERT INTO decisions (
  id,
  organization_id,
  contract_id,
  clause_id,
  clause_name,
  outcome,
  rationale,
  approver_id,
  clause_text_at_decision,
  changes_from_standard,
  ai_recommended_stance,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000006002',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000105',
    'clause-1',
    'Limitation of Liability',
    'exception',
    'Accepted $1M aggregate cap (below our standard of 12 months fees = $360K) because SecureIT provides critical security infrastructure and the risk of finding an alternative vendor mid-year outweighs the liability exposure. Mitigated by requiring $5M cyber insurance.',
    '00000000-0000-0000-0000-000000010002',
    'Provider''s total aggregate liability shall not exceed $1,000,000.',
    'Standard clause caps at 12 months of fees. Exception granted for fixed $1M cap.',
    'For future security vendor agreements, consider requiring minimum liability cap of $2M or 24 months of fees, whichever is greater.',
    '2026-01-05T09:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000006003',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000106',
    'clause-2',
    'Indemnification',
    'accepted',
    'InnovateTech agreed to our standard mutual indemnification with IP infringement carve-out. Their counsel confirmed the language aligns with their standard agreements.',
    '00000000-0000-0000-0000-000000010003',
    'Provider shall defend, indemnify, and hold harmless Client and its officers, directors, employees, and agents from and against any and all claims, damages, losses, costs, and expenses (including reasonable attorneys'' fees) arising from: (a) Provider''s breach of this Agreement; (b) Provider''s negligence or willful misconduct; (c) any claim that the deliverables infringe third-party intellectual property rights.',
    'None - accepted as standard.',
    'Continue using mutual indemnification as baseline for software license agreements.',
    '2025-12-18T11:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000006004',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000102',
    'clause-3',
    'Confidentiality',
    'accepted',
    'Standard mutual NDA confidentiality terms accepted. 24-month term is appropriate for preliminary partnership discussions.',
    '00000000-0000-0000-0000-000000010003',
    'Each party agrees to maintain the confidentiality of the other party''s Confidential Information and to use such information solely for the purposes contemplated by this Agreement. Confidential Information shall not be disclosed to any third party without the prior written consent of the disclosing party, except to employees, contractors, and advisors with a need to know who are bound by confidentiality obligations at least as protective as those contained herein.',
    NULL,
    NULL,
    '2026-01-13T16:45:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000006005',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000103',
    'clause-4',
    'Data Processing',
    'exception',
    'Accepted CloudSecure''s request to use their standard sub-processor list with notification-only (not consent) for changes. Mitigated by requiring 30-day advance notice and right to terminate if sub-processor is unacceptable.',
    '00000000-0000-0000-0000-000000010002',
    'Processor shall process Personal Data only on documented instructions from Controller, including with regard to transfers of Personal Data to a third country or an international organization. Processor shall ensure that persons authorized to process Personal Data have committed themselves to confidentiality. Processor shall implement appropriate technical and organizational measures to ensure a level of security appropriate to the risk.',
    'Standard requires consent for sub-processor changes. Exception for notification-only with termination right.',
    'For cloud service providers, notification-only for sub-processors is acceptable if termination rights are preserved.',
    '2026-01-10T15:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000006006',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000101',
    'clause-6',
    'Intellectual Property Ownership',
    'accepted',
    'TechCorp accepted our standard IP ownership with immediate assignment upon creation. They retain license to pre-existing IP which is acceptable.',
    '00000000-0000-0000-0000-000000010003',
    'All work product, deliverables, and materials created by Provider specifically for Client under this Agreement ("Work Product") shall be owned by Client upon full payment. Provider hereby assigns to Client all right, title, and interest in and to the Work Product, including all intellectual property rights therein. Provider retains all rights to its pre-existing intellectual property, tools, methodologies, and know-how ("Provider IP"), and grants Client a non-exclusive license to use Provider IP solely as embedded in the Work Product.',
    NULL,
    NULL,
    '2026-01-14T12:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000006007',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000103',
    'clause-9',
    'Audit Rights',
    'exception',
    'CloudSecure will provide SOC 2 Type II reports annually in lieu of on-site audits. On-site audit rights preserved for material concerns or data incidents only. Cost-effective compromise that still provides assurance.',
    '00000000-0000-0000-0000-000000010002',
    'Controller shall have the right to conduct audits to verify Processor''s compliance with this Agreement and applicable data protection laws.',
    'Standard allows annual on-site audits. Exception for SOC 2 reliance with on-site rights for cause.',
    'SOC 2 reliance is acceptable for established cloud providers. Preserve on-site rights for incidents.',
    '2026-01-08T10:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000006008',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000108',
    'clause-14',
    'Data Retention and Deletion',
    'accepted',
    'Lumina accepted the standard deletion timeline and certification requirement. Aligns with HIPAA retention expectations.',
    '00000000-0000-0000-0000-000000010002',
    'Upon termination, Processor shall delete or return Personal Data and certify deletion within thirty (30) days unless retention is required by law.',
    NULL,
    NULL,
    '2026-01-14T12:45:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000006009',
    '00000000-0000-0000-0000-000000000003',
    '00000000-0000-0000-0000-000000000107',
    'clause-12',
    'Assignment',
    'accepted',
    'Assignment with affiliate carve-out accepted. Appropriate for employment agreement given corporate structure.',
    '00000000-0000-0000-0000-000000010009',
    'Neither party may assign this Agreement without the prior written consent of the other party, except to an affiliate or in connection with a merger or sale of substantially all assets.',
    NULL,
    NULL,
    '2026-01-02T09:15:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000006010',
    '00000000-0000-0000-0000-000000000003',
    '00000000-0000-0000-0000-000000000109',
    'clause-13',
    'Service Level Credits',
    'exception',
    'Accepted lower service credits (3% per breach) due to GreenLine''s market leverage. Added cure period as mitigation.',
    '00000000-0000-0000-0000-000000010008',
    'If Vendor fails to meet Service Levels, Client will receive service credits equal to 5% of monthly fees per breach, up to 25% of monthly fees.',
    'Credits reduced from 5% to 3% per breach with 10% cap.',
    NULL,
    '2026-01-13T18:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000006011',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000110',
    'clause-11',
    'Change of Control',
    'needs-escalation',
    'FinEdge wants termination rights limited to competitor acquisitions. Requires GC review given strategic partnership.',
    '00000000-0000-0000-0000-000000010003',
    'Either party may terminate this Agreement if the other party undergoes a change of control to a direct competitor, with at least sixty (60) days prior notice.',
    NULL,
    NULL,
    '2026-01-09T11:00:00Z'
  );

INSERT INTO obligations (
  id,
  contract_id,
  obligation_text,
  owner_id,
  due_date,
  status,
  risk_note,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000007002',
    '00000000-0000-0000-0000-000000000101',
    'Annual review meeting to assess service levels and discuss renewal terms',
    '00000000-0000-0000-0000-000000010002',
    '2027-01-15',
    'open',
    NULL,
    '2026-01-14T09:15:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000007003',
    '00000000-0000-0000-0000-000000000103',
    'Complete GDPR compliance audit and provide certification',
    '00000000-0000-0000-0000-000000010002',
    '2026-03-01',
    'open',
    'High priority - Required before contract effective date. CloudSecure must provide SOC 2 report.',
    '2026-01-10T09:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000007004',
    '00000000-0000-0000-0000-000000000105',
    'Provide updated certificate of insurance with new policy limits',
    '00000000-0000-0000-0000-000000010003',
    '2026-01-30',
    'at-risk',
    'SecureIT policy renewal pending. Follow up required.',
    '2026-01-05T09:45:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000007005',
    '00000000-0000-0000-0000-000000000106',
    'Complete license true-up and provide user count for annual reconciliation',
    '00000000-0000-0000-0000-000000010004',
    '2026-12-15',
    'open',
    NULL,
    '2025-12-18T11:15:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000007006',
    '00000000-0000-0000-0000-000000000101',
    'Deliver initial project plan and resource allocation within 30 days of effective date',
    '00000000-0000-0000-0000-000000010004',
    '2026-03-01',
    'open',
    'Critical milestone - Gates subsequent deliverables.',
    '2026-01-14T09:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000007007',
    '00000000-0000-0000-0000-000000000108',
    'Provide HIPAA compliance attestation and data flow diagram',
    '00000000-0000-0000-0000-000000010002',
    '2026-02-10',
    'open',
    'Required before data ingestion begins.',
    '2026-01-14T12:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000007008',
    '00000000-0000-0000-0000-000000000109',
    'Deliver monthly SLA performance report and service credit calculations',
    '00000000-0000-0000-0000-000000010008',
    '2026-03-05',
    'at-risk',
    'GreenLine reporting process not yet validated.',
    '2026-01-13T18:35:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000007009',
    '00000000-0000-0000-0000-000000000107',
    'Complete initial onboarding checklist and confidentiality training',
    '00000000-0000-0000-0000-000000010006',
    '2026-01-20',
    'open',
    NULL,
    '2026-01-02T09:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000007010',
    '00000000-0000-0000-0000-000000000110',
    'Provide SOC 2 report or equivalent audit evidence',
    '00000000-0000-0000-0000-000000010003',
    '2026-02-28',
    'open',
    'Pending vendor security team response.',
    '2026-01-09T10:45:00Z'
  );

INSERT INTO audit_events (
  id,
  organization_id,
  actor_id,
  action,
  entity_type,
  entity_id,
  metadata,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000008002',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000010003',
    'approved_exception',
    'decision',
    '00000000-0000-0000-0000-000000006005',
    '{"clauseType":"Data Processing","outcome":"exception"}',
    '2026-01-10T15:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000008003',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000010002',
    'created_version',
    'contract',
    '00000000-0000-0000-0000-000000000101',
    '{"versionNumber":3,"previousVersion":2}',
    '2026-01-14T14:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000008004',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000010004',
    'exported_document',
    'contract',
    '00000000-0000-0000-0000-000000000105',
    '{"format":"PDF","includeDecisionLog":true}',
    '2026-01-05T10:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000008005',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000010003',
    'resolved_thread',
    'thread',
    '00000000-0000-0000-0000-000000004002',
    '{"decisionTag":"accepted","contractId":"00000000-0000-0000-0000-000000000101"}',
    '2026-01-13T15:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000008006',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000010002',
    'created_version',
    'contract',
    '00000000-0000-0000-0000-000000000108',
    '{"versionNumber":1}',
    '2026-01-11T13:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000008007',
    '00000000-0000-0000-0000-000000000003',
    '00000000-0000-0000-0000-000000010008',
    'approved_exception',
    'decision',
    '00000000-0000-0000-0000-000000006010',
    '{"clauseType":"Service Level Credits","outcome":"exception"}',
    '2026-01-13T18:30:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000008008',
    '00000000-0000-0000-0000-000000000003',
    '00000000-0000-0000-0000-000000010006',
    'resolved_thread',
    'thread',
    '00000000-0000-0000-0000-000000004010',
    '{"decisionTag":"accepted","contractId":"00000000-0000-0000-0000-000000000107"}',
    '2026-01-02T09:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000008009',
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000010003',
    'created_version',
    'contract',
    '00000000-0000-0000-0000-000000000110',
    '{"versionNumber":1}',
    '2026-01-09T09:30:00Z'
  );

INSERT INTO notifications (
  id,
  user_id,
  type,
  title,
  body,
  href,
  read,
  created_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000009001',
    '00000000-0000-0000-0000-000000010003',
    'mention',
    'You were mentioned in a comment',
    'TechCorp''s indemnification is one-sided. We need mutual indemnification with IP carve-outs.',
    '/contracts/00000000-0000-0000-0000-000000000101',
    false,
    '2026-01-14T09:01:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000009002',
    '00000000-0000-0000-0000-000000010004',
    'decision',
    'Exception requires escalation',
    'Limitation of Liability needs GC approval for TechCorp MSA.',
    '/contracts/00000000-0000-0000-0000-000000000101',
    false,
    '2026-01-14T14:35:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000009003',
    '00000000-0000-0000-0000-000000010006',
    'obligation',
    'Onboarding checklist due',
    'Complete initial onboarding checklist and confidentiality training by Jan 20.',
    '/contracts/00000000-0000-0000-0000-000000000107',
    true,
    '2026-01-03T09:00:00Z'
  ),
  (
    '00000000-0000-0000-0000-000000009004',
    '00000000-0000-0000-0000-000000010008',
    'risk',
    'SLA reporting at risk',
    'GreenLine SLA reporting process not yet validated.',
    '/contracts/00000000-0000-0000-0000-000000000109',
    false,
    '2026-01-13T18:40:00Z'
  );

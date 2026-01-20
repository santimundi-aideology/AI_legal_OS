import type {
  Contract,
  ContractVersion,
  Clause,
  Suggestion,
  CommentThread,
  Decision,
  Obligation,
  AuditEvent,
  User,
  Organization,
  Team,
  ChatMessage,
} from "./types"

export const organizations: Organization[] = [
  { id: "org-1", name: "Meridian Legal Group" },
  { id: "org-2", name: "Atlas Corporate Law" },
  { id: "org-3", name: "Northstar Holdings" },
]

export const users: User[] = [
  { id: "user-1", name: "Sarah Chen", email: "sarah.chen@meridian.law", role: "admin" },
  { id: "user-2", name: "Michael Torres", email: "michael.torres@meridian.law", role: "legal" },
  { id: "user-3", name: "Emily Watson", email: "emily.watson@meridian.law", role: "legal" },
  { id: "user-4", name: "James Miller", email: "james.miller@meridian.law", role: "business-reviewer" },
  { id: "user-5", name: "Lisa Park", email: "lisa.park@meridian.law", role: "read-only" },
  { id: "user-6", name: "Priya Nair", email: "priya.nair@northstar.com", role: "legal" },
  { id: "user-7", name: "Daniel Ortiz", email: "daniel.ortiz@northstar.com", role: "business-reviewer" },
  { id: "user-8", name: "Hannah Lee", email: "hannah.lee@atlaslaw.com", role: "legal" },
  { id: "user-9", name: "Avery Collins", email: "avery.collins@northstar.com", role: "admin" },
  { id: "user-10", name: "Noah Brooks", email: "noah.brooks@meridian.law", role: "read-only" },
]

export const contracts: Contract[] = [
  {
    id: "contract-1",
    title: "Master Services Agreement - TechCorp Solutions",
    counterparty: "TechCorp Solutions Inc.",
    type: "msa",
    status: "in-review",
    owner: "user-2",
    reviewers: ["user-3", "user-4"],
    createdAt: "2026-01-10T09:00:00Z",
    updatedAt: "2026-01-14T14:30:00Z",
    currentVersionId: "version-1-3",
    summary:
      "Three-year master services agreement for enterprise software development and maintenance services with TechCorp Solutions.",
    riskRating: "medium",
    keyTerms: {
      effectiveDate: "2026-02-01",
      expirationDate: "2029-01-31",
      contractValue: "$2,400,000",
      termLength: "36 months",
      renewalTerms: "Auto-renewal for 12-month periods unless terminated with 90 days notice",
      governingLaw: "State of Delaware",
      liabilityCap: "$5,000,000 aggregate",
      terminationNotice: "90 days",
    },
    tags: [{ industry: "Technology" }, { region: "North America" }],
  },
  {
    id: "contract-2",
    title: "Non-Disclosure Agreement - Quantum Dynamics",
    counterparty: "Quantum Dynamics LLC",
    type: "nda",
    status: "waiting-approval",
    owner: "user-3",
    reviewers: ["user-2"],
    createdAt: "2026-01-08T11:00:00Z",
    updatedAt: "2026-01-13T16:45:00Z",
    currentVersionId: "version-2-2",
    summary:
      "Mutual NDA for preliminary discussions regarding potential strategic partnership in quantum computing research.",
    riskRating: "low",
    keyTerms: {
      effectiveDate: "2026-01-15",
      expirationDate: "2028-01-14",
      termLength: "24 months",
      governingLaw: "State of California",
    },
    tags: [{ industry: "Research & Development" }, { region: "West Coast" }],
  },
  {
    id: "contract-3",
    title: "Data Processing Agreement - CloudSecure",
    counterparty: "CloudSecure Technologies",
    type: "dpa",
    status: "in-review",
    owner: "user-2",
    reviewers: ["user-3", "user-4"],
    createdAt: "2026-01-05T08:30:00Z",
    updatedAt: "2026-01-14T10:15:00Z",
    currentVersionId: "version-3-4",
    summary: "GDPR-compliant data processing agreement for cloud infrastructure services handling EU customer data.",
    riskRating: "high",
    keyTerms: {
      effectiveDate: "2026-02-01",
      expirationDate: "2027-01-31",
      contractValue: "$180,000/year",
      termLength: "12 months",
      governingLaw: "Ireland",
      liabilityCap: "Unlimited for data breaches",
    },
    tags: [{ industry: "Cloud Services" }, { region: "EU" }],
  },
  {
    id: "contract-4",
    title: "Statement of Work - DataFlow Analytics",
    counterparty: "DataFlow Analytics Corp",
    type: "sow",
    status: "draft",
    owner: "user-3",
    reviewers: [],
    createdAt: "2026-01-12T14:00:00Z",
    updatedAt: "2026-01-12T14:00:00Z",
    currentVersionId: "version-4-1",
    summary: "SOW for implementing predictive analytics dashboard with machine learning capabilities.",
    riskRating: "medium",
    keyTerms: {
      effectiveDate: "2026-03-01",
      contractValue: "$450,000",
      termLength: "6 months",
      governingLaw: "State of New York",
    },
    tags: [{ industry: "Analytics" }, { region: "East Coast" }],
  },
  {
    id: "contract-5",
    title: "Vendor Agreement - SecureIT Systems",
    counterparty: "SecureIT Systems",
    type: "vendor",
    status: "approved",
    owner: "user-2",
    reviewers: ["user-3"],
    createdAt: "2025-12-15T10:00:00Z",
    updatedAt: "2026-01-05T09:30:00Z",
    currentVersionId: "version-5-5",
    summary:
      "Cybersecurity vendor agreement for managed security services including SOC monitoring and incident response.",
    riskRating: "low",
    keyTerms: {
      effectiveDate: "2026-01-15",
      expirationDate: "2027-01-14",
      contractValue: "$360,000/year",
      termLength: "12 months",
      renewalTerms: "Annual renewal with 60 days notice",
      governingLaw: "State of Texas",
      liabilityCap: "$1,000,000",
    },
    tags: [{ industry: "Cybersecurity" }, { region: "Central" }],
  },
  {
    id: "contract-6",
    title: "Software License Agreement - InnovateTech",
    counterparty: "InnovateTech Software",
    type: "license",
    status: "signed",
    owner: "user-3",
    reviewers: ["user-2", "user-4"],
    createdAt: "2025-11-20T09:00:00Z",
    updatedAt: "2025-12-18T11:00:00Z",
    currentVersionId: "version-6-3",
    summary: "Enterprise software license for document management platform with unlimited user seats.",
    riskRating: "low",
    keyTerms: {
      effectiveDate: "2026-01-01",
      expirationDate: "2028-12-31",
      contractValue: "$250,000/year",
      termLength: "36 months",
      governingLaw: "State of Washington",
    },
    tags: [{ industry: "Software" }, { region: "Pacific Northwest" }],
  },
  {
    id: "contract-7",
    title: "Employment Agreement - Jordan Rivera",
    counterparty: "Jordan Rivera",
    type: "employment",
    status: "approved",
    owner: "user-6",
    reviewers: ["user-9"],
    createdAt: "2025-12-01T12:00:00Z",
    updatedAt: "2026-01-02T09:00:00Z",
    currentVersionId: "version-7-2",
    summary: "Employment agreement for Head of Operations with equity grant and confidentiality obligations.",
    riskRating: "medium",
    keyTerms: {
      effectiveDate: "2026-01-15",
      contractValue: "$180,000/year",
      termLength: "12 months",
      governingLaw: "State of Illinois",
      terminationNotice: "30 days",
    },
    tags: [{ industry: "Operations" }, { region: "Midwest" }],
  },
  {
    id: "contract-8",
    title: "Statement of Work - Lumina Health",
    counterparty: "Lumina Health Systems",
    type: "sow",
    status: "in-review",
    owner: "user-2",
    reviewers: ["user-7", "user-3"],
    createdAt: "2026-01-11T13:00:00Z",
    updatedAt: "2026-01-14T12:10:00Z",
    currentVersionId: "version-8-1",
    summary: "SOW for patient engagement analytics implementation across three hospital sites.",
    riskRating: "medium",
    keyTerms: {
      effectiveDate: "2026-02-15",
      contractValue: "$620,000",
      termLength: "9 months",
      governingLaw: "State of Massachusetts",
    },
    tags: [{ industry: "Healthcare" }, { region: "Northeast" }],
  },
  {
    id: "contract-9",
    title: "Vendor Agreement - GreenLine Logistics",
    counterparty: "GreenLine Logistics Ltd.",
    type: "vendor",
    status: "waiting-approval",
    owner: "user-8",
    reviewers: ["user-6", "user-7"],
    createdAt: "2026-01-03T10:30:00Z",
    updatedAt: "2026-01-13T18:00:00Z",
    currentVersionId: "version-9-2",
    summary: "Vendor agreement for nationwide freight tracking and last-mile delivery services.",
    riskRating: "high",
    keyTerms: {
      effectiveDate: "2026-02-01",
      expirationDate: "2028-01-31",
      contractValue: "$1,100,000/year",
      termLength: "24 months",
      governingLaw: "State of New Jersey",
      liabilityCap: "$2,000,000",
      terminationNotice: "60 days",
    },
    tags: [{ industry: "Logistics" }, { region: "East Coast" }],
  },
  {
    id: "contract-10",
    title: "Software License Agreement - FinEdge",
    counterparty: "FinEdge Capital",
    type: "license",
    status: "draft",
    owner: "user-3",
    reviewers: ["user-2", "user-4"],
    createdAt: "2026-01-09T09:30:00Z",
    updatedAt: "2026-01-09T09:30:00Z",
    currentVersionId: "version-10-1",
    summary: "License for risk modeling software with enterprise analytics module.",
    riskRating: "medium",
    keyTerms: {
      effectiveDate: "2026-03-01",
      expirationDate: "2029-02-28",
      contractValue: "$900,000/year",
      termLength: "36 months",
      governingLaw: "State of New York",
    },
    tags: [{ industry: "Financial Services" }, { region: "North America" }],
  },
]

export const contractVersions: ContractVersion[] = [
  {
    id: "version-1-3",
    contractId: "contract-1",
    versionNumber: 3,
    content: `MASTER SERVICES AGREEMENT

This Master Services Agreement ("Agreement") is entered into as of February 1, 2026 ("Effective Date") by and between:

Meridian Legal Group ("Client")
and
TechCorp Solutions Inc. ("Provider")

1. SERVICES
Provider agrees to provide software development and maintenance services as described in individual Statements of Work ("SOW") attached hereto.

2. TERM
This Agreement shall commence on the Effective Date and continue for thirty-six (36) months unless earlier terminated in accordance with Section 8.

3. COMPENSATION
Client shall pay Provider in accordance with the fees set forth in each SOW. Payment terms are Net 30 from invoice date.

4. INTELLECTUAL PROPERTY
4.1 All work product created by Provider specifically for Client under this Agreement shall be owned by Client upon full payment.
4.2 Provider retains all rights to pre-existing intellectual property and general methodologies.

5. CONFIDENTIALITY
Each party agrees to maintain the confidentiality of the other party's Confidential Information and not to disclose such information to any third party without prior written consent.

6. INDEMNIFICATION
6.1 Provider shall indemnify Client against any claims arising from Provider's negligence or willful misconduct.
6.2 Client shall indemnify Provider against any claims arising from Client's use of deliverables in violation of this Agreement.

7. LIMITATION OF LIABILITY
7.1 NEITHER PARTY SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES.
7.2 Provider's total aggregate liability shall not exceed $5,000,000.

8. TERMINATION
Either party may terminate this Agreement with ninety (90) days written notice. Either party may terminate immediately upon material breach not cured within thirty (30) days of notice.

9. GOVERNING LAW
This Agreement shall be governed by the laws of the State of Delaware.`,
    diffFromPrevious: "Updated liability cap from $3M to $5M; Added IP ownership clarification in Section 4.1",
    createdAt: "2026-01-14T14:30:00Z",
    createdBy: "user-2",
  },
  {
    id: "version-2-2",
    contractId: "contract-2",
    versionNumber: 2,
    content: `MUTUAL NON-DISCLOSURE AGREEMENT

This Mutual Non-Disclosure Agreement ("Agreement") is entered into as of January 15, 2026 by and between:

Meridian Legal Group ("Party A")
and
Quantum Dynamics LLC ("Party B")

WHEREAS, the parties wish to explore a potential business relationship and, in connection therewith, may disclose to each other certain confidential and proprietary information.

1. DEFINITION OF CONFIDENTIAL INFORMATION
"Confidential Information" means any non-public information disclosed by either party, whether orally, in writing, or electronically, including but not limited to: trade secrets, business plans, customer lists, financial information, and technical data.

2. OBLIGATIONS
2.1 Each party agrees to hold the other's Confidential Information in strict confidence.
2.2 Each party shall use the Confidential Information solely for evaluating the potential business relationship.
2.3 Each party shall limit disclosure to employees and advisors with a need to know.

3. EXCLUSIONS
This Agreement does not apply to information that: (a) is or becomes publicly available; (b) was rightfully in the receiving party's possession; (c) is independently developed; or (d) is disclosed pursuant to legal requirement.

4. TERM
This Agreement shall remain in effect for twenty-four (24) months from the Effective Date.

5. GOVERNING LAW
This Agreement shall be governed by the laws of the State of California.`,
    createdAt: "2026-01-13T16:45:00Z",
    createdBy: "user-3",
  },
  {
    id: "version-3-4",
    contractId: "contract-3",
    versionNumber: 4,
    content: `DATA PROCESSING AGREEMENT

This Data Processing Agreement ("DPA") is entered into as of February 1, 2026 between:

Meridian Legal Group ("Controller")
and
CloudSecure Technologies ("Processor")

1. SCOPE
Processor shall process Personal Data only on documented instructions from Controller.

2. SECURITY
Processor shall implement appropriate technical and organizational measures to ensure a level of security appropriate to the risk.

3. SUB-PROCESSORS
Processor may engage sub-processors with prior notice to Controller and shall remain fully liable for their performance.

4. DATA BREACH
Processor shall notify Controller of any personal data breach without undue delay.

5. AUDIT RIGHTS
Controller may audit Processor's compliance upon reasonable notice.

6. TERM
This DPA shall remain in effect for the duration of the Services Agreement and for any required retention period.`,
    diffFromPrevious: "Added sub-processor notice requirements and clarified audit scope.",
    createdAt: "2026-01-14T10:15:00Z",
    createdBy: "user-2",
  },
  {
    id: "version-4-1",
    contractId: "contract-4",
    versionNumber: 1,
    content: `STATEMENT OF WORK

Project: Predictive Analytics Dashboard
Client: Meridian Legal Group
Provider: DataFlow Analytics Corp

1. SCOPE OF SERVICES
Provider will design and deploy a predictive analytics dashboard with monthly KPI reporting.

2. DELIVERABLES
Deliverables include data ingestion pipelines, dashboard UI, and documentation.

3. TIMELINE
Project duration is six (6) months from Effective Date.

4. FEES
Total fees are $450,000 billed in monthly milestones.

5. ACCEPTANCE
Client shall have ten (10) business days to accept or reject deliverables.`,
    createdAt: "2026-01-12T14:00:00Z",
    createdBy: "user-3",
  },
  {
    id: "version-5-5",
    contractId: "contract-5",
    versionNumber: 5,
    content: `VENDOR AGREEMENT

This Vendor Agreement ("Agreement") is between Meridian Legal Group and SecureIT Systems.

1. SERVICES
SecureIT will provide managed security monitoring and incident response services.

2. SERVICE LEVELS
Critical incidents will be acknowledged within 30 minutes and resolved within 4 hours.

3. INSURANCE
Vendor shall maintain cyber liability coverage of not less than $5,000,000.

4. LIMITATION OF LIABILITY
Vendor liability is capped at $1,000,000 aggregate.

5. TERM
Initial term of twelve (12) months with automatic annual renewals.`,
    diffFromPrevious: "Updated SLA response times and increased cyber coverage requirements.",
    createdAt: "2026-01-05T09:30:00Z",
    createdBy: "user-2",
  },
  {
    id: "version-6-3",
    contractId: "contract-6",
    versionNumber: 3,
    content: `SOFTWARE LICENSE AGREEMENT

This Agreement is between Meridian Legal Group and InnovateTech Software.

1. LICENSE GRANT
Vendor grants a non-exclusive, enterprise-wide license to use the platform.

2. SUPPORT
Standard support includes 24/7 critical incident coverage and quarterly upgrades.

3. FEES
Annual license fee is $250,000 due net 30.

4. DATA SECURITY
Vendor will maintain SOC 2 Type II certification during the term.

5. TERM
Initial term of three (3) years.`,
    createdAt: "2025-12-18T11:00:00Z",
    createdBy: "user-3",
  },
  {
    id: "version-7-2",
    contractId: "contract-7",
    versionNumber: 2,
    content: `EMPLOYMENT AGREEMENT

This Employment Agreement is between Northstar Holdings ("Company") and Jordan Rivera ("Employee").

1. POSITION
Employee will serve as Head of Operations and report to the COO.

2. COMPENSATION
Base salary of $180,000 and eligibility for annual bonus.

3. CONFIDENTIALITY
Employee shall keep Company Confidential Information in strict confidence.

4. NON-SOLICITATION
Employee will not solicit Company employees for twelve (12) months post-termination.

5. TERMINATION
Either party may terminate with thirty (30) days notice.`,
    diffFromPrevious: "Added non-solicitation period and clarified bonus eligibility.",
    createdAt: "2026-01-02T09:00:00Z",
    createdBy: "user-6",
  },
  {
    id: "version-8-1",
    contractId: "contract-8",
    versionNumber: 1,
    content: `STATEMENT OF WORK

Project: Patient Engagement Analytics
Client: Lumina Health Systems
Provider: Meridian Legal Group

1. SCOPE
Deploy analytics platform across three hospital locations with training support.

2. DELIVERABLES
Dashboards, data governance documentation, and staff training sessions.

3. FEES
Total fixed fee of $620,000 payable in four milestones.

4. TIMELINE
Project duration of nine (9) months from Effective Date.

5. DATA PRIVACY
Provider will comply with HIPAA data handling requirements.`,
    createdAt: "2026-01-11T13:00:00Z",
    createdBy: "user-2",
  },
  {
    id: "version-9-2",
    contractId: "contract-9",
    versionNumber: 2,
    content: `VENDOR AGREEMENT

This Agreement is between Northstar Holdings and GreenLine Logistics Ltd.

1. SERVICES
GreenLine will provide nationwide freight tracking and delivery services.

2. SERVICE LEVELS
On-time delivery targets set at 96% monthly.

3. TERMINATION
Either party may terminate with sixty (60) days notice.

4. LIABILITY
Vendor liability is capped at $2,000,000 with carve-outs for gross negligence.

5. DATA SECURITY
Vendor shall encrypt shipment data at rest and in transit.`,
    diffFromPrevious: "Revised SLA target and added data security requirements.",
    createdAt: "2026-01-13T18:00:00Z",
    createdBy: "user-8",
  },
  {
    id: "version-10-1",
    contractId: "contract-10",
    versionNumber: 1,
    content: `SOFTWARE LICENSE AGREEMENT

This Agreement is between Meridian Legal Group and FinEdge Capital.

1. LICENSE GRANT
License to use risk modeling software with enterprise analytics module.

2. FEES
Annual license fee of $900,000 payable net 30.

3. SUPPORT
Standard support includes 24/7 critical coverage and quarterly upgrades.

4. DATA SECURITY
Vendor will maintain ISO 27001 certification.

5. TERM
Initial term of three (3) years.`,
    createdAt: "2026-01-09T09:30:00Z",
    createdBy: "user-3",
  },
]

export const clauses: Clause[] = [
  {
    id: "clause-1",
    clauseType: "Limitation of Liability",
    jurisdiction: "Delaware",
    stance: "standard",
    text: "NEITHER PARTY SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES ARISING OUT OF THIS AGREEMENT. THE TOTAL AGGREGATE LIABILITY OF EITHER PARTY SHALL NOT EXCEED THE TOTAL FEES PAID OR PAYABLE UNDER THIS AGREEMENT DURING THE TWELVE (12) MONTH PERIOD PRECEDING THE CLAIM.",
    metadata: {
      category: "Risk Allocation",
      lastAcceptedDate: "2026-01-10",
      commonOutcomes: [
        "Accepted as-is",
        "Modified to include carve-outs for IP and confidentiality",
        "Cap increased to 24 months of fees",
      ],
    },
    usageCount: 47,
    linkedDecisions: ["decision-1", "decision-4"],
  },
  {
    id: "clause-2",
    clauseType: "Indemnification",
    jurisdiction: "Delaware",
    stance: "strict",
    text: "Provider shall defend, indemnify, and hold harmless Client and its officers, directors, employees, and agents from and against any and all claims, damages, losses, costs, and expenses (including reasonable attorneys' fees) arising from: (a) Provider's breach of this Agreement; (b) Provider's negligence or willful misconduct; (c) any claim that the deliverables infringe third-party intellectual property rights.",
    metadata: {
      category: "Risk Allocation",
      lastAcceptedDate: "2026-01-08",
      commonOutcomes: [
        "Mutual indemnification added",
        "Cap on indemnification obligations",
        "Knowledge qualifier added",
      ],
    },
    usageCount: 38,
    linkedDecisions: ["decision-2"],
  },
  {
    id: "clause-3",
    clauseType: "Confidentiality",
    jurisdiction: "California",
    stance: "standard",
    text: "Each party agrees to maintain the confidentiality of the other party's Confidential Information and to use such information solely for the purposes contemplated by this Agreement. Confidential Information shall not be disclosed to any third party without the prior written consent of the disclosing party, except to employees, contractors, and advisors with a need to know who are bound by confidentiality obligations at least as protective as those contained herein.",
    metadata: {
      category: "Data Protection",
      lastAcceptedDate: "2026-01-12",
      commonOutcomes: ["Accepted as-is", "Duration extended to 5 years", "Residuals clause added"],
    },
    usageCount: 62,
    linkedDecisions: ["decision-3"],
  },
  {
    id: "clause-4",
    clauseType: "Data Processing",
    jurisdiction: "EU/Ireland",
    stance: "strict",
    text: "Processor shall process Personal Data only on documented instructions from Controller, including with regard to transfers of Personal Data to a third country or an international organization. Processor shall ensure that persons authorized to process Personal Data have committed themselves to confidentiality. Processor shall implement appropriate technical and organizational measures to ensure a level of security appropriate to the risk.",
    metadata: {
      category: "Data Protection",
      lastAcceptedDate: "2026-01-05",
      commonOutcomes: [
        "GDPR Standard Contractual Clauses incorporated",
        "Sub-processor list required",
        "Audit rights expanded",
      ],
    },
    usageCount: 24,
    linkedDecisions: ["decision-5"],
  },
  {
    id: "clause-5",
    clauseType: "Termination for Convenience",
    jurisdiction: "Delaware",
    stance: "flexible",
    text: "Either party may terminate this Agreement for convenience upon sixty (60) days prior written notice to the other party. Upon termination for convenience by Client, Client shall pay Provider for all services rendered through the termination date plus any non-cancellable commitments made by Provider in reliance on this Agreement.",
    metadata: {
      category: "Term & Termination",
      lastAcceptedDate: "2025-12-20",
      commonOutcomes: [
        "Notice period extended to 90 days",
        "Wind-down services provision added",
        "Termination fee negotiated",
      ],
    },
    usageCount: 31,
    linkedDecisions: [],
  },
  {
    id: "clause-6",
    clauseType: "Intellectual Property Ownership",
    jurisdiction: "Delaware",
    stance: "standard",
    text: 'All work product, deliverables, and materials created by Provider specifically for Client under this Agreement ("Work Product") shall be owned by Client upon full payment. Provider hereby assigns to Client all right, title, and interest in and to the Work Product, including all intellectual property rights therein. Provider retains all rights to its pre-existing intellectual property, tools, methodologies, and know-how ("Provider IP"), and grants Client a non-exclusive license to use Provider IP solely as embedded in the Work Product.',
    metadata: {
      category: "Intellectual Property",
      lastAcceptedDate: "2026-01-14",
      commonOutcomes: [
        "Joint ownership for certain deliverables",
        "License-back to Provider for portfolio use",
        "Escrow arrangement for source code",
      ],
    },
    usageCount: 44,
    linkedDecisions: ["decision-6"],
  },
  {
    id: "clause-7",
    clauseType: "Force Majeure",
    jurisdiction: "New York",
    stance: "standard",
    text: "Neither party shall be liable for any failure or delay in performing its obligations under this Agreement to the extent such failure or delay results from circumstances beyond the reasonable control of that party, including but not limited to: acts of God, natural disasters, war, terrorism, riots, embargoes, acts of civil or military authorities, fire, floods, accidents, strikes, or shortages of transportation, facilities, fuel, energy, labor, or materials.",
    metadata: {
      category: "General Provisions",
      lastAcceptedDate: "2025-11-30",
      commonOutcomes: [
        "Pandemic specifically included",
        "Mitigation obligations added",
        "Termination right after 90 days",
      ],
    },
    usageCount: 28,
    linkedDecisions: [],
  },
  {
    id: "clause-8",
    clauseType: "Non-Solicitation",
    jurisdiction: "Texas",
    stance: "flexible",
    text: "During the term of this Agreement and for a period of twelve (12) months thereafter, neither party shall directly solicit for employment any employee of the other party who was materially involved in the performance of this Agreement, without the prior written consent of the other party. This restriction shall not apply to general advertisements or recruitment efforts not specifically directed at such employees.",
    metadata: {
      category: "Employment",
      lastAcceptedDate: "2025-12-15",
      commonOutcomes: ["Duration reduced to 6 months", "Recruitment fee alternative", "Mutual obligation confirmed"],
    },
    usageCount: 19,
    linkedDecisions: [],
  },
  {
    id: "clause-9",
    clauseType: "Audit Rights",
    jurisdiction: "EU/Ireland",
    stance: "strict",
    text: "Controller shall have the right to conduct audits, including inspections, to verify Processor's compliance with this Agreement and applicable data protection laws. Processor shall make available to Controller all information necessary to demonstrate compliance and allow for and contribute to audits conducted by Controller or an auditor mandated by Controller. Audits shall be conducted with reasonable notice and during normal business hours.",
    metadata: {
      category: "Data Protection",
      lastAcceptedDate: "2026-01-03",
      commonOutcomes: ["Third-party audit reports accepted", "Frequency limited to annual", "Cost-sharing for audits"],
    },
    usageCount: 16,
    linkedDecisions: ["decision-7"],
  },
  {
    id: "clause-10",
    clauseType: "Insurance Requirements",
    jurisdiction: "Delaware",
    stance: "standard",
    text: "Provider shall maintain the following insurance coverage throughout the term of this Agreement: (a) Commercial General Liability insurance with limits of not less than $1,000,000 per occurrence; (b) Professional Liability/Errors & Omissions insurance with limits of not less than $2,000,000 per claim; (c) Cyber Liability insurance with limits of not less than $5,000,000 per occurrence. Provider shall provide certificates of insurance upon request.",
    metadata: {
      category: "Risk Allocation",
      lastAcceptedDate: "2025-12-10",
      commonOutcomes: [
        "Coverage amounts increased",
        "Additional insured endorsement required",
        "Waiver of subrogation added",
      ],
    },
    usageCount: 22,
    linkedDecisions: [],
  },
  {
    id: "clause-11",
    clauseType: "Change of Control",
    jurisdiction: "New York",
    stance: "standard",
    text: "Either party may terminate this Agreement upon written notice if the other party undergoes a change of control to a direct competitor. The non-terminating party shall provide at least sixty (60) days prior notice of such change of control.",
    metadata: {
      category: "Corporate Governance",
      lastAcceptedDate: "2026-01-07",
      commonOutcomes: ["Notice period shortened to 30 days", "Termination right limited to direct competitors"],
    },
    usageCount: 14,
    linkedDecisions: [],
  },
  {
    id: "clause-12",
    clauseType: "Assignment",
    jurisdiction: "California",
    stance: "flexible",
    text: "Neither party may assign this Agreement without the prior written consent of the other party, except to an affiliate or in connection with a merger or sale of substantially all assets, provided the assignee agrees to be bound by this Agreement.",
    metadata: {
      category: "General Provisions",
      lastAcceptedDate: "2026-01-04",
      commonOutcomes: ["Consent not unreasonably withheld added", "Affiliate assignment clarified"],
    },
    usageCount: 27,
    linkedDecisions: [],
  },
  {
    id: "clause-13",
    clauseType: "Service Level Credits",
    jurisdiction: "Texas",
    stance: "strict",
    text: "If Vendor fails to meet the Service Levels in any calendar month, Client will receive service credits equal to 5% of monthly fees for each SLA breach, up to 25% of monthly fees. Credits are the sole and exclusive remedy for SLA failures.",
    metadata: {
      category: "Service Levels",
      lastAcceptedDate: "2026-01-09",
      commonOutcomes: ["Credits increased to 10% per breach", "Credits apply to chronic failures"],
    },
    usageCount: 18,
    linkedDecisions: [],
  },
  {
    id: "clause-14",
    clauseType: "Data Retention and Deletion",
    jurisdiction: "EU/Ireland",
    stance: "strict",
    text: "Upon termination or expiration of the Agreement, Processor shall, at Controller's option, delete or return all Personal Data and certify deletion in writing within thirty (30) days, unless retention is required by law.",
    metadata: {
      category: "Data Protection",
      lastAcceptedDate: "2026-01-02",
      commonOutcomes: ["Deletion window extended to 60 days", "Return option limited to export format"],
    },
    usageCount: 12,
    linkedDecisions: [],
  },
]

export const suggestions: Suggestion[] = [
  {
    id: "sug-1",
    contractId: "contract-1",
    versionId: "version-1-3",
    location: { sectionAnchor: "section-7", lineNumber: 42 },
    beforeText: "Provider's total aggregate liability shall not exceed $5,000,000.",
    afterText:
      "Provider's total aggregate liability shall not exceed the greater of $5,000,000 or the total fees paid under this Agreement during the preceding twelve (12) month period.",
    rationale:
      "Adding a floor tied to fees paid provides additional protection as the contract value grows over time. This is consistent with your playbook for MSAs over $1M.",
    riskLevel: "medium",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T15:00:00Z",
  },
  {
    id: "sug-2",
    contractId: "contract-1",
    versionId: "version-1-3",
    location: { sectionAnchor: "section-6", lineNumber: 36 },
    beforeText:
      "Provider shall indemnify Client against any claims arising from Provider's negligence or willful misconduct.",
    afterText:
      "Provider shall defend, indemnify, and hold harmless Client against any third-party claims arising from: (a) Provider's negligence or willful misconduct; (b) Provider's breach of this Agreement; (c) any claim that the deliverables infringe third-party intellectual property rights.",
    rationale:
      "Expanding indemnification to include defense obligations and IP infringement protection aligns with your standard MSA playbook. The current language is too narrow for a $2.4M engagement.",
    riskLevel: "high",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T15:00:00Z",
  },
  {
    id: "sug-3",
    contractId: "contract-1",
    versionId: "version-1-3",
    location: { sectionAnchor: "section-4", lineNumber: 22 },
    beforeText:
      "All work product created by Provider specifically for Client under this Agreement shall be owned by Client upon full payment.",
    afterText:
      'All work product created by Provider specifically for Client under this Agreement ("Work Product") shall be owned by Client. Provider hereby assigns to Client all right, title, and interest in and to the Work Product, including all intellectual property rights therein. Provider shall execute any documents reasonably requested by Client to perfect such ownership.',
    rationale:
      "Strengthening IP assignment language removes ambiguity about when ownership transfers and adds perfection obligations. This protects against disputes if payment timing is contested.",
    riskLevel: "medium",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T15:00:00Z",
  },
  {
    id: "suggestion-4",
    contractId: "contract-1",
    versionId: "version-1-3",
    location: { sectionAnchor: "section-5", lineNumber: 28 },
    beforeText:
      "Each party agrees to maintain the confidentiality of the other party's Confidential Information and not to disclose such information to any third party without prior written consent.",
    afterText:
      "Each party agrees to: (a) maintain the confidentiality of the other party's Confidential Information using at least the same degree of care used to protect its own confidential information, but no less than reasonable care; (b) use Confidential Information solely for purposes of this Agreement; (c) limit disclosure to employees and contractors with a need to know who are bound by confidentiality obligations. Confidentiality obligations shall survive termination for five (5) years.",
    rationale:
      "Adding standard of care, use restrictions, and survival period strengthens confidentiality protection. The current language lacks specificity that courts look for when enforcing these provisions.",
    riskLevel: "low",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T15:00:00Z",
  },
  {
    id: "suggestion-6",
    contractId: "contract-1",
    versionId: "version-1-3",
    location: { sectionAnchor: "section-8", lineNumber: 45 },
    beforeText: "Either party may terminate this Agreement with ninety (90) days written notice.",
    afterText:
      "Either party may terminate this Agreement for convenience upon ninety (90) days prior written notice. Upon termination by Client, Client shall pay Provider for: (a) all services rendered through the termination date; (b) non-cancellable commitments made by Provider; and (c) a wind-down fee equal to one month of average monthly fees.",
    rationale:
      "Adding payment obligations upon termination protects against sudden termination losses and is standard for MSAs of this value.",
    riskLevel: "medium",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T15:05:00Z",
  },
  {
    id: "suggestion-7",
    contractId: "contract-1",
    versionId: "version-1-3",
    location: { sectionAnchor: "section-3", lineNumber: 18 },
    beforeText: "Payment terms are Net 30 from invoice date.",
    afterText:
      "Payment terms are Net 30 from invoice date. Late payments shall accrue interest at the lesser of 1.5% per month or the maximum rate permitted by law. Client shall reimburse Provider for reasonable collection costs, including attorneys' fees.",
    rationale: "Adding late payment penalties incentivizes timely payment and covers collection costs if needed.",
    riskLevel: "low",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T15:06:00Z",
  },
  {
    id: "suggestion-8",
    contractId: "contract-1",
    versionId: "version-1-3",
    location: { sectionAnchor: "section-2", lineNumber: 14 },
    beforeText:
      "This Agreement shall commence on the Effective Date and continue for thirty-six (36) months unless earlier terminated in accordance with Section 8.",
    afterText:
      'This Agreement shall commence on the Effective Date and continue for an initial term of thirty-six (36) months (the "Initial Term"). Thereafter, this Agreement shall automatically renew for successive twelve (12) month periods (each a "Renewal Term") unless either party provides written notice of non-renewal at least ninety (90) days prior to the end of the then-current term.',
    rationale: "Clarifying auto-renewal terms prevents ambiguity at contract end and ensures continuity of services.",
    riskLevel: "low",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T15:07:00Z",
  },
  {
    id: "suggestion-9",
    contractId: "contract-1",
    versionId: "version-1-3",
    location: { sectionAnchor: "section-9", lineNumber: 48 },
    beforeText: "This Agreement shall be governed by the laws of the State of Delaware.",
    afterText:
      "This Agreement shall be governed by the laws of the State of Delaware, without regard to its conflict of laws principles. Any dispute arising under this Agreement shall be resolved exclusively in the state or federal courts located in Wilmington, Delaware, and each party consents to personal jurisdiction in such courts.",
    rationale: "Adding venue selection and personal jurisdiction consent prevents forum shopping disputes.",
    riskLevel: "low",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T15:08:00Z",
  },
  {
    id: "suggestion-10",
    contractId: "contract-1",
    versionId: "version-1-3",
    location: { sectionAnchor: "section-1", lineNumber: 10 },
    beforeText:
      'Provider agrees to provide software development and maintenance services as described in individual Statements of Work ("SOW") attached hereto.',
    afterText:
      'Provider agrees to provide software development and maintenance services as described in individual Statements of Work ("SOW") attached hereto and incorporated by reference. Each SOW shall specify: (a) scope of services; (b) deliverables and acceptance criteria; (c) timeline and milestones; (d) fees and payment schedule; and (e) Provider personnel assigned. In the event of conflict between this Agreement and any SOW, this Agreement shall control.',
    rationale:
      "Specifying required SOW contents and establishing document hierarchy prevents scope disputes and ensures completeness.",
    riskLevel: "medium",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T15:09:00Z",
  },
  {
    id: "suggestion-11",
    contractId: "contract-1",
    versionId: "version-1-3",
    location: { sectionAnchor: "section-6", lineNumber: 38 },
    beforeText:
      "Client shall indemnify Provider against any claims arising from Client's use of deliverables in violation of this Agreement.",
    afterText:
      "Client shall defend, indemnify, and hold harmless Provider against any third-party claims arising from: (a) Client's use of deliverables in violation of this Agreement; (b) Client's breach of any representation or warranty herein; (c) Client materials provided to Provider that infringe third-party rights.",
    rationale: "Mutual indemnification structure ensures balanced risk allocation between parties.",
    riskLevel: "medium",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T15:10:00Z",
  },
  {
    id: "suggestion-12",
    contractId: "contract-1",
    versionId: "version-1-3",
    location: { sectionAnchor: "section-7", lineNumber: 40 },
    beforeText: "NEITHER PARTY SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES.",
    afterText:
      "NEITHER PARTY SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, PUNITIVE, OR EXEMPLARY DAMAGES, INCLUDING LOSS OF PROFITS, REVENUE, DATA, OR BUSINESS OPPORTUNITY, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. This limitation shall not apply to: (a) breaches of confidentiality; (b) indemnification obligations; (c) willful misconduct or gross negligence.",
    rationale:
      "Adding carve-outs for critical obligations ensures consequential damages exclusion doesn't undermine key protections.",
    riskLevel: "high",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T15:11:00Z",
  },
  {
    id: "suggestion-13",
    contractId: "contract-1",
    versionId: "version-1-3",
    location: { sectionAnchor: "section-4", lineNumber: 25 },
    beforeText: "Provider retains all rights to pre-existing intellectual property and general methodologies.",
    afterText:
      'Provider retains all rights to its pre-existing intellectual property, tools, frameworks, and general methodologies ("Provider IP"). Provider grants Client a non-exclusive, perpetual, royalty-free license to use Provider IP solely as embedded in or necessary to use the Work Product delivered hereunder.',
    rationale:
      "Explicit license grant for Provider IP ensures Client can use deliverables without ongoing restrictions.",
    riskLevel: "medium",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T15:12:00Z",
  },
  {
    id: "suggestion-5",
    contractId: "contract-3",
    versionId: "version-3-4",
    location: { sectionAnchor: "data-breach", lineNumber: 15 },
    beforeText: "Processor shall notify Controller of any personal data breach without undue delay.",
    afterText:
      "Processor shall notify Controller of any personal data breach without undue delay and in any event within forty-eight (48) hours of becoming aware of such breach. Notification shall include: (a) description of the nature of the breach; (b) categories and approximate number of data subjects affected; (c) likely consequences; (d) measures taken or proposed to address the breach.",
    rationale:
      'GDPR requires notification "without undue delay" but specifying 48 hours provides operational clarity and is consistent with your DPA playbook. The detailed notification requirements help ensure compliance with Article 33.',
    riskLevel: "high",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T10:30:00Z",
  },
  {
    id: "suggestion-14",
    contractId: "contract-5",
    versionId: "version-5-5",
    location: { sectionAnchor: "section-3", lineNumber: 14 },
    beforeText: "Vendor shall maintain cyber liability coverage of not less than $5,000,000.",
    afterText:
      "Vendor shall maintain cyber liability coverage of not less than $5,000,000 and provide certificates of insurance annually. Coverage shall include incident response and data restoration costs.",
    rationale:
      "Adding certificate delivery and explicit coverage scope ensures the insurance requirement is enforceable and aligned with the incident response obligations.",
    riskLevel: "medium",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T12:20:00Z",
  },
  {
    id: "suggestion-15",
    contractId: "contract-7",
    versionId: "version-7-2",
    location: { sectionAnchor: "section-3", lineNumber: 12 },
    beforeText: "Employee shall keep Company Confidential Information in strict confidence.",
    afterText:
      "Employee shall keep Company Confidential Information in strict confidence and return all Company materials within five (5) days of termination. Confidentiality obligations shall survive for five (5) years.",
    rationale: "Adding return obligations and survival period improves enforceability and data hygiene.",
    riskLevel: "low",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-02T10:00:00Z",
  },
  {
    id: "suggestion-16",
    contractId: "contract-8",
    versionId: "version-8-1",
    location: { sectionAnchor: "section-2", lineNumber: 8 },
    beforeText: "Dashboards, data governance documentation, and staff training sessions.",
    afterText:
      "Dashboards, data governance documentation, staff training sessions, and an acceptance checklist with objective criteria for each deliverable.",
    rationale: "Objective acceptance criteria reduces disputes and accelerates milestone approval.",
    riskLevel: "medium",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-14T12:30:00Z",
  },
  {
    id: "suggestion-17",
    contractId: "contract-9",
    versionId: "version-9-2",
    location: { sectionAnchor: "section-2", lineNumber: 8 },
    beforeText: "On-time delivery targets set at 96% monthly.",
    afterText:
      "On-time delivery targets set at 97.5% monthly with service credits triggered for performance below target.",
    rationale: "Raising the SLA target and adding credits aligns the contract with current logistics benchmarks.",
    riskLevel: "high",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-13T18:20:00Z",
  },
  {
    id: "suggestion-18",
    contractId: "contract-10",
    versionId: "version-10-1",
    location: { sectionAnchor: "section-4", lineNumber: 14 },
    beforeText: "Vendor will maintain ISO 27001 certification.",
    afterText:
      "Vendor will maintain ISO 27001 certification and provide annual SOC 2 Type II reports upon request.",
    rationale: "Adding SOC 2 reporting provides ongoing assurance beyond certification status.",
    riskLevel: "medium",
    status: "pending",
    createdBy: "AI",
    createdAt: "2026-01-09T10:30:00Z",
  },
]

export const commentThreads: CommentThread[] = [
  {
    id: "thread-1",
    contractId: "contract-1",
    clauseId: "section-7",
    sectionAnchor: "limitation-of-liability",
    messages: [
      {
        id: "msg-1",
        author: "user-2",
        text: "The $5M cap seems high for a 3-year MSA. Our standard is typically 12 months of fees. @emily.watson thoughts?",
        timestamp: "2026-01-14T10:00:00Z",
      },
      {
        id: "msg-2",
        author: "user-3",
        text: "Agreed, but TechCorp pushed back hard on this in the last round. They initially wanted unlimited liability for us. The $5M was their compromise.",
        timestamp: "2026-01-14T10:15:00Z",
      },
      {
        id: "msg-3",
        author: "user-4",
        text: "From a business perspective, we really need this deal. Can we accept with a carve-out for IP infringement and data breaches?",
        timestamp: "2026-01-14T11:30:00Z",
      },
    ],
    status: "open",
    assignedTo: "user-2",
  },
  {
    id: "thread-2",
    contractId: "contract-1",
    clauseId: "section-4",
    sectionAnchor: "intellectual-property",
    messages: [
      {
        id: "msg-4",
        author: "user-3",
        text: 'We should clarify the IP ownership language. "Upon full payment" could create issues if there\'s a payment dispute.',
        timestamp: "2026-01-13T14:00:00Z",
      },
      {
        id: "msg-5",
        author: "user-2",
        text: "Good catch. Let's use our standard assignment language with immediate ownership and a security interest for Provider until payment.",
        timestamp: "2026-01-13T14:30:00Z",
      },
    ],
    status: "resolved",
    assignedTo: "user-3",
    decisionTag: "accepted",
    decisionRationale:
      "Updated IP section to use standard assignment language. Provider agreed to immediate ownership with payment terms remaining Net 30.",
  },
  {
    id: "thread-4",
    contractId: "contract-1",
    clauseId: "section-6",
    sectionAnchor: "indemnification",
    messages: [
      {
        id: "msg-8",
        author: "user-2",
        text: "TechCorp's indemnification is one-sided. We need mutual indemnification with IP carve-outs.",
        timestamp: "2026-01-14T09:00:00Z",
      },
      {
        id: "msg-9",
        author: "user-3",
        text: "@james.miller can you confirm business is okay with us pushing back on this?",
        timestamp: "2026-01-14T09:15:00Z",
      },
      {
        id: "msg-10",
        author: "user-4",
        text: "Yes, mutual indemnification is a must-have. Don't compromise on this one.",
        timestamp: "2026-01-14T09:45:00Z",
      },
    ],
    status: "open",
    assignedTo: "user-3",
  },
  {
    id: "thread-5",
    contractId: "contract-1",
    clauseId: "section-8",
    sectionAnchor: "termination",
    messages: [
      {
        id: "msg-11",
        author: "user-4",
        text: "90 days notice for termination seems long. Can we negotiate down to 60?",
        timestamp: "2026-01-13T11:00:00Z",
      },
      {
        id: "msg-12",
        author: "user-2",
        text: "TechCorp needs the longer notice to reallocate resources. 90 days is reasonable for an MSA this size.",
        timestamp: "2026-01-13T11:30:00Z",
      },
    ],
    status: "resolved",
    assignedTo: "user-4",
    decisionTag: "accepted",
    decisionRationale: "Accepted 90-day termination notice as reasonable for engagement size.",
  },
  {
    id: "thread-6",
    contractId: "contract-1",
    clauseId: "section-3",
    sectionAnchor: "compensation",
    messages: [
      {
        id: "msg-13",
        author: "user-4",
        text: "Net 30 works, but we should add late payment interest to incentivize timely payments.",
        timestamp: "2026-01-12T16:00:00Z",
      },
      {
        id: "msg-14",
        author: "user-3",
        text: "Standard is 1.5% per month. I'll add it to the redlines.",
        timestamp: "2026-01-12T16:30:00Z",
      },
      {
        id: "msg-15",
        author: "user-2",
        text: 'Make sure it says "lesser of 1.5% or max legal rate" to avoid usury issues.',
        timestamp: "2026-01-12T17:00:00Z",
      },
    ],
    status: "open",
    assignedTo: "user-3",
  },
  {
    id: "thread-7",
    contractId: "contract-1",
    clauseId: "section-5",
    sectionAnchor: "confidentiality",
    messages: [
      {
        id: "msg-16",
        author: "user-3",
        text: "Missing survival period for confidentiality. Should be 5 years post-termination minimum.",
        timestamp: "2026-01-14T08:00:00Z",
      },
      {
        id: "msg-17",
        author: "user-2",
        text: 'Agreed. Also add the standard of care language - "reasonable care" at minimum.',
        timestamp: "2026-01-14T08:30:00Z",
      },
    ],
    status: "open",
    assignedTo: "user-3",
  },
  {
    id: "thread-3",
    contractId: "contract-3",
    clauseId: "data-breach",
    messages: [
      {
        id: "msg-6",
        author: "user-2",
        text: "CloudSecure wants 72-hour breach notification. GDPR best practice is 48 hours. We should push back.",
        timestamp: "2026-01-14T09:00:00Z",
      },
      {
        id: "msg-7",
        author: "user-3",
        text: "Agreed. Also need to ensure the notification includes all Article 33 requirements.",
        timestamp: "2026-01-14T09:30:00Z",
      },
    ],
    status: "open",
    assignedTo: "user-2",
  },
  {
    id: "thread-8",
    contractId: "contract-8",
    clauseId: "section-5",
    sectionAnchor: "data-privacy",
    messages: [
      {
        id: "msg-18",
        author: "user-2",
        text: "We need to confirm HIPAA compliance language is strong enough for Lumina.",
        timestamp: "2026-01-14T11:00:00Z",
      },
      {
        id: "msg-19",
        author: "user-7",
        text: "Business is aligned as long as we can meet the data residency requirement.",
        timestamp: "2026-01-14T11:20:00Z",
      },
    ],
    status: "open",
    assignedTo: "user-2",
  },
  {
    id: "thread-9",
    contractId: "contract-9",
    clauseId: "section-2",
    sectionAnchor: "service-levels",
    messages: [
      {
        id: "msg-20",
        author: "user-8",
        text: "GreenLine wants to hold at 96% on-time delivery. We should push for 97.5%.",
        timestamp: "2026-01-13T16:30:00Z",
      },
      {
        id: "msg-21",
        author: "user-6",
        text: "Agree. Add service credits if they miss two months in a row.",
        timestamp: "2026-01-13T17:10:00Z",
      },
    ],
    status: "open",
    assignedTo: "user-8",
  },
  {
    id: "thread-10",
    contractId: "contract-7",
    clauseId: "section-4",
    sectionAnchor: "non-solicitation",
    messages: [
      {
        id: "msg-22",
        author: "user-6",
        text: "We should keep the non-solicit at 12 months, not 6.",
        timestamp: "2026-01-02T08:30:00Z",
      },
      {
        id: "msg-23",
        author: "user-9",
        text: "Approved. 12 months aligns with leadership roles.",
        timestamp: "2026-01-02T08:45:00Z",
      },
    ],
    status: "resolved",
    assignedTo: "user-6",
    decisionTag: "accepted",
    decisionRationale: "Maintained 12-month non-solicit due to executive position.",
  },
  {
    id: "thread-11",
    contractId: "contract-10",
    clauseId: "section-4",
    sectionAnchor: "data-security",
    messages: [
      {
        id: "msg-24",
        author: "user-3",
        text: "FinEdge is willing to provide ISO certification but not SOC 2 reports.",
        timestamp: "2026-01-09T10:00:00Z",
      },
      {
        id: "msg-25",
        author: "user-2",
        text: "We should insist on SOC 2 or equivalent third-party audit evidence.",
        timestamp: "2026-01-09T10:15:00Z",
      },
    ],
    status: "open",
    assignedTo: "user-3",
  },
]

export const decisions: Decision[] = [
  {
    id: "decision-1",
    contractId: "contract-5",
    clauseId: "clause-1",
    clauseName: "Limitation of Liability",
    outcome: "exception",
    rationale:
      "Accepted $1M aggregate cap (below our standard of 12 months fees = $360K) because SecureIT provides critical security infrastructure and the risk of finding an alternative vendor mid-year outweighs the liability exposure. Mitigated by requiring $5M cyber insurance.",
    approver: "user-2",
    createdAt: "2026-01-05T09:30:00Z",
    precedentLinks: [],
    clauseTextAtDecision: "Provider's total aggregate liability shall not exceed $1,000,000.",
    changesFromStandard: "Standard clause caps at 12 months of fees. Exception granted for fixed $1M cap.",
    aiRecommendedStance:
      "For future security vendor agreements, consider requiring minimum liability cap of $2M or 24 months of fees, whichever is greater.",
  },
  {
    id: "decision-2",
    contractId: "contract-6",
    clauseId: "clause-2",
    clauseName: "Indemnification",
    outcome: "accepted",
    rationale:
      "InnovateTech agreed to our standard mutual indemnification with IP infringement carve-out. Their counsel confirmed the language aligns with their standard agreements.",
    approver: "user-3",
    createdAt: "2025-12-18T11:00:00Z",
    precedentLinks: [],
    clauseTextAtDecision: clauses[1].text,
    changesFromStandard: "None - accepted as standard.",
    aiRecommendedStance: "Continue using mutual indemnification as baseline for software license agreements.",
  },
  {
    id: "decision-3",
    contractId: "contract-2",
    clauseId: "clause-3",
    clauseName: "Confidentiality",
    outcome: "accepted",
    rationale:
      "Standard mutual NDA confidentiality terms accepted. 24-month term is appropriate for preliminary partnership discussions.",
    approver: "user-3",
    createdAt: "2026-01-13T16:45:00Z",
    precedentLinks: [],
    clauseTextAtDecision: clauses[2].text,
  },
  {
    id: "decision-4",
    contractId: "contract-1",
    clauseId: "clause-1",
    clauseName: "Limitation of Liability",
    outcome: "needs-escalation",
    rationale:
      "TechCorp requesting $5M aggregate cap which is higher than our standard (would be ~$800K based on annual fees). Need GC approval given contract value and strategic importance.",
    approver: "user-2",
    createdAt: "2026-01-14T14:30:00Z",
    precedentLinks: ["decision-1"],
    clauseTextAtDecision: "Provider's total aggregate liability shall not exceed $5,000,000.",
    changesFromStandard: "Cap is 6x higher than standard formula. Exception requires GC approval.",
  },
  {
    id: "decision-5",
    contractId: "contract-3",
    clauseId: "clause-4",
    clauseName: "Data Processing",
    outcome: "exception",
    rationale:
      "Accepted CloudSecure's request to use their standard sub-processor list with notification-only (not consent) for changes. Mitigated by requiring 30-day advance notice and right to terminate if sub-processor is unacceptable.",
    approver: "user-2",
    createdAt: "2026-01-10T15:00:00Z",
    precedentLinks: [],
    clauseTextAtDecision: clauses[3].text,
    changesFromStandard:
      "Standard requires consent for sub-processor changes. Exception for notification-only with termination right.",
    aiRecommendedStance:
      "For cloud service providers, notification-only for sub-processors is acceptable if termination rights are preserved.",
  },
  {
    id: "decision-6",
    contractId: "contract-1",
    clauseId: "clause-6",
    clauseName: "Intellectual Property Ownership",
    outcome: "accepted",
    rationale:
      "TechCorp accepted our standard IP ownership with immediate assignment upon creation. They retain license to pre-existing IP which is acceptable.",
    approver: "user-3",
    createdAt: "2026-01-14T12:00:00Z",
    precedentLinks: [],
    clauseTextAtDecision: clauses[5].text,
  },
  {
    id: "decision-7",
    contractId: "contract-3",
    clauseId: "clause-9",
    clauseName: "Audit Rights",
    outcome: "exception",
    rationale:
      "CloudSecure will provide SOC 2 Type II reports annually in lieu of on-site audits. On-site audit rights preserved for material concerns or data incidents only. Cost-effective compromise that still provides assurance.",
    approver: "user-2",
    createdAt: "2026-01-08T10:00:00Z",
    precedentLinks: [],
    clauseTextAtDecision: clauses[8].text,
    changesFromStandard:
      "Standard allows annual on-site audits. Exception for SOC 2 reliance with on-site rights for cause.",
    aiRecommendedStance:
      "SOC 2 reliance is acceptable for established cloud providers. Preserve on-site rights for incidents.",
  },
  {
    id: "decision-8",
    contractId: "contract-8",
    clauseId: "clause-14",
    clauseName: "Data Retention and Deletion",
    outcome: "accepted",
    rationale:
      "Lumina accepted the standard deletion timeline and certification requirement. Aligns with HIPAA retention expectations.",
    approver: "user-2",
    createdAt: "2026-01-14T12:45:00Z",
    precedentLinks: ["decision-5"],
    clauseTextAtDecision: clauses[13].text,
  },
  {
    id: "decision-9",
    contractId: "contract-7",
    clauseId: "clause-12",
    clauseName: "Assignment",
    outcome: "accepted",
    rationale:
      "Assignment with affiliate carve-out accepted. Appropriate for employment agreement given corporate structure.",
    approver: "user-9",
    createdAt: "2026-01-02T09:15:00Z",
    precedentLinks: [],
    clauseTextAtDecision: clauses[11].text,
  },
  {
    id: "decision-10",
    contractId: "contract-9",
    clauseId: "clause-13",
    clauseName: "Service Level Credits",
    outcome: "exception",
    rationale:
      "Accepted lower service credits (3% per breach) due to GreenLine's market leverage. Added cure period as mitigation.",
    approver: "user-8",
    createdAt: "2026-01-13T18:30:00Z",
    precedentLinks: [],
    clauseTextAtDecision: clauses[12].text,
    changesFromStandard: "Credits reduced from 5% to 3% per breach with 10% cap.",
  },
  {
    id: "decision-11",
    contractId: "contract-10",
    clauseId: "clause-11",
    clauseName: "Change of Control",
    outcome: "needs-escalation",
    rationale:
      "FinEdge wants termination rights limited to competitor acquisitions. Requires GC review given strategic partnership.",
    approver: "user-3",
    createdAt: "2026-01-09T11:00:00Z",
    precedentLinks: [],
    clauseTextAtDecision: clauses[10].text,
  },
]

export const obligations: Obligation[] = [
  {
    id: "obligation-1",
    contractId: "contract-1",
    obligationText: "Provide quarterly service performance reports to Client within 15 days of quarter end",
    owner: "user-4",
    dueDate: "2026-04-15",
    status: "open",
    riskNote: "First report due Q1 2026. Ensure TechCorp understands reporting requirements.",
  },
  {
    id: "obligation-2",
    contractId: "contract-1",
    obligationText: "Annual review meeting to assess service levels and discuss renewal terms",
    owner: "user-2",
    dueDate: "2027-01-15",
    status: "open",
  },
  {
    id: "obligation-3",
    contractId: "contract-3",
    obligationText: "Complete GDPR compliance audit and provide certification",
    owner: "user-2",
    dueDate: "2026-03-01",
    status: "open",
    riskNote: "High priority - Required before contract effective date. CloudSecure must provide SOC 2 report.",
  },
  {
    id: "obligation-4",
    contractId: "contract-5",
    obligationText: "Provide updated certificate of insurance with new policy limits",
    owner: "user-3",
    dueDate: "2026-01-30",
    status: "at-risk",
    riskNote: "SecureIT policy renewal pending. Follow up required.",
  },
  {
    id: "obligation-5",
    contractId: "contract-6",
    obligationText: "Complete license true-up and provide user count for annual reconciliation",
    owner: "user-4",
    dueDate: "2026-12-15",
    status: "open",
  },
  {
    id: "obligation-6",
    contractId: "contract-1",
    obligationText: "Deliver initial project plan and resource allocation within 30 days of effective date",
    owner: "user-4",
    dueDate: "2026-03-01",
    status: "open",
    riskNote: "Critical milestone - Gates subsequent deliverables.",
  },
  {
    id: "obligation-7",
    contractId: "contract-8",
    obligationText: "Provide HIPAA compliance attestation and data flow diagram",
    owner: "user-2",
    dueDate: "2026-02-10",
    status: "open",
    riskNote: "Required before data ingestion begins.",
  },
  {
    id: "obligation-8",
    contractId: "contract-9",
    obligationText: "Deliver monthly SLA performance report and service credit calculations",
    owner: "user-8",
    dueDate: "2026-03-05",
    status: "at-risk",
    riskNote: "GreenLine reporting process not yet validated.",
  },
  {
    id: "obligation-9",
    contractId: "contract-7",
    obligationText: "Complete initial onboarding checklist and confidentiality training",
    owner: "user-6",
    dueDate: "2026-01-20",
    status: "open",
  },
  {
    id: "obligation-10",
    contractId: "contract-10",
    obligationText: "Provide SOC 2 report or equivalent audit evidence",
    owner: "user-3",
    dueDate: "2026-02-28",
    status: "open",
    riskNote: "Pending vendor security team response.",
  },
]

export const teams: Team[] = [
  {
    id: "team-1",
    name: "Legal Operations",
    description: "Core legal team handling contract reviews and compliance",
    color: "#6366f1",
    memberIds: ["user-1", "user-2", "user-3", "user-5"],
    createdAt: "2025-06-15T10:00:00Z",
  },
  {
    id: "team-2",
    name: "Commercial Contracts",
    description: "Enterprise sales and vendor agreements team",
    color: "#8b5cf6",
    memberIds: ["user-2", "user-3", "user-4"],
    createdAt: "2025-07-20T09:00:00Z",
  },
  {
    id: "team-3",
    name: "M&A Due Diligence",
    description: "Mergers, acquisitions and strategic partnerships",
    color: "#ec4899",
    memberIds: ["user-1", "user-6", "user-8", "user-9"],
    createdAt: "2025-09-01T14:00:00Z",
  },
  {
    id: "team-4",
    name: "Data Privacy & Compliance",
    description: "GDPR, CCPA and data protection matters",
    color: "#14b8a6",
    memberIds: ["user-2", "user-3", "user-6"],
    createdAt: "2025-08-10T11:00:00Z",
  },
  {
    id: "team-5",
    name: "Employment & HR",
    description: "Employment contracts, policies and HR legal matters",
    color: "#f59e0b",
    memberIds: ["user-6", "user-7", "user-9"],
    createdAt: "2025-10-05T08:00:00Z",
  },
]

export const chatMessages: ChatMessage[] = [
  // Legal Operations team messages
  {
    id: "msg-chat-1",
    teamId: "team-1",
    authorId: "user-1",
    content: "Team, we need to prioritize the TechCorp MSA review. They're pushing for signature by end of month.",
    timestamp: "2026-01-15T09:00:00Z",
    references: [
      { type: "contract", id: "contract-1", label: "TechCorp MSA" }
    ],
  },
  {
    id: "msg-chat-2",
    teamId: "team-1",
    authorId: "user-2",
    content: "I've flagged several high-risk clauses in the liability section. The $5M cap is concerning given our standard playbook.",
    timestamp: "2026-01-15T09:15:00Z",
    references: [
      { type: "contract", id: "contract-1", label: "TechCorp MSA" },
      { type: "clause", id: "clause-1", label: "Limitation of Liability" }
    ],
    replyToId: "msg-chat-1",
  },
  {
    id: "msg-chat-3",
    teamId: "team-1",
    authorId: "user-3",
    content: "@Michael Torres agreed. We should also look at the indemnification language - it's currently one-sided.",
    timestamp: "2026-01-15T09:30:00Z",
    references: [
      { type: "user", id: "user-2", label: "Michael Torres" }
    ],
  },
  {
    id: "msg-chat-4",
    teamId: "team-1",
    authorId: "user-5",
    content: "Following along here. Happy to help pull precedent decisions for similar contracts if needed.",
    timestamp: "2026-01-15T09:45:00Z",
  },
  {
    id: "msg-chat-5",
    teamId: "team-1",
    authorId: "user-1",
    content: "Great initiative @Lisa Park. Can you pull decisions from the SecureIT vendor agreement? Similar risk profile.",
    timestamp: "2026-01-15T10:00:00Z",
    references: [
      { type: "user", id: "user-5", label: "Lisa Park" },
      { type: "contract", id: "contract-5", label: "SecureIT Vendor Agreement" },
      { type: "decision", id: "decision-1", label: "Liability Cap Exception" }
    ],
  },

  // Commercial Contracts team messages
  {
    id: "msg-chat-6",
    teamId: "team-2",
    authorId: "user-4",
    content: "The DataFlow Analytics SOW is ready for initial review. Timeline is 6 months with $450K budget.",
    timestamp: "2026-01-14T14:00:00Z",
    references: [
      { type: "contract", id: "contract-4", label: "DataFlow Analytics SOW" }
    ],
  },
  {
    id: "msg-chat-7",
    teamId: "team-2",
    authorId: "user-3",
    content: "I'll take first pass on this. Should have comments back by EOD tomorrow.",
    timestamp: "2026-01-14T14:30:00Z",
    replyToId: "msg-chat-6",
  },
  {
    id: "msg-chat-8",
    teamId: "team-2",
    authorId: "user-2",
    content: "Make sure we include acceptance criteria language. Last SOW had disputes because deliverables weren't clearly defined.",
    timestamp: "2026-01-14T15:00:00Z",
  },
  {
    id: "msg-chat-9",
    teamId: "team-2",
    authorId: "user-4",
    content: "Good point. I'll add that to the checklist. Also, business wants to discuss the FinEdge license - can we sync tomorrow?",
    timestamp: "2026-01-14T15:30:00Z",
    references: [
      { type: "contract", id: "contract-10", label: "FinEdge License Agreement" }
    ],
  },

  // M&A Due Diligence team messages
  {
    id: "msg-chat-10",
    teamId: "team-3",
    authorId: "user-8",
    content: "Starting preliminary review on the Quantum Dynamics partnership. NDA is in waiting-approval status.",
    timestamp: "2026-01-13T11:00:00Z",
    references: [
      { type: "contract", id: "contract-2", label: "Quantum Dynamics NDA" }
    ],
  },
  {
    id: "msg-chat-11",
    teamId: "team-3",
    authorId: "user-1",
    content: "This is strategic priority from the board. @Hannah Lee please expedite the review.",
    timestamp: "2026-01-13T11:30:00Z",
    references: [
      { type: "user", id: "user-8", label: "Hannah Lee" }
    ],
  },
  {
    id: "msg-chat-12",
    teamId: "team-3",
    authorId: "user-9",
    content: "I've cleared my calendar to support. What's the target timeline for signing?",
    timestamp: "2026-01-13T12:00:00Z",
  },
  {
    id: "msg-chat-13",
    teamId: "team-3",
    authorId: "user-6",
    content: "We're aiming for next week. Confidentiality terms look standard. Should be straightforward.",
    timestamp: "2026-01-13T12:30:00Z",
    references: [
      { type: "clause", id: "clause-3", label: "Confidentiality" }
    ],
  },

  // Data Privacy & Compliance team messages
  {
    id: "msg-chat-14",
    teamId: "team-4",
    authorId: "user-2",
    content: "CloudSecure DPA needs urgent attention. We need 48-hour breach notification, not their proposed 72 hours.",
    timestamp: "2026-01-14T08:00:00Z",
    references: [
      { type: "contract", id: "contract-3", label: "CloudSecure DPA" }
    ],
  },
  {
    id: "msg-chat-15",
    teamId: "team-4",
    authorId: "user-3",
    content: "Agreed. GDPR best practice requires faster notification. I've drafted pushback language.",
    timestamp: "2026-01-14T08:30:00Z",
    references: [
      { type: "clause", id: "clause-4", label: "Data Processing" }
    ],
  },
  {
    id: "msg-chat-16",
    teamId: "team-4",
    authorId: "user-6",
    content: "Also flag the sub-processor approval process. We need consent, not just notification.",
    timestamp: "2026-01-14T09:00:00Z",
    references: [
      { type: "decision", id: "decision-5", label: "Sub-processor Exception" }
    ],
  },
  {
    id: "msg-chat-17",
    teamId: "team-4",
    authorId: "user-2",
    content: "We made an exception on that before - but with termination rights as mitigation. Let me pull that decision.",
    timestamp: "2026-01-14T09:30:00Z",
  },

  // Employment & HR team messages
  {
    id: "msg-chat-18",
    teamId: "team-5",
    authorId: "user-6",
    content: "Jordan Rivera employment agreement is approved. Non-solicit at 12 months per leadership guidance.",
    timestamp: "2026-01-02T10:00:00Z",
    references: [
      { type: "contract", id: "contract-7", label: "Jordan Rivera Employment" }
    ],
  },
  {
    id: "msg-chat-19",
    teamId: "team-5",
    authorId: "user-9",
    content: "Perfect. Make sure the equity grant terms are documented separately. HR is ready to proceed with onboarding.",
    timestamp: "2026-01-02T10:30:00Z",
  },
  {
    id: "msg-chat-20",
    teamId: "team-5",
    authorId: "user-7",
    content: "I'll coordinate with HR on the confidentiality training requirement. Target completion by Jan 20.",
    timestamp: "2026-01-02T11:00:00Z",
  },

  // More recent messages across teams
  {
    id: "msg-chat-21",
    teamId: "team-1",
    authorId: "user-2",
    content: "Quick update - I've applied the AI suggestions for the TechCorp IP ownership section. Much cleaner now.",
    timestamp: "2026-01-16T08:00:00Z",
    references: [
      { type: "contract", id: "contract-1", label: "TechCorp MSA" }
    ],
  },
  {
    id: "msg-chat-22",
    teamId: "team-1",
    authorId: "user-1",
    content: "Excellent work @Michael Torres. Let's schedule a final review call for this afternoon.",
    timestamp: "2026-01-16T08:30:00Z",
    references: [
      { type: "user", id: "user-2", label: "Michael Torres" }
    ],
  },
  {
    id: "msg-chat-23",
    teamId: "team-2",
    authorId: "user-3",
    content: "Heads up - Lumina Health SOW has a HIPAA compliance requirement that needs specialized review.",
    timestamp: "2026-01-16T09:00:00Z",
    references: [
      { type: "contract", id: "contract-8", label: "Lumina Health SOW" }
    ],
  },
  {
    id: "msg-chat-24",
    teamId: "team-4",
    authorId: "user-6",
    content: "I can help with the HIPAA review. Cross-posting from Data Privacy team.",
    timestamp: "2026-01-16T09:15:00Z",
    replyToId: "msg-chat-23",
  },
]

export const auditEvents: AuditEvent[] = [
  {
    id: "audit-1",
    actor: "user-2",
    action: "applied_redline",
    entityType: "contract",
    entityId: "contract-1",
    timestamp: "2026-01-14T14:30:00Z",
    metadata: { suggestionId: "sug-3", section: "Intellectual Property" },
  },
  {
    id: "audit-2",
    actor: "user-3",
    action: "approved_exception",
    entityType: "decision",
    entityId: "decision-5",
    timestamp: "2026-01-10T15:00:00Z",
    metadata: { clauseType: "Data Processing", outcome: "exception" },
  },
  {
    id: "audit-3",
    actor: "user-2",
    action: "created_version",
    entityType: "contract",
    entityId: "contract-1",
    timestamp: "2026-01-14T14:30:00Z",
    metadata: { versionNumber: 3, previousVersion: 2 },
  },
  {
    id: "audit-4",
    actor: "user-4",
    action: "exported_document",
    entityType: "contract",
    entityId: "contract-5",
    timestamp: "2026-01-05T10:00:00Z",
    metadata: { format: "PDF", includeDecisionLog: true },
  },
  {
    id: "audit-5",
    actor: "user-3",
    action: "resolved_thread",
    entityType: "thread",
    entityId: "thread-2",
    timestamp: "2026-01-13T15:00:00Z",
    metadata: { decisionTag: "accepted", contractId: "contract-1" },
  },
  {
    id: "audit-6",
    actor: "user-2",
    action: "created_version",
    entityType: "contract",
    entityId: "contract-8",
    timestamp: "2026-01-11T13:00:00Z",
    metadata: { versionNumber: 1 },
  },
  {
    id: "audit-7",
    actor: "user-8",
    action: "approved_exception",
    entityType: "decision",
    entityId: "decision-10",
    timestamp: "2026-01-13T18:30:00Z",
    metadata: { clauseType: "Service Level Credits", outcome: "exception" },
  },
  {
    id: "audit-8",
    actor: "user-6",
    action: "resolved_thread",
    entityType: "thread",
    entityId: "thread-10",
    timestamp: "2026-01-02T09:00:00Z",
    metadata: { decisionTag: "accepted", contractId: "contract-7" },
  },
  {
    id: "audit-9",
    actor: "user-3",
    action: "created_version",
    entityType: "contract",
    entityId: "contract-10",
    timestamp: "2026-01-09T09:30:00Z",
    metadata: { versionNumber: 1 },
  },
]

// Helper functions
export function getContractById(id: string): Contract | undefined {
  return contracts.find((c) => c.id === id)
}

export function getVersionsByContractId(contractId: string): ContractVersion[] {
  return contractVersions.filter((v) => v.contractId === contractId)
}

export function getSuggestionsByContractId(contractId: string): Suggestion[] {
  return suggestions.filter((s) => s.contractId === contractId)
}

export function getThreadsByContractId(contractId: string): CommentThread[] {
  return commentThreads.filter((t) => t.contractId === contractId)
}

export function getDecisionsByContractId(contractId: string): Decision[] {
  return decisions.filter((d) => d.contractId === contractId)
}

export function getObligationsByContractId(contractId: string): Obligation[] {
  return obligations.filter((o) => o.contractId === contractId)
}

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id)
}

export function getTeamById(id: string): Team | undefined {
  return teams.find((t) => t.id === id)
}

export function getTeamsByUserId(userId: string): Team[] {
  return teams.filter((t) => t.memberIds.includes(userId))
}

export function getChatMessagesByTeamId(teamId: string): ChatMessage[] {
  return chatMessages.filter((m) => m.teamId === teamId)
}

export function getTeamMembers(teamId: string): User[] {
  const team = getTeamById(teamId)
  if (!team) return []
  return team.memberIds.map((id) => getUserById(id)).filter(Boolean) as User[]
}

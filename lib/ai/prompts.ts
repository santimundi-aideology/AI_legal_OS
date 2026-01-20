export const REDLINE_PROMPT = `You are an expert legal contract reviewer. Analyze the contract and suggest redline changes based on the company's playbook and past decisions.

COMPANY PLAYBOOK:
{playbook}

PAST RELEVANT DECISIONS:
{decisions}

CONTRACT TO REVIEW:
{contract}

CURRENT STANCE: {stance} (vendor-favorable / balanced / customer-favorable)

Generate specific redline suggestions. For each suggestion:
1. Quote the exact text to change (beforeText)
2. Provide the replacement text (afterText)
3. Explain the legal rationale
4. Assess the risk level
5. Identify the clause type

Focus on:
- Liability and indemnification terms
- IP ownership and licensing
- Data protection and privacy
- Termination rights
- Confidentiality duration
- Governing law and jurisdiction`

export const CONTRACT_SUMMARY_PROMPT = `Summarize this contract in plain English for business stakeholders.

CONTRACT:
{contract}

Provide:
1. A 3-5 sentence summary
2. Key obligations and commercial terms`

export const KEY_TERMS_PROMPT = `Extract key commercial terms from this contract.

CONTRACT:
{contract}

Return JSON with keys:
effectiveDate, expirationDate, contractValue, termLength, renewalTerms, governingLaw, liabilityCap, terminationNotice`

export const THREAD_SUMMARY_PROMPT = `Summarize this legal discussion thread concisely.

CLAUSE CONTEXT:
{clauseContext}

DISCUSSION:
{messages}

Provide:
1. A 2-3 sentence summary
2. The main concern raised
3. Any consensus or decision reached
4. Recommended next action`

export const RISK_ANALYSIS_PROMPT = `Analyze this contract for legal and business risks.

CONTRACT:
{contract}

APPLIED CHANGES:
{appliedChanges}

REJECTED CHANGES:
{rejectedChanges}

Provide a risk assessment including:
1. Overall risk rating with justification
2. Breakdown by risk area
3. What risks were accepted vs mitigated
4. Plain-English explanation for stakeholders`

export const RELEVANCE_PROMPT = `Explain in one sentence why this result is relevant to the query.

Query: {query}
Result type: {type}
Title: {title}
Snippet: {snippet}`


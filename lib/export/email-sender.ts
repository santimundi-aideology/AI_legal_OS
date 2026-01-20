import { Resend } from "resend"

function getResend(): Resend {
  const key = process.env.RESEND_API_KEY
  if (!key) {
    throw new Error("RESEND_API_KEY is not configured")
  }
  return new Resend(key)
}

export async function sendContractSummary(
  to: string[],
  contractTitle: string,
  summary: string,
  pdfUrl?: string,
) {
  const resend = getResend()
  await resend.emails.send({
    from: "Legal OS <legal@yourcompany.com>",
    to,
    subject: `Contract Summary: ${contractTitle}`,
    html: `
      <h2>Contract Review Summary</h2>
      <p><strong>Contract:</strong> ${contractTitle}</p>
      <div>${summary}</div>
      ${pdfUrl ? `<p><a href="${pdfUrl}">Download Full Report (PDF)</a></p>` : ""}
    `,
  })
}


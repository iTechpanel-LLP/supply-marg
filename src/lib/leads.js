// Sends a lead (contact enquiry, supplier connect request, or "notify me" area) to the
// Supply Marg leads API. Callers must only show a success message after this resolves.
//
// Configure the endpoint with NEXT_PUBLIC_LEADS_API_URL at build time. Without it, submitLead
// throws LeadsNotConfiguredError so the UI can offer a fallback instead of claiming success.

const LEADS_API_URL = process.env.NEXT_PUBLIC_LEADS_API_URL

export const SUPPORT_EMAIL = 'support@supplymarg.com'

export class LeadsNotConfiguredError extends Error {
  constructor() {
    super('Leads API is not configured')
    this.name = 'LeadsNotConfiguredError'
  }
}

export async function submitLead(kind, payload) {
  if (!LEADS_API_URL) {
    throw new LeadsNotConfiguredError()
  }

  const response = await fetch(LEADS_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      kind,
      ...payload,
      source: 'landing-page',
      submittedAt: new Date().toISOString(),
    }),
  })

  if (!response.ok) {
    throw new Error(`Lead submission failed with status ${response.status}`)
  }
  return true
}

// Opens the user's email app with the details filled in, as a fallback when the
// leads API is unavailable. Nothing is sent until the user presses send in their mail app.
export function buildFallbackMailto(subject, lines) {
  const body = lines.filter(Boolean).join('\n')
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

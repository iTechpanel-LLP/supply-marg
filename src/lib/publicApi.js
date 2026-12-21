// Read-only public endpoints of the Supply Marg API. No auth; language is sent as x-lang.
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'https://suppliermarg-api.itechpanel.website/api/v1'

async function fetchPublic(path, lang, signal) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Accept: 'application/json', ...(lang ? { 'x-lang': lang } : {}) },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Public API request failed with status ${response.status}`)
  }

  const body = await response.json()
  return body.data
}

// key is "<role>|<lang>", e.g. "supplier|en"
export async function fetchPublicFaqs(key, signal) {
  const [role, lang] = key.split('|')
  const data = await fetchPublic(`/public/faqs?role=${role}`, lang, signal)
  return Array.isArray(data?.faqs) ? data.faqs : []
}

export async function fetchPublicPlans(lang, signal) {
  const data = await fetchPublic('/public/subscription-plans', lang, signal)
  return Array.isArray(data?.plans) ? data.plans : []
}

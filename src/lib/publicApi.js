// Read-only public endpoints of the Supply Marg API. No auth.
// Language is negotiated with x-lang (explicit) and Accept-Language (fallback).
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://suppliermarg-api.itechpanel.website/api/v1'

const LANG_TAGS = { en: 'en-IN', hi: 'hi-IN' }

async function fetchPublic(path, lang, signal) {
  const headers = { Accept: 'application/json' }
  if (lang) {
    headers['x-lang'] = lang
    headers['Accept-Language'] = LANG_TAGS[lang] ?? lang
  }

  const response = await fetch(`${API_BASE_URL}${path}`, { headers, signal })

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

export async function fetchPublicItems(lang, signal) {
  const data = await fetchPublic('/deliverable-items', lang, signal)
  return Array.isArray(data?.items) ? data.items : []
}

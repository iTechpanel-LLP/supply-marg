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

// The marquee, the hero scene and the catalogue share one request per language.
const itemRequests = new Map()
export function fetchPublicItems(lang) {
  if (!itemRequests.has(lang)) {
    const request = fetchPublic('/deliverable-items', lang).then((data) => (Array.isArray(data?.items) ? data.items : []))
    request.catch(() => itemRequests.delete(lang))
    itemRequests.set(lang, request)
  }
  return itemRequests.get(lang)
}

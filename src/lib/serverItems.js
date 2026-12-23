import { fetchPublic } from '@/lib/publicApi'

// Catalogue for the server-rendered home pages, refreshed hourly. `null` when the API
// cannot be reached, and the browser then loads it itself.
export async function getItems(lang) {
  try {
    const data = await fetchPublic('/deliverable-items', lang, AbortSignal.timeout(5000), { next: { revalidate: 3600 } })
    if (!Array.isArray(data?.items)) return null
    return data.items.map(({ id, name, unit, image }) => ({ id, name, unit, image }))
  } catch {
    return null
  }
}

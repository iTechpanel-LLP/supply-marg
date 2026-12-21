// Loads the deliverable item catalogue from the Supply Marg API. Prices are not
// used on the landing page, so only id, name, unit and image are kept.
const DELIVERABLE_ITEMS_API_URL =
  import.meta.env.VITE_DELIVERABLE_ITEMS_API_URL ??
  'https://suppliermarg-api.itechpanel.website/api/v1/deliverable-items'

export async function fetchDeliverableItems(signal) {
  const response = await fetch(DELIVERABLE_ITEMS_API_URL, {
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Deliverable items request failed with status ${response.status}`)
  }

  const body = await response.json()
  const items = body?.data?.items

  if (!Array.isArray(items)) {
    throw new Error('Deliverable items response has no items array')
  }

  return items.map((item) => ({
    id: item.id,
    name: item.name,
    unit: item.unit ?? null,
    image: item.image ?? null,
  }))
}

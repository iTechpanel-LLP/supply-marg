// Item photos come from the API. They go through Next's image optimiser, which also makes them
// same-origin so the WebGL scene can use them.
export const itemImage = (url, width = 256) => `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=75`

// A varied handful: every nth item instead of the first few, which can be alike.
export function pickItems(items, count) {
  const withImage = items.filter((item) => item.image)
  const step = Math.max(1, Math.floor(withImage.length / count))
  return withImage.filter((_, index) => index % step === 0).slice(0, count)
}

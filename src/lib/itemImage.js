// Item photos come from the API. They go through Next's image optimiser, which also makes them
// same-origin so the WebGL scene can use them.
export const itemImage = (url, width = 256) => `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=75`

// A varied handful: every nth item instead of the first few, which can be alike.
export function pickItems(items, count) {
  const withImage = items.filter((item) => item.image)
  if (withImage.length <= count) return withImage
  return Array.from({ length: count }, (_, i) => withImage[Math.floor((i * withImage.length) / count)])
}

export function screenAlt(screens, id) {
  const item = screens.items.find((entry) => entry.id === id)
  return item ? `${item.title}. ${item.description}` : ''
}

// Widest a phone is ever drawn, so the browser can pick a small enough image file.
export const PHONE_SIZES = '(max-width: 640px) 66vw, 336px'

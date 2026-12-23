export function screenAlt(screens, id) {
  const item = screens.items.find((entry) => entry.id === id)
  return item ? `${item.title}. ${item.description}` : ''
}

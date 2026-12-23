export function getInitialDark() {
  if (typeof window === 'undefined') return false
  try {
    const saved = window.localStorage.getItem('sm-theme')
    if (saved === 'dark' || saved === 'light') return saved === 'dark'
  } catch { /* storage unavailable */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

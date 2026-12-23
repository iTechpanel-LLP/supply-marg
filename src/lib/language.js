// ?lang= wins, then saved choice, then device language.
export function getInitialLanguage() {
  if (typeof window === 'undefined') return 'en'
  const param = new URLSearchParams(window.location.search).get('lang')
  if (param === 'en' || param === 'hi') return param
  try {
    const saved = window.localStorage.getItem('sm-lang')
    if (saved === 'en' || saved === 'hi') return saved
  } catch { /* storage unavailable */ }
  const preferred = (navigator.languages?.[0] ?? navigator.language ?? 'en').toLowerCase()
  return preferred.startsWith('hi') ? 'hi' : 'en'
}

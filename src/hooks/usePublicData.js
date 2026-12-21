import { useEffect, useState } from 'react'

// Loads live data for a language. `loader` must be a stable module-level function.
export function usePublicData(loader, lang) {
  const [state, setState] = useState({ key: null, status: 'loading', data: null })

  useEffect(() => {
    const controller = new AbortController()

    loader(lang, controller.signal)
      .then((data) => setState({ key: lang, status: 'ready', data }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setState({ key: lang, status: 'error', data: null })
        }
      })

    return () => controller.abort()
  }, [loader, lang])

  // Ignore results loaded for a previous language until the new request finishes.
  return state.key === lang ? state : { key: lang, status: 'loading', data: null }
}

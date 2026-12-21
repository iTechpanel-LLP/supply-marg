import { useEffect, useState } from 'react'

// Loads live data for a key (language, or "role|language"). `loader` must be a stable module-level function.
export function usePublicData(loader, key) {
  const [state, setState] = useState({ key: null, status: 'loading', data: null })

  useEffect(() => {
    const controller = new AbortController()

    loader(key, controller.signal)
      .then((data) => setState({ key, status: 'ready', data }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setState({ key, status: 'error', data: null })
        }
      })

    return () => controller.abort()
  }, [loader, key])

  // Ignore results loaded for a previous language until the new request finishes.
  return state.key === key ? state : { key, status: 'loading', data: null }
}

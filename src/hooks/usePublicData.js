import { useCallback, useEffect, useState } from 'react'

// Loads live data for a key (language, or "role|language"). `loader` must be a
// stable module-level function. `retry` reloads after an error.
export function usePublicData(loader, key) {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState({ key: null, attempt: -1, status: 'loading', data: null })

  useEffect(() => {
    const controller = new AbortController()

    loader(key, controller.signal)
      .then((data) => setState({ key, attempt, status: 'ready', data }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setState({ key, attempt, status: 'error', data: null })
        }
      })

    return () => controller.abort()
  }, [loader, key, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])

  // Ignore results for a previous key or attempt until the current request finishes.
  const current = state.key === key && state.attempt === attempt
  return current ? { ...state, retry } : { key, status: 'loading', data: null, retry }
}

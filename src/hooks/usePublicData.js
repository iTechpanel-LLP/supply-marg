import { useCallback, useEffect, useState } from 'react'

// Loads live data for a key (language, or "role|language"). `loader` must be a
// stable module-level function. `retry` reloads after an error.
export function usePublicData(loader, key, initial = null) {
  // `initial` is data the server already loaded for this key.
  const seeded = initial !== null
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState({ key: null, attempt: -1, status: 'loading', data: null })

  useEffect(() => {
    if (seeded) return undefined
    const controller = new AbortController()

    loader(key, controller.signal)
      .then((data) => {
        // Some loaders share one request and ignore the signal, so drop late answers here.
        if (!controller.signal.aborted) setState({ key, attempt, status: 'ready', data })
      })
      .catch((error) => {
        if (!controller.signal.aborted && error.name !== 'AbortError') {
          setState({ key, attempt, status: 'error', data: null })
        }
      })

    return () => controller.abort()
  }, [loader, key, attempt, seeded])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])

  if (seeded) return { key, status: 'ready', data: initial, retry }

  // Ignore results for a previous key or attempt until the current request finishes.
  const current = state.key === key && state.attempt === attempt
  return current ? { ...state, retry } : { key, status: 'loading', data: null, retry }
}

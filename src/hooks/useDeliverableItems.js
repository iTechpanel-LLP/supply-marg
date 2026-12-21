import { useEffect, useState } from 'react'
import { fetchDeliverableItems } from '@/lib/deliverableItems'

export function useDeliverableItems() {
  const [state, setState] = useState({ status: 'loading', items: [] })

  useEffect(() => {
    const controller = new AbortController()

    fetchDeliverableItems(controller.signal)
      .then((items) => setState({ status: 'ready', items }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setState({ status: 'error', items: [] })
        }
      })

    return () => controller.abort()
  }, [])

  return state
}

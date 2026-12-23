import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

// Server and hydration renders get serverValue; React then re-renders with read().
export function useClientValue(read, serverValue) {
  return useSyncExternalStore(subscribe, read, () => serverValue)
}

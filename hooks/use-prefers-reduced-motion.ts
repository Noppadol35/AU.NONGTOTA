'use client'

import { useSyncExternalStore } from 'react'

// Follows prefers-reduced-motion. The server snapshot is always false, so hydration matches the server HTML
// and a reduced-motion client re-renders once afterwards (useReducedMotion reads the media query during the
// first client render, which mismatches the server markup).
export const REDUCE_QUERY = '(prefers-reduced-motion: reduce)'
export const subscribeToReducedMotion = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCE_QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}
export const usePrefersReducedMotion = () =>
  useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCE_QUERY).matches,
    () => false
  )

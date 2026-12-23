'use client'

import { useEffect, useState } from 'react'
import { LegalPage } from '@/views/LegalPages'

export function LegalRouteClient({ path }) {
  const [dark, setDark] = useState(false)
  const [themeReady, setThemeReady] = useState(false)

  useEffect(() => {
    let saved = null
    try {
      saved = window.localStorage.getItem('sm-theme')
    } catch {
      /* storage unavailable */
    }
    if (saved === 'dark' || saved === 'light') {
      setDark(saved === 'dark')
    } else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      setDark(true)
    }
    setThemeReady(true)
  }, [])

  useEffect(() => {
    if (!themeReady) return
    document.documentElement.classList.toggle('dark', dark)
    try {
      window.localStorage.setItem('sm-theme', dark ? 'dark' : 'light')
    } catch {
      /* ignore */
    }
  }, [dark, themeReady])

  return (
    <LegalPage
      path={path}
      dark={dark}
      onToggleDark={() => setDark((d) => !d)}
    />
  )
}


'use client'

import { useEffect, useState } from 'react'
import { LegalPage } from '@/views/LegalPages'
import { useClientValue } from '@/hooks/useClientValue'
import { getInitialDark } from '@/lib/theme'

export function LegalRouteClient({ path }) {
  const [darkChoice, setDarkChoice] = useState(null)
  const initialDark = useClientValue(getInitialDark, false)
  const themeReady = useClientValue(() => true, false)
  const dark = darkChoice ?? initialDark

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
      onToggleDark={() => setDarkChoice(!dark)}
    />
  )
}


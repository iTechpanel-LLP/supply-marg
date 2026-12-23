'use client'

import Link from 'next/link'
import { useClientValue } from '@/hooks/useClientValue'
import { getInitialLanguage } from '@/lib/language'

const COPY = {
  en: { title: 'Page not found', body: 'The link may be old or mistyped.', home: 'Go to home page' },
  hi: { title: 'पेज नहीं मिला', body: 'लिंक पुराना या गलत हो सकता है।', home: 'होम पेज पर जाएँ' },
}

export function NotFoundContent() {
  const copy = COPY[useClientValue(getInitialLanguage, 'en')] ?? COPY.en

  return (
    <main className="flex min-h-dvh items-center justify-center p-6 text-center">
      <div className="glass w-full max-w-md rounded-3xl p-10">
        <h1 className="font-display text-3xl font-bold">{copy.title}</h1>
        <p className="mt-3 text-muted-foreground">{copy.body}</p>
        <Link href={copy === COPY.hi ? '/?lang=hi' : '/'} className="glass-solid glass-press mt-6 inline-flex min-h-11 items-center rounded-full bg-brand-orange-dark px-6 font-semibold text-white">
          {copy.home}
        </Link>
      </div>
    </main>
  )
}

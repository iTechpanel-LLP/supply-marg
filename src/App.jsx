'use client'

import { useEffect, useState } from 'react'
import { track } from '@vercel/analytics'
import { Header } from '@/components/Header'
import { HeroSection } from '@/components/landing/HeroSection'
import { CustomerSection } from '@/components/landing/CustomerSection'
import { ScrollBar } from '@/components/landing/ScrollBar'
import { StatementSection } from '@/components/landing/StatementSection'
import { FeaturesSection } from '@/components/landing/FeaturesSection'
import { HowItWorksSection } from '@/components/landing/HowItWorksSection'
import { CategoriesSection } from '@/components/landing/CategoriesSection'
import { TrustSection } from '@/components/landing/TrustSection'
import { FaqSection } from '@/components/landing/FaqSection'
import { ContactSection } from '@/components/landing/ContactSection'
import { Footer } from '@/components/landing/Footer'
import { MobileStickyCta } from '@/components/landing/MobileStickyCta'
import { LANDING_COPY } from '@/data/landingContent'
import { useReveal } from '@/hooks/useReveal'
import { useClientValue } from '@/hooks/useClientValue'
import { getInitialLanguage } from '@/lib/language'
import { getInitialDark } from '@/lib/theme'

const NAV_SECTION_IDS = ['how', 'features', 'faq', 'contact']

export default function App({ initialLanguage: pageLanguage = 'en', items = null }) {
  const [darkChoice, setDarkChoice] = useState(null)
  const [languageChoice, setLanguage] = useState(null)
  const initialDark = useClientValue(getInitialDark, false)
  const initialLanguage = useClientValue(getInitialLanguage, pageLanguage)
  const hydrated = useClientValue(() => true, false)
  const dark = darkChoice ?? initialDark
  const language = languageChoice ?? initialLanguage
  const [activeSection, setActiveSection] = useState('')

  const copy = LANDING_COPY[language] ?? LANDING_COPY.en
  useReveal()

  useEffect(() => {
    if (!hydrated) return
    document.documentElement.classList.toggle('dark', dark)
    try { window.localStorage.setItem('sm-theme', dark ? 'dark' : 'light') } catch { /* ignore */ }
  }, [dark, hydrated])

  useEffect(() => {
    if (!hydrated) return
    document.documentElement.lang = language
    try { window.localStorage.setItem('sm-lang', language) } catch { /* ignore */ }
    try {
      const url = new URL(window.location.href)
      if (language === 'hi') {
        url.searchParams.set('lang', 'hi')
      } else {
        url.searchParams.delete('lang')
      }
      const next = `${url.pathname}${url.search}${url.hash}`
      if (next !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
        window.history.replaceState(null, '', next)
      }
    } catch { /* history unavailable */ }
  }, [language, hydrated])

  // The lit menu item is the section under a line 35% down the screen, or none between menu sections.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const current = NAV_SECTION_IDS.find((id) => {
        const box = document.getElementById(id)?.getBoundingClientRect()
        return box && box.top <= line && box.bottom > line
      })
      setActiveSection(atBottom ? 'contact' : (current ?? ''))
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }

    // Content that loads late moves sections without any scrolling.
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <div
      id="top"
      lang={language}
      className="min-h-dvh overflow-x-clip pb-20 text-foreground transition-colors md:pb-0"
    >
      <ScrollBar />
      <Header
        language={language}
        onLanguageChange={(next) => {
          track('language_switch', { to: next })
          setLanguage(next)
        }}
        dark={dark}
        onToggleDark={() => setDarkChoice(!dark)}
        activeSection={activeSection}
      />

      <main id="main-content" tabIndex={-1} className="home-main pt-16 outline-none sm:pt-[72px]">
        <HeroSection copy={copy} items={items} />
        <StatementSection copy={copy} />
        <HowItWorksSection copy={copy} />
        <CustomerSection copy={copy} language={language} />
        <FeaturesSection copy={copy} />
        <CategoriesSection copy={copy} language={language} serverItems={items} serverLanguage={pageLanguage} />
        <TrustSection copy={copy} />
        <FaqSection copy={copy} language={language} />
        <ContactSection copy={copy} language={language} />
      </main>

      <Footer copy={copy} language={language} />
      <MobileStickyCta copy={copy} />
    </div>
  )
}

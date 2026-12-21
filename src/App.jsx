import { useEffect, useState } from 'react'
import { Header } from '@/components/Header'
import { HeroSection } from '@/components/landing/HeroSection'
import { ProblemStrip } from '@/components/landing/ProblemStrip'
import { FeaturesSection } from '@/components/landing/FeaturesSection'
import { SupplierDiscoverySection } from '@/components/landing/SupplierDiscoverySection'
import { HowItWorksSection } from '@/components/landing/HowItWorksSection'
import { CategoriesSection } from '@/components/landing/CategoriesSection'
import { PricingSection } from '@/components/landing/PricingSection'
import { TrustSection } from '@/components/landing/TrustSection'
import { DownloadSection } from '@/components/landing/DownloadSection'
import { FaqSection } from '@/components/landing/FaqSection'
import { ContactSection } from '@/components/landing/ContactSection'
import { Footer } from '@/components/landing/Footer'
import { MobileStickyCta } from '@/components/landing/MobileStickyCta'
import { LANDING_COPY } from '@/data/landingContent'
import { LegalPage } from '@/pages/LegalPages'
import { LEGAL_PAGE_PATHS } from '@/lib/legalPaths'

const OBSERVED_SECTION_IDS = ['features', 'suppliers', 'customers', 'pricing', 'faq', 'contact']

// ?lang= wins, then saved choice, then device language.
function getInitialLanguage() {
  const param = new URLSearchParams(window.location.search).get('lang')
  if (param === 'en' || param === 'hi') return param
  try {
    const saved = window.localStorage.getItem('sm-lang')
    if (saved === 'en' || saved === 'hi') return saved
  } catch { /* storage unavailable */ }
  const preferred = (navigator.languages?.[0] ?? navigator.language ?? 'en').toLowerCase()
  return preferred.startsWith('hi') ? 'hi' : 'en'
}

function getInitialDark() {
  try {
    const saved = window.localStorage.getItem('sm-theme')
    if (saved === 'dark' || saved === 'light') return saved === 'dark'
  } catch { /* storage unavailable */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

export default function App() {
  const [dark, setDark] = useState(getInitialDark)
  const [language, setLanguage] = useState(getInitialLanguage)
  const [activeSection, setActiveSection] = useState('')

  const copy = LANDING_COPY[language] ?? LANDING_COPY.en

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  useEffect(() => {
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
  }, [language])

  useEffect(() => {
    try { window.localStorage.setItem('sm-theme', dark ? 'dark' : 'light') } catch { /* ignore */ }
  }, [dark])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    for (const id of OBSERVED_SECTION_IDS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  // Legal pages are served from their own paths (/privacy, /terms, /account-deletion).
  const pathname = window.location.pathname.replace(/\/+$/, '')
  if (LEGAL_PAGE_PATHS.includes(pathname)) {
    return (
      <LegalPage
        path={pathname}
        dark={dark}
        onToggleDark={() => setDark((d) => !d)}
      />
    )
  }

  return (
    <div
      id="top"
      className="min-h-screen overflow-x-hidden bg-background pb-20 text-foreground transition-colors md:pb-0"
    >
      <Header
        language={language}
        onLanguageChange={setLanguage}
        dark={dark}
        onToggleDark={() => setDark((d) => !d)}
        activeSection={activeSection}
      />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection copy={copy} language={language} />
        <ProblemStrip copy={copy} />
        <FeaturesSection copy={copy} />
        <SupplierDiscoverySection copy={copy} language={language} />
        <HowItWorksSection copy={copy} />
        <CategoriesSection copy={copy} language={language} />
        <PricingSection copy={copy} language={language} />
        <TrustSection copy={copy} />
        <DownloadSection copy={copy} />
        <FaqSection copy={copy} language={language} />
        <ContactSection copy={copy} />
      </main>

      <Footer copy={copy} language={language} />
      <MobileStickyCta copy={copy} />
    </div>
  )
}

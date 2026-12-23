'use client'

import { useEffect } from 'react'
import {
  ArrowUp,
  CheckCircle2,
  Globe,
  Home,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Footer } from '@/components/landing/Footer'
import { LANDING_COPY } from '@/data/landingContent'
import { LEGAL_PAGE_PATHS } from '@/lib/legalPaths'
import { cn } from '@/lib/utils'

const CONTACT_EMAIL = 'support@supplymarg.com'
const OPERATOR = 'iTechpanel LLP'

const SHARED_UI = {
  en: {
    homeBtn: 'Home',
    homeLabel: 'Go to home page',
    navAria: 'Legal & support pages',
    switchTo: 'हिन्दी',
    switchLabel: 'Switch to Hindi',
    lightLabel: 'Switch to light mode',
    darkLabel: 'Switch to dark mode',
    emailBtn: 'Email us',
    backToTop: 'Back to top',
  },
  hi: {
    homeBtn: 'होम',
    homeLabel: 'होम पेज पर जाएँ',
    navAria: 'कानूनी और सहायता पृष्ठ',
    switchTo: 'English',
    switchLabel: 'Switch to English',
    lightLabel: 'लाइट मोड चालू करें',
    darkLabel: 'डार्क मोड चालू करें',
    emailBtn: 'ईमेल करें',
    backToTop: 'ऊपर जाएँ',
  },
}

const LEGAL_NAV_LABELS = {
  '/privacy': { en: 'Privacy Policy', hi: 'गोपनीयता नीति' },
  '/terms': { en: 'Terms of Use', hi: 'उपयोग की शर्तें' },
  '/account-deletion': { en: 'Account deletion', hi: 'खाता हटाएँ' },
  '/support': { en: 'Support', hi: 'सहायता' },
}

export function LegalPageLayout({
  activePath,
  lang = 'en',
  switchLangHref,
  dark = false,
  onToggleDark,
  pageCopy,
  trustPills = [],
  cta,
}) {
  const ui = SHARED_UI[lang] ?? SHARED_UI.en
  const otherLang = lang === 'en' ? 'hi' : 'en'
  const homeHref = lang === 'hi' ? '/?lang=hi' : '/'
  const getPageHref = (p) => `${p}?lang=${lang}`

  useEffect(() => {
    document.title = `${pageCopy.title} — Supply Marg`
  }, [pageCopy.title])

  return (
    <div lang={lang} className="min-h-screen bg-background text-foreground">
      {/* Clean Sticky Header matching the home page */}
      <header className="sticky top-0 z-40 border-t-2 border-t-brand-orange border-b border-border bg-background/90 backdrop-blur-md">
        <div className="page-container flex h-16 items-center justify-between gap-4 sm:h-[72px] lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          {/* Logo */}
          <div className="flex items-center justify-start">
            <a
              href={homeHref}
              aria-label={ui.homeLabel}
              className="inline-flex shrink-0 items-center rounded-md py-1 outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span className="inline-flex items-center rounded-md bg-white px-2 py-1 dark:border dark:border-border/80">
                <img
                  src="/logo.svg"
                  alt="Supply Marg — Deliver Ease"
                  className="h-9 w-auto object-contain sm:h-10"
                />
              </span>
            </a>
          </div>

          {/* Center Navigation (desktop) */}
          <nav
            aria-label={ui.navAria}
            className="hidden items-center justify-center gap-1 lg:flex"
          >
            {LEGAL_PAGE_PATHS.map((p) => {
              const active = p === activePath
              return (
                <a
                  key={p}
                  href={getPageHref(p)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                    active
                      ? 'bg-primary font-semibold text-primary-foreground shadow-brand'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                  )}
                >
                  {LEGAL_NAV_LABELS[p]?.[lang] ?? LEGAL_NAV_LABELS[p]?.en}
                </a>
              )
            })}
          </nav>

          {/* Right Controls: Language + Theme */}
          <div className="flex items-center justify-end gap-2">
            <a
              href={switchLangHref ?? `${activePath}?lang=${otherLang}`}
              hrefLang={otherLang}
              lang={otherLang}
              aria-label={ui.switchLabel}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-xs font-semibold text-foreground outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:h-9"
            >
              <Globe className="size-3.5 text-muted-foreground" aria-hidden="true" />
              <span>{ui.switchTo}</span>
            </a>

            {onToggleDark && (
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={onToggleDark}
                aria-label={dark ? ui.lightLabel : ui.darkLabel}
                className="size-10 sm:size-9"
              >
                {dark ? (
                  <Sun className="size-4 text-brand-orange-light" />
                ) : (
                  <Moon className="size-4 text-brand-navy" />
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Navigation (mobile) */}
        <nav
          aria-label={ui.navAria}
          className="page-container flex gap-1.5 overflow-x-auto border-t border-border/60 py-2 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {LEGAL_PAGE_PATHS.map((p) => {
            const active = p === activePath
            return (
              <a
                key={p}
                href={getPageHref(p)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring',
                  active
                    ? 'bg-secondary text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {LEGAL_NAV_LABELS[p]?.[lang] ?? LEGAL_NAV_LABELS[p]?.en}
              </a>
            )
          })}
        </nav>
      </header>

      {/* Premium Dark Navy Hero Band matching Home Page */}
      <section className="relative isolate overflow-hidden bg-brand-navy-dark py-10 text-white sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-brand-orange/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-20 size-72 rounded-full bg-brand-navy-light/55 blur-3xl"
        />

        <div className="page-container relative">
          <div className="mx-auto max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white shadow-sm backdrop-blur-sm">
              <span className="size-2 rounded-full bg-brand-orange-light" aria-hidden="true" />
              <span>{pageCopy.eyebrow}</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {pageCopy.title}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                {pageCopy.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-white/75">
              <span>{OPERATOR}</span>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-brand-orange-light underline-offset-4 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            {trustPills.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {trustPills.map(({ Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm sm:text-sm"
                  >
                    <Icon className="size-4 text-brand-orange-light" aria-hidden="true" />
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main id="main-content" tabIndex={-1} className="page-container py-10 outline-none sm:py-14">
        <div className="mx-auto max-w-4xl space-y-6">
          {/* Clean Editorial Card */}
          <Card className="divide-y divide-border overflow-hidden border-border bg-card shadow-brand">
            {pageCopy.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="space-y-3.5 p-6 transition-colors hover:bg-muted/15 sm:p-8"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-md bg-brand-orange-soft px-2 font-mono text-sm font-bold text-brand-navy dark:bg-secondary dark:text-brand-orange-light">
                    {section.num}
                  </span>
                  <h2 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {section.heading}
                  </h2>
                </div>

                <div className="space-y-3.5 sm:pl-11">
                  {section.body?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-8 text-foreground/90 sm:text-[17px]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.items && (
                    <ul className="space-y-3">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-base leading-7 text-foreground/90 sm:text-[17px]"
                        >
                          <CheckCircle2
                            className="mt-1.5 size-4 shrink-0 text-brand-orange-dark dark:text-brand-orange-light"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.callout && (
                    <div className="mt-2 flex items-center gap-3 rounded-lg border border-border bg-brand-orange-soft px-4 py-3.5 text-base font-semibold text-brand-navy dark:bg-secondary dark:text-foreground">
                      <ShieldCheck
                        className="size-5 shrink-0 text-brand-orange-dark dark:text-brand-orange-light"
                        aria-hidden="true"
                      />
                      <span>{section.callout}</span>
                    </div>
                  )}
                </div>
              </section>
            ))}
          </Card>

          {/* Bottom Navy Action Card */}
          <Card className="overflow-hidden border-border bg-brand-navy p-6 text-white shadow-brand dark:bg-secondary dark:text-foreground sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-lg space-y-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-1 w-8 rounded-full bg-white/80 dark:bg-foreground/60" />
                  <span className="h-1 w-3 rounded-full bg-brand-orange" />
                </div>
                <h2 className="font-display text-2xl font-bold">{cta.heading}</h2>
                <p className="text-base leading-relaxed text-white/90 dark:text-foreground/85">
                  {cta.body}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2.5">
                <Button
                  asChild
                  className="bg-brand-orange-dark text-white hover:bg-brand-orange-dark/90"
                >
                  <a href={homeHref}>
                    <Home className="size-4" aria-hidden="true" />
                    <span>{ui.homeBtn}</span>
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white/30 bg-transparent text-white hover:bg-white/15 hover:text-white dark:border-border dark:text-foreground dark:hover:bg-background dark:hover:text-foreground"
                >
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    <Mail className="size-4" aria-hidden="true" />
                    <span>{ui.emailBtn}</span>
                  </a>
                </Button>
                {cta.secondary && (
                  <Button
                    asChild
                    variant="outline"
                    className="border-white/30 bg-transparent text-white hover:bg-white/15 hover:text-white dark:border-border dark:text-foreground dark:hover:bg-background dark:hover:text-foreground"
                  >
                    <a href={getPageHref(cta.secondary.path)}>
                      <cta.secondary.Icon className="size-4" aria-hidden="true" />
                      <span>{cta.secondary.label}</span>
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {/* Back to top */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    ? 'auto'
                    : 'smooth',
                })
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-brand transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowUp className="size-3.5" aria-hidden="true" />
              <span>{ui.backToTop}</span>
            </button>
          </div>
        </div>
      </main>

      <Footer copy={LANDING_COPY[lang] ?? LANDING_COPY.en} language={lang} isSubpage />
    </div>
  )
}

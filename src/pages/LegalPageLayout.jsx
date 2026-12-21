import { useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  Globe,
  Home,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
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
    navAria: 'Legal pages',
    jumpAria: 'Jump to section',
    switchTo: 'हिन्दी',
    switchLabel: 'Switch to Hindi',
    lightLabel: 'Switch to light mode',
    darkLabel: 'Switch to dark mode',
    updated: 'Last updated: [add date before launch]',
    draftBadge: 'Draft',
    draftNote: 'Pending legal review. Complete items in [square brackets] before publishing.',
    emailBtn: 'Email us',
  },
  hi: {
    homeBtn: 'होम',
    homeLabel: 'होम पेज पर जाएँ',
    navAria: 'कानूनी पृष्ठ',
    jumpAria: 'अनुभाग पर जाएँ',
    switchTo: 'English',
    switchLabel: 'Switch to English',
    lightLabel: 'लाइट मोड चालू करें',
    darkLabel: 'डार्क मोड चालू करें',
    updated: 'अंतिम अपडेट: [लॉन्च से पहले तारीख जोड़ें]',
    draftBadge: 'ड्राफ्ट',
    draftNote: 'यह ड्राफ्ट कानूनी समीक्षा के अधीन है। प्रकाशित करने से पहले [कोष्ठक] वाले विवरण भरें।',
    emailBtn: 'ईमेल करें',
  },
}

const LEGAL_NAV_LABELS = {
  '/privacy': { en: 'Privacy Policy', hi: 'गोपनीयता नीति' },
  '/terms': { en: 'Terms of Use', hi: 'उपयोग की शर्तें' },
  '/account-deletion': { en: 'Account deletion', hi: 'खाता हटाएँ' },
}

// Subtle highlight for [bracketed placeholders] pending legal review.
function renderLegalText(text) {
  const parts = text.split(/(\[[^\]]+\])/g)
  return parts.map((part, idx) =>
    part.startsWith('[') && part.endsWith(']') ? (
      <span
        key={idx}
        className="rounded bg-brand-orange-soft px-1.5 py-0.5 font-mono text-[0.85em] font-medium text-brand-navy dark:bg-secondary dark:text-brand-orange-light"
      >
        {part}
      </span>
    ) : (
      <span key={idx}>{part}</span>
    ),
  )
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

  const [activeId, setActiveId] = useState(pageCopy.sections[0]?.id ?? '')
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const [scrollProgress, setScrollProgress] = useState({ width: 100, left: 0 })
  const sliderRef = useRef(null)
  const pillRefs = useRef({})
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 })

  useEffect(() => {
    document.title = `${pageCopy.title} — Supply Marg`
  }, [pageCopy.title])

  // Track horizontal scroll position for soft edge fades & subtle slider track.
  useEffect(() => {
    const el = sliderRef.current
    if (!el) return undefined

    const updateScrollState = () => {
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
      setCanScrollLeft(el.scrollLeft > 4)
      setCanScrollRight(el.scrollLeft < maxScroll - 4)

      if (el.scrollWidth > 0 && maxScroll > 0) {
        const widthPct = Math.max(20, (el.clientWidth / el.scrollWidth) * 100)
        const leftPct = (el.scrollLeft / maxScroll) * (100 - widthPct)
        setScrollProgress({ width: widthPct, left: leftPct })
      } else {
        setScrollProgress({ width: 100, left: 0 })
      }
    }

    updateScrollState()
    el.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
    return () => {
      el.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [pageCopy.sections])

  // Scroll-spy for the active section pill.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0.1, 0.4] },
    )

    for (const sec of pageCopy.sections) {
      const target = document.getElementById(sec.id)
      if (target) observer.observe(target)
    }

    return () => observer.disconnect()
  }, [pageCopy.sections])

  // Keep active pill comfortably scrolled into view inside the slider.
  useEffect(() => {
    const activePill = pillRefs.current[activeId]
    const container = sliderRef.current
    if (!activePill || !container) return
    const targetLeft =
      activePill.offsetLeft - container.clientWidth / 2 + activePill.clientWidth / 2
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' })
  }, [activeId])

  const handlePointerDown = (e) => {
    const el = sliderRef.current
    if (!el || e.pointerType === 'touch') return
    dragState.current = { active: true, startX: e.clientX, scrollLeft: el.scrollLeft }
  }

  const handlePointerMove = (e) => {
    const el = sliderRef.current
    if (!el || !dragState.current.active) return
    const delta = e.clientX - dragState.current.startX
    el.scrollLeft = dragState.current.scrollLeft - delta
  }

  const handlePointerUp = () => {
    dragState.current.active = false
  }

  return (
    <div lang={lang} className="min-h-screen bg-background text-foreground">
      {/* Clean Sticky Header matching the home page */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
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

          {/* Center Legal Navigation (desktop) */}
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
                    'whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                    active
                      ? 'bg-secondary font-semibold text-foreground'
                      : 'text-muted-foreground hover:bg-secondary/70 hover:text-foreground',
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

        {/* Legal Navigation (mobile) */}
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

      {/* Immersive Hero Band (matches home page aesthetic) */}
      <section className="relative overflow-hidden border-b border-border bg-muted/35 py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
          style={{
            backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 size-80 rounded-full bg-brand-orange-soft/80 blur-3xl dark:bg-brand-orange/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-0 size-72 rounded-full bg-brand-navy-soft blur-3xl dark:bg-brand-navy-light/15"
        />

        <div className="page-container relative">
          <div className="mx-auto max-w-4xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-brand-orange-soft px-3.5 py-1 text-xs font-semibold text-brand-navy shadow-brand dark:bg-secondary dark:text-foreground">
              <span className="size-2 rounded-full bg-brand-orange" aria-hidden="true" />
              <span>{pageCopy.eyebrow}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                {pageCopy.title}
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-foreground/85 sm:text-xl">
                {pageCopy.subtitle}
              </p>
            </div>

            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-foreground/80 sm:text-[15px]">
              <span>{renderLegalText(ui.updated)}</span>
              <span aria-hidden="true">·</span>
              <span>{OPERATOR}</span>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-brand-orange-dark underline-offset-4 hover:underline dark:text-brand-orange-light"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            {/* Trust Pills */}
            {trustPills.length > 0 && (
              <div className="flex flex-wrap gap-2.5 pt-1">
                {trustPills.map(({ Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1.5 text-sm font-semibold text-foreground shadow-brand"
                  >
                    <Icon
                      className="size-4 text-brand-orange-dark dark:text-brand-orange-light"
                      aria-hidden="true"
                    />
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
          {/* Buttonless Draggable Section Slider with Fade Edges & Subtle Scroll Track */}
          <div className="rounded-2xl border border-border bg-card p-1.5 shadow-brand">
            <div className="relative">
              {/* Soft left edge fade */}
              {canScrollLeft && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-10 bg-gradient-to-r from-card to-transparent"
                />
              )}

              <nav
                ref={sliderRef}
                aria-label={ui.jumpAria}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                className="flex cursor-grab gap-1.5 overflow-x-auto scroll-smooth px-1 py-0.5 select-none active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {pageCopy.sections.map((sec) => {
                  const isActive = activeId === sec.id
                  return (
                    <a
                      key={sec.id}
                      ref={(node) => {
                        pillRefs.current[sec.id] = node
                      }}
                      href={`#${sec.id}`}
                      draggable={false}
                      onClick={() => setActiveId(sec.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-semibold outline-none transition-all duration-150 ease-out motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring',
                        isActive
                          ? 'bg-primary text-primary-foreground shadow-brand'
                          : 'text-foreground/80 hover:bg-secondary hover:text-foreground',
                      )}
                    >
                      <span
                        className={cn(
                          'inline-flex h-5 min-w-5 items-center justify-center rounded-md px-1 font-mono text-[11px] font-bold',
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-brand-orange-soft text-brand-navy dark:bg-secondary dark:text-brand-orange-light',
                        )}
                      >
                        {sec.num}
                      </span>
                      <span>{sec.heading}</span>
                    </a>
                  )
                })}
              </nav>

              {/* Soft right edge fade signals more items to slide */}
              {canScrollRight && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-12 bg-gradient-to-l from-card via-card/85 to-transparent"
                />
              )}
            </div>

            {/* Subtle sliding progress track */}
            {scrollProgress.width < 100 && (
              <div className="mx-3 mt-1.5 mb-0.5 h-1 overflow-hidden rounded-full bg-border/60" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-brand-orange-dark transition-[left,width] duration-150 ease-out"
                  style={{
                    width: `${scrollProgress.width}%`,
                    marginLeft: `${scrollProgress.left}%`,
                  }}
                />
              </div>
            )}
          </div>

          {/* Single Clean, Editorial Card */}
          <Card className="divide-y divide-border overflow-hidden border-border bg-card shadow-brand">
            {pageCopy.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 space-y-3.5 p-6 transition-colors hover:bg-muted/20 sm:p-8"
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
                      {renderLegalText(paragraph)}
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
                          <span>{renderLegalText(item)}</span>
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
                      <span>{renderLegalText(section.callout)}</span>
                    </div>
                  )}
                </div>
              </section>
            ))}
          </Card>

          {/* Polished Navy Bottom Action Card */}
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

          {/* Subtle Draft Note */}
          <div className="flex items-center gap-2.5 text-sm text-foreground/80">
            <Badge variant="secondary" className="shrink-0">
              {ui.draftBadge}
            </Badge>
            <p>{ui.draftNote}</p>
          </div>
        </div>
      </main>

      <Footer copy={LANDING_COPY[lang] ?? LANDING_COPY.en} language={lang} />
    </div>
  )
}

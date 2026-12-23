'use client'

import { Segmented } from '@/components/ui/segmented'
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/landing/Footer'
import { PhoneFrame } from '@/components/landing/PhoneFrame'
import { PhoneStack } from '@/components/landing/PhoneStack'
import { Button } from '@/components/ui/button'
import { LANDING_COPY } from '@/data/landingContent'
import { SHOWCASE_COPY, TOURS } from '@/data/showcaseContent'
import { useClientValue } from '@/hooks/useClientValue'
import { getInitialLanguage } from '@/lib/language'
import { ENTER } from '@/lib/motion'
import { getInitialDark } from '@/lib/theme'
import { cn } from '@/lib/utils'

const src = (id) => `/images/app/${id}.jpg`
// Onboarding titles carry a "1. " style prefix for the home page rail; the route has its own stops.
const plain = (title) => title.replace(/^\d+\.\s*/, '')

const getInitialRole = () => (new URLSearchParams(window.location.search).get('role') === 'customer' ? 'customer' : 'supplier')
// The three screens fanned out beside the headline.
const HERO = { supplier: ['products', 'home', 'payments'], customer: ['c-search', 'c-home', 'c-deliveries'] }
const FAN = [{ x: '-58%', rotate: -9, scale: 0.86 }, { x: '0%', rotate: 0, scale: 1 }, { x: '58%', rotate: 9, scale: 0.86 }]

export default function AppShowcase() {
  const [darkChoice, setDarkChoice] = useState(null)
  const [languageChoice, setLanguage] = useState(null)
  const initialDark = useClientValue(getInitialDark, false)
  const initialLanguage = useClientValue(getInitialLanguage, 'en')
  const hydrated = useClientValue(() => true, false)
  const dark = darkChoice ?? initialDark
  const language = languageChoice ?? initialLanguage
  const [roleChoice, setRole] = useState(null)
  const initialRole = useClientValue(getInitialRole, 'supplier')
  const role = roleChoice ?? initialRole
  const chapters = TOURS[role]
  const ids = chapters.flatMap((chapter) => chapter.screens)
  const [activeId, setActive] = useState(ids[0])
  const active = ids.includes(activeId) ? activeId : ids[0]
  const activeIndex = ids.indexOf(active)
  const reduce = useReducedMotion()

  // The rail fills as the stops pass the middle of the screen.
  const railRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: railRef, offset: ['start center', 'end center'] })
  const railFill = useSpring(scrollYProgress, { stiffness: 200, damping: 34 })

  const copy = SHOWCASE_COPY[language] ?? SHOWCASE_COPY.en
  const landing = LANDING_COPY[language] ?? LANDING_COPY.en
  const screens = Object.fromEntries(
    [...landing.screens.start.items, ...landing.screens.items, ...landing.screens.customer.items].map((item) => [item.id, item]),
  )
  const homeHref = language === 'hi' ? '/?lang=hi' : '/'
  const downloadHref = `${homeHref}#contact`

  useEffect(() => {
    if (!hydrated) return
    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.lang = language
    try {
      window.localStorage.setItem('sm-theme', dark ? 'dark' : 'light')
      window.localStorage.setItem('sm-lang', language)
    } catch { /* storage unavailable */ }
  }, [dark, language, hydrated])

  // The stop crossing the middle of the viewport drives the large phone.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.dataset.screen)
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    document.querySelectorAll('[data-screen]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [role])

  const chooseRole = (next) => {
    setRole(next)
    const url = new URL(window.location.href)
    if (next === 'customer') url.searchParams.set('role', next)
    else url.searchParams.delete('role')
    window.history.replaceState(null, '', url)
    const tour = document.getElementById('tour')
    if (tour.getBoundingClientRect().top < 0) tour.scrollIntoView()
  }

  return (
    <div id="top" className="min-h-dvh overflow-x-clip text-foreground">
      <Header
        homeHref={homeHref}
        activeSection="app"
        language={language}
        onLanguageChange={setLanguage}
        dark={dark}
        onToggleDark={() => setDarkChoice(!dark)}
      />

      <main id="main-content" tabIndex={-1}>
        <section className="overflow-hidden bg-brand-navy-dark pt-32 pb-14 text-white sm:pt-40 sm:pb-20">
          <div className="page-container grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <motion.div initial={reduce ? false : { opacity: 0.3, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={ENTER} className="space-y-6">
              <h1 className="max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-6xl sm:leading-[1.05]">{copy.title}</h1>
              <p className="max-w-xl text-base leading-7 text-white/80 sm:text-lg">{copy.lead}</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="min-h-11 bg-brand-orange-dark text-white hover:bg-brand-orange-dark/90">
                  <a href="#tour">{copy.start}</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="glass-night min-h-11 text-white hover:text-white">
                  <a href={downloadHref}>{copy.getApp}</a>
                </Button>
              </div>
            </motion.div>

            <div className="relative hidden h-[26rem] items-center justify-center lg:flex" aria-hidden="true">
              <div className="absolute size-80 rounded-full bg-brand-orange/30 blur-3xl" />
              {HERO[role].map((id, index) => (
                <motion.div
                  key={index}
                  className="absolute w-44"
                  style={{ zIndex: index === 1 ? 2 : 1 }}
                  initial={reduce ? false : { x: '0%', rotate: 0, scale: 0.8, y: 40 }}
                  animate={{ ...FAN[index], y: 0 }}
                  whileHover={reduce ? undefined : { y: -14 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18, delay: index * 0.08 }}
                >
                  <PhoneFrame src={src(id)} alt={screens[id].title} eager />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <div id="tour" aria-label={copy.stopsLabel} role="region" className="page-container scroll-mt-20">
          <div className="sticky top-[5.25rem] z-30 flex justify-center pt-4">
            <Segmented
              label={copy.roleLabel}
              options={Object.keys(TOURS).map((key) => ({ value: key, label: copy.roles[key] }))}
              value={role}
              onChange={chooseRole}
              className="glass-bar"
              buttonClassName="px-5 sm:px-8 sm:text-base"
              lightClassName="bg-brand-orange-dark"
            />
          </div>

          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            <div ref={railRef} className="relative py-10 lg:pb-[20dvh]">
              <div className="absolute top-10 bottom-10 left-[7px] w-0.5 bg-border lg:bottom-[20dvh]" aria-hidden="true">
                <motion.div className="size-full origin-top bg-brand-orange" style={{ scaleY: railFill }} />
              </div>
              {chapters.map((chapter) => (
                <section key={`${role}-${chapter.id}`} aria-labelledby={`chapter-${chapter.id}`} className="pb-6">
                  <h2 id={`chapter-${chapter.id}`} className="pb-4 pl-10 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {copy.chapters[chapter.id]}
                  </h2>
                  <ol>
                    {chapter.screens.map((id) => (
                      <li key={id} data-screen={id} className="relative pb-8 pl-10 lg:flex lg:min-h-[38dvh] lg:flex-col lg:justify-center lg:pb-0">
                        <span
                          aria-hidden="true"
                          className={cn(
                            'absolute top-6 left-0 size-4 rounded-full border-[3px] border-brand-orange transition-[scale,translate,background-color] duration-300 ease-glass motion-reduce:transition-none lg:top-1/2 lg:-translate-y-1/2',
                            active === id ? 'scale-150 bg-brand-orange' : 'bg-background',
                          )}
                        />
                        <motion.div
                          initial={reduce ? false : { opacity: 0.35, x: 40 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={ENTER}
                        >
                          <div className={cn('rounded-3xl border border-transparent p-5 transition-[opacity] duration-500 ease-glass', active === id ? 'glass' : 'lg:opacity-55')}>
                            <h3 className="font-display text-xl font-bold sm:text-2xl">{plain(screens[id].title)}</h3>
                            <p className="mt-2 max-w-md text-base leading-7 text-muted-foreground">{screens[id].description}</p>
                          </div>
                          <PhoneFrame src={src(id)} alt={screens[id].title} className="mx-auto mt-5 w-full max-w-64 lg:hidden" />
                        </motion.div>
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>

            <div aria-hidden="true" className="hidden lg:block">
              <div className="sticky top-36 flex h-[calc(100dvh-9rem)] flex-col items-center justify-center gap-4">
                <div className="relative w-[min(20rem,calc((100dvh-15rem)*0.47))]">
                  <div className="absolute inset-0 scale-125 rounded-full bg-brand-orange/20 blur-3xl" />
                  <div className="relative">
                    <PhoneStack key={role} active={activeIndex} screens={ids.map((id) => ({ src: src(id), alt: '' }))} />
                  </div>
                </div>
                <p className="text-sm font-semibold tabular-nums text-muted-foreground">
                  {activeIndex + 1} / {ids.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        <section className="bg-brand-navy py-14 text-center text-white">
          <div className="page-container flex flex-col items-center gap-4">
            <h2 className="font-display text-2xl font-extrabold sm:text-4xl">{copy.closingTitle}</h2>
            <p className="max-w-xl text-white/80">{copy.closingBody}</p>
            <Button asChild size="lg" className="min-h-11 bg-brand-orange-dark text-white hover:bg-brand-orange-dark/90">
              <a href={downloadHref}>{copy.getApp}</a>
            </Button>
          </div>
        </section>
      </main>

      <Footer copy={landing} language={language} isSubpage />
    </div>
  )
}

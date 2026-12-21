import { useEffect, useRef, useState } from 'react'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const NAV_COPY = {
  en: {
    skipToContent: 'Skip to main content',
    homeAriaLabel: 'Supply Marg home',
    navAriaLabel: 'Primary navigation',
    mobileNavAriaLabel: 'Mobile navigation',
    languageGroupAriaLabel: 'Select language',
    openMenuLabel: 'Open menu',
    closeMenuLabel: 'Close menu',
    switchToDarkLabel: 'Switch to dark mode',
    switchToLightLabel: 'Switch to light mode',
    getApp: 'Get the app',
    links: [
      { id: 'features', href: '#features', label: 'Features' },
      { id: 'how', href: '#how', label: 'How it works' },
      { id: 'pricing', href: '#pricing', label: 'Pricing' },
      { id: 'faq', href: '#faq', label: 'FAQ' },
    ],
  },
  hi: {
    skipToContent: 'मुख्य सामग्री पर जाएँ',
    homeAriaLabel: 'सप्लाई मार्ग — होम',
    navAriaLabel: 'मुख्य नेविगेशन',
    mobileNavAriaLabel: 'मोबाइल नेविगेशन',
    languageGroupAriaLabel: 'भाषा चुनें',
    openMenuLabel: 'मेनू खोलें',
    closeMenuLabel: 'मेनू बंद करें',
    switchToDarkLabel: 'डार्क मोड चालू करें',
    switchToLightLabel: 'लाइट मोड चालू करें',
    getApp: 'ऐप डाउनलोड करें',
    links: [
      { id: 'features', href: '#features', label: 'विशेषताएँ' },
      { id: 'how', href: '#how', label: 'कैसे काम करता है' },
      { id: 'pricing', href: '#pricing', label: 'प्लान व कीमत' },
      { id: 'faq', href: '#faq', label: 'सवाल-जवाब' },
    ],
  },
}

const focusRing =
  'outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

export function Header({ language = 'en', onLanguageChange, dark = false, onToggleDark, activeSection = '', role = 'supplier' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuToggleRef = useRef(null)
  const copy = NAV_COPY[language] ?? NAV_COPY.en
  const visibleLinks = copy.links.filter((link) => role === 'supplier' || (link.id !== 'features' && link.id !== 'pricing'))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuToggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-md transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none',
        scrolled ? 'border-border shadow-brand' : 'border-transparent',
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        {copy.skipToContent}
      </a>

      <div className="page-container flex h-16 items-center justify-between gap-4 sm:h-[72px] lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
        <a
          href="#top"
          onClick={closeMenu}
          aria-label={copy.homeAriaLabel}
          className={cn('inline-flex shrink-0 items-center rounded-md py-1 transition-opacity hover:opacity-90', focusRing)}
        >
          <span className="inline-flex items-center rounded-lg bg-white px-2 py-1 ring-1 ring-border/70 dark:ring-border">
            <img src="/logo.svg" alt="Supply Marg — Deliver Ease" width="120" height="40" className="h-9 w-auto object-contain sm:h-10" />
          </span>
        </a>

        <nav aria-label={copy.navAriaLabel} className="hidden items-center gap-1 lg:flex">
          {visibleLinks.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors xl:px-3.5',
                  focusRing,
                  isActive ? 'bg-secondary font-semibold text-foreground' : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                )}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center justify-end gap-2">
          <div role="group" aria-label={copy.languageGroupAriaLabel} className="inline-flex rounded-full border border-border bg-card p-0.5 text-xs font-semibold">
            {['en', 'hi'].map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={language === code}
                onClick={() => language !== code && onLanguageChange?.(code)}
                className={cn(
                  'min-h-8 rounded-full px-2.5 transition-colors sm:px-3',
                  focusRing,
                  language === code ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {code === 'en' ? 'EN' : 'हिन्दी'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={dark ? copy.switchToLightLabel : copy.switchToDarkLabel}
            className={cn('inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground hover:bg-secondary', focusRing)}
          >
            {dark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
          </button>

          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#download">
              <Download className="size-4" aria-hidden="true" />
              {copy.getApp}
            </a>
          </Button>

          <button
            ref={menuToggleRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? copy.closeMenuLabel : copy.openMenuLabel}
            className={cn('inline-flex size-9 items-center justify-center rounded-md border border-border bg-card text-foreground lg:hidden', focusRing)}
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label={copy.mobileNavAriaLabel}
          className="page-container border-t border-border bg-background pb-5 pt-3 lg:hidden"
        >
          <ul className="grid gap-1">
            {visibleLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className={cn('block rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-secondary', focusRing)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

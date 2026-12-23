import { useEffect, useRef, useState } from 'react'
import { Download, Globe, Menu, Moon, Sun, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const NAV_COPY = {
  en: {
    skipToContent: 'Skip to main content',
    homeAriaLabel: 'Supply Marg — Home',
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
      { id: 'contact', href: '#contact', label: 'Contact' },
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
      { id: 'contact', href: '#contact', label: 'संपर्क करें' },
    ],
  },
}

export function Header({
  language = 'en',
  onLanguageChange,
  dark = false,
  onToggleDark,
  activeSection = '',
  className,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuToggleRef = useRef(null)
  const copy = NAV_COPY[language] ?? NAV_COPY.en

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        // Keep keyboard focus on the menu button instead of losing it when the drawer unmounts.
        menuToggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const handleLanguageSelect = (nextLanguage) => {
    if (nextLanguage !== language && onLanguageChange) {
      onLanguageChange(nextLanguage)
    }
  }

  const handleNavClick = () => {
    setMenuOpen(false)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 w-full border-t-[3px] border-t-brand-orange border-b transition-[background-color,border-color,box-shadow] duration-200 ease-out motion-reduce:transition-none',
        scrolled
          ? 'border-b-border bg-background/98 shadow-[0_8px_28px_-8px_rgba(4,41,90,0.2)] backdrop-blur-xl dark:bg-card/98 dark:shadow-[0_10px_30px_-8px_rgba(0,0,0,0.65)]'
          : 'border-b-border/60 bg-background/92 backdrop-blur-md',
        className,
      )}
    >
      {/* Keyboard skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
      >
        {copy.skipToContent}
      </a>

      {/* Shared page container keeps header edges locked to main content across all viewports */}
      <div className="page-container flex h-16 items-center justify-between gap-4 sm:h-[72px] lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-6">
        {/* Left: Brand Logo */}
        <div className="flex min-w-0 items-center justify-start">
          <a
            href="#top"
            onClick={handleNavClick}
            aria-label={copy.homeAriaLabel}
            className="inline-flex shrink-0 items-center rounded-md py-1 outline-none transition-opacity duration-150 ease-out hover:opacity-90 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span className="inline-flex items-center rounded-md bg-white px-2 py-1 dark:border dark:border-border/80 dark:shadow-xs">
              <img
                src="/logo.svg"
                alt="Supply Marg — Deliver Ease"
                className="h-9 w-auto object-contain sm:h-10 lg:h-[42px]"
              />
            </span>
          </a>
        </div>

        {/* Center: Desktop Primary Navigation */}
        <nav
          aria-label={copy.navAriaLabel}
          className="hidden items-center justify-center gap-0.5 lg:flex xl:gap-1"
        >
          {copy.links.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium outline-none transition-colors duration-150 ease-out motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background xl:px-3.5',
                  isActive
                    ? 'bg-primary font-semibold text-primary-foreground shadow-brand'
                    : 'text-foreground/80 hover:bg-secondary hover:text-foreground',
                )}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Right: Desktop Actions */}
        <div className="hidden items-center justify-end gap-2.5 lg:flex">
          {/* English / हिन्दी Language Toggle */}
          <div
            role="group"
            aria-label={copy.languageGroupAriaLabel}
            className="inline-flex h-9 items-center rounded-md border border-border bg-muted/80 p-0.5"
          >
            <span className="pl-2 pr-1 text-muted-foreground" aria-hidden="true">
              <Globe className="size-3.5" />
            </span>
            <button
              type="button"
              lang="en"
              aria-pressed={language === 'en'}
              onClick={() => handleLanguageSelect('en')}
              className={cn(
                'h-full cursor-pointer whitespace-nowrap rounded-[4px] px-2.5 text-xs font-semibold outline-none transition-colors duration-150 ease-out motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-muted',
                language === 'en'
                  ? 'bg-background text-foreground shadow-brand'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              EN
            </button>
            <button
              type="button"
              lang="hi"
              aria-pressed={language === 'hi'}
              onClick={() => handleLanguageSelect('hi')}
              className={cn(
                'h-full cursor-pointer whitespace-nowrap rounded-[4px] px-2.5 text-xs font-semibold outline-none transition-colors duration-150 ease-out motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-muted',
                language === 'hi'
                  ? 'bg-background text-foreground shadow-brand'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              हिन्दी
            </button>
          </div>

          {/* Theme Toggle */}
          {onToggleDark && (
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={onToggleDark}
              aria-label={dark ? copy.switchToLightLabel : copy.switchToDarkLabel}
              className="size-9 shrink-0 transition-colors duration-150 ease-out motion-reduce:transition-none"
            >
              {dark ? (
                <Sun className="size-4 text-brand-orange-light" />
              ) : (
                <Moon className="size-4 text-brand-navy" />
              )}
            </Button>
          )}

          {/* Subtle vertical divider before primary CTA */}
          <span className="h-5 w-px bg-border" aria-hidden="true" />

          {/* Primary CTA: Get the app (#C44708 orange-dark passes AA 4.9:1 with white) */}
          <Button
            asChild
            size="default"
            className="h-9 shrink-0 bg-brand-orange-dark px-4 text-white shadow-brand hover:bg-brand-orange-dark/90 transition-colors duration-150 ease-out motion-reduce:transition-none"
          >
            <a href="#download">
              <Download className="size-4" aria-hidden="true" />
              <span>{copy.getApp}</span>
            </a>
          </Button>
        </div>

        {/* Mobile / Tablet Compact Controls (min 44x44px touch targets) */}
        <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleLanguageSelect(language === 'en' ? 'hi' : 'en')}
            lang={language === 'en' ? 'hi' : 'en'}
            aria-label={language === 'en' ? 'हिन्दी में बदलें' : 'Switch to English'}
            className="min-h-11 min-w-11 gap-1.5 px-3 text-xs font-semibold"
          >
            <Globe className="size-4" aria-hidden="true" />
            <span>{language === 'en' ? 'हिन्दी' : 'EN'}</span>
          </Button>

          {onToggleDark && (
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={onToggleDark}
              aria-label={dark ? copy.switchToLightLabel : copy.switchToDarkLabel}
              className="size-11"
            >
              {dark ? (
                <Sun className="size-5 text-brand-orange-light" />
              ) : (
                <Moon className="size-5 text-brand-navy" />
              )}
            </Button>
          )}

          <Button
            type="button"
            variant="outline"
            size="icon"
            ref={menuToggleRef}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? 'mobile-nav-menu' : undefined}
            aria-label={menuOpen ? copy.closeMenuLabel : copy.openMenuLabel}
            className="size-11"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-border bg-background lg:hidden"
        >
          <nav
            aria-label={copy.mobileNavAriaLabel}
            className="page-container space-y-1 py-3"
          >
            {copy.links.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleNavClick}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'flex min-h-11 items-center rounded-md px-3 text-base font-medium outline-none transition-colors duration-150 ease-out motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                    isActive
                      ? 'bg-secondary font-semibold text-foreground'
                      : 'text-foreground hover:bg-secondary',
                  )}
                >
                  {link.label}
                </a>
              )
            })}

            <div className="pt-3 pb-1">
              <Button
                asChild
                size="lg"
                className="w-full bg-brand-orange-dark text-white hover:bg-brand-orange-dark/90"
              >
                <a href="#download" onClick={handleNavClick}>
                  <Download className="size-5" aria-hidden="true" />
                  <span>{copy.getApp}</span>
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header

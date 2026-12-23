import { Segmented } from '@/components/ui/segmented'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ENTER, STAGGER } from '@/lib/motion'
import { ArrowRight, Globe, Menu, Moon, Sun, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/Logo'
import { Glass } from '@/components/ui/glass'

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
    getApp: 'Get early access',
    links: [
      { id: 'how', href: '#how', label: 'How it works' },
      { id: 'features', href: '#features', label: 'Features' },
      { id: 'app', page: '/app', label: 'App tour' },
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
    getApp: 'पहले एक्सेस पाएँ',
    links: [
      { id: 'how', href: '#how', label: 'कैसे काम करता है' },
      { id: 'features', href: '#features', label: 'विशेषताएँ' },
      { id: 'app', page: '/app', label: 'ऐप टूर' },
      { id: 'faq', href: '#faq', label: 'सवाल-जवाब' },
      { id: 'contact', href: '#contact', label: 'संपर्क करें' },
    ],
  },
}

export function Header({
  homeHref = '',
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
  const reduce = useReducedMotion()
  const copy = NAV_COPY[language] ?? NAV_COPY.en
  // Sections live on the home page; `page` links are pages of their own.
  const links = copy.links.map((link) => ({
    ...link,
    href: link.page ? `${link.page}${language === 'hi' ? '?lang=hi' : ''}` : `${homeHref}${link.href}`,
  }))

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

  const itemMotion = (index) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, x: 24 },
          animate: { opacity: 1, x: 0 },
          transition: { ...ENTER, duration: 0.45, delay: 0.05 + index * STAGGER * 0.6 },
        }

  return (
    <header className={cn('fixed inset-x-0 top-0 z-40 w-full', className)}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
      >
        {copy.skipToContent}
      </a>

      <div className="page-container flex h-16 items-center sm:h-[72px]">
        <Glass
          className={cn(
            'glass-bar flex h-14 w-full items-center justify-between gap-4 rounded-full px-[5px] sm:h-[60px] sm:px-[7px] xl:px-[9px] xl:grid xl:grid-cols-[1fr_auto_1fr] xl:gap-3 2xl:gap-6',
            scrolled && 'shadow-[0_12px_30px_-12px_rgb(4_41_90/0.35)]',
          )}
        >
        <div className="flex min-w-0 items-center justify-start">
          <a
            href={homeHref || '#top'}
            onClick={handleNavClick}
            aria-label={copy.homeAriaLabel}
            className="inline-flex shrink-0 items-center rounded-md py-1 outline-none transition-opacity duration-150 ease-out hover:opacity-90 motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Logo className="h-10 px-2 sm:h-11" />
          </a>
        </div>

        <nav
          aria-label={copy.navAriaLabel}
          className="hidden items-center justify-center gap-0.5 xl:flex xl:gap-1"
        >
          {links.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'whitespace-nowrap rounded-full px-2.5 py-1.5 text-[0.875rem] font-medium outline-none transition-colors duration-150 ease-out motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background 2xl:px-3.5',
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

        <div className="hidden items-center justify-end gap-2.5 xl:flex">
          <Segmented
            label={copy.languageGroupAriaLabel}
            options={[{ value: 'en', label: 'EN', lang: 'en' }, { value: 'hi', label: 'हिन्दी', lang: 'hi' }]}
            value={language}
            onChange={handleLanguageSelect}
            className="h-10 shrink-0"
            buttonClassName="min-h-8 px-3 text-xs"
          >
            <Globe className="mx-2 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          </Segmented>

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

          <span className="h-5 w-px bg-border" aria-hidden="true" />

          <Button
            asChild
            size="default"
            className="h-9 shrink-0 bg-brand-orange-dark px-4 text-white shadow-brand hover:bg-brand-orange-dark/90 transition-colors duration-150 ease-out motion-reduce:transition-none"
          >
            <a href={`${homeHref}#contact`}>
              <ArrowRight className="size-4" aria-hidden="true" />
              <span>{copy.getApp}</span>
            </a>
          </Button>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 xl:hidden">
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
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'open'}
                initial={reduce ? false : { rotate: -90, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { rotate: 90, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </motion.span>
            </AnimatePresence>
          </Button>
        </div>
        </Glass>
      </div>

      <AnimatePresence>
        {menuOpen && (
          // Tapping anywhere outside closes the menu.
          <motion.div
            key="scrim"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 -z-10 bg-brand-navy-dark/55 xl:hidden"
          />
        )}
        {menuOpen && (
        <motion.div
          key="menu"
          id="mobile-nav-menu"
          exit={{ opacity: 1, transition: { duration: 0.18 } }}
          className="page-container pt-2 xl:hidden"
        >
          <motion.nav
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.95, transition: { duration: 0.18 } }}
            transition={{ ...ENTER, duration: 0.45 }}
            style={{ transformOrigin: 'top right' }}
            aria-label={copy.mobileNavAriaLabel}
            className="glass glass-bar max-h-[calc(100dvh-var(--header-h)-1rem)] space-y-1 overflow-y-auto rounded-3xl p-3"
          >
            {links.map((link, index) => {
              const isActive = activeSection === link.id
              return (
                <motion.a
                  {...itemMotion(index)}
                  key={link.id}
                  href={link.href}
                  onClick={handleNavClick}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'flex min-h-12 items-center rounded-2xl px-4 active:bg-secondary text-base font-medium outline-none transition-colors duration-150 ease-out motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                    isActive
                      ? 'bg-secondary font-semibold text-foreground'
                      : 'text-foreground hover:bg-secondary',
                  )}
                >
                  {link.label}
                </motion.a>
              )
            })}

            <motion.div {...itemMotion(links.length)} className="pt-3 pb-1">
              <Button
                asChild
                size="lg"
                className="w-full bg-brand-orange-dark text-white hover:bg-brand-orange-dark/90"
              >
                <a href={`${homeHref}#contact`} onClick={handleNavClick}>
                  <ArrowRight className="size-5" aria-hidden="true" />
                  <span>{copy.getApp}</span>
                </a>
              </Button>
            </motion.div>
          </motion.nav>
        </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header

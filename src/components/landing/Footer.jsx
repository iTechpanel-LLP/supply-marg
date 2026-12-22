import { Separator } from '@/components/ui/separator'

const PRODUCT_LINKS = {
  en: [
    { href: '#features', label: 'Features' },
    { href: '#suppliers', label: 'For Suppliers' },
    { href: '#customers', label: 'Find a Supplier' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#download', label: 'Get the app' },
  ],
  hi: [
    { href: '#features', label: 'विशेषताएँ' },
    { href: '#suppliers', label: 'सप्लायर्स के लिए' },
    { href: '#customers', label: 'सप्लायर खोजें' },
    { href: '#pricing', label: 'प्लान व कीमत' },
    { href: '#download', label: 'ऐप डाउनलोड करें' },
  ],
}

export function Footer({ copy, language, isSubpage = false }) {
  const { footer } = copy
  const productLinks = PRODUCT_LINKS[language] ?? PRODUCT_LINKS.en
  const legalHref = (path) => (language === 'hi' ? `${path}?lang=hi` : path)
  const homeAnchor = (hash) => {
    if (!isSubpage) return hash
    return language === 'hi' ? `/?lang=hi${hash}` : `/${hash}`
  }
  const logoHref = isSubpage ? (language === 'hi' ? '/?lang=hi' : '/') : '#top'

  return (
    <footer className="border-t border-border bg-brand-navy text-white dark:bg-card dark:text-foreground">
      <div className="page-container py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={logoHref}
              className="inline-flex items-center rounded-md bg-white px-2.5 py-1.5 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
            >
              <img
                src="/logo.svg"
                alt="Supply Marg — Deliver Ease"
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-white/80 dark:text-muted-foreground">
              {footer.description}
            </p>
            <div className="flex items-center gap-2 pt-1" aria-hidden="true">
              <span className="h-1 w-8 rounded-full bg-white/80 dark:bg-foreground/70" />
              <span className="h-1 w-3 rounded-full bg-brand-orange" />
              <span className="font-display text-sm font-semibold text-white/85 dark:text-muted-foreground">
                {footer.tagline}
              </span>
            </div>
          </div>

          {/* Product Links */}
          <nav aria-label={footer.productHeading} className="space-y-3 lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white dark:text-foreground">
              {footer.productHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80 dark:text-muted-foreground">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={homeAnchor(link.href)}
                    className="rounded-sm outline-none transition-colors duration-150 ease-out hover:text-white motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy dark:hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support & Legal Links */}
          <nav aria-label={footer.supportHeading} className="space-y-3 lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white dark:text-foreground">
              {footer.supportHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80 dark:text-muted-foreground">
              <li>
                <a
                  href={legalHref('/privacy')}
                  className="rounded-sm outline-none transition-colors duration-150 ease-out hover:text-white motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {footer.privacy}
                </a>
              </li>
              <li>
                <a
                  href={legalHref('/terms')}
                  className="rounded-sm outline-none transition-colors duration-150 ease-out hover:text-white motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {footer.terms}
                </a>
              </li>
              <li>
                <a
                  href={legalHref('/account-deletion')}
                  className="rounded-sm outline-none transition-colors duration-150 ease-out hover:text-white motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {footer.accountDeletion}
                </a>
              </li>
              <li>
                <a
                  href={homeAnchor('#contact')}
                  className="rounded-sm outline-none transition-colors duration-150 ease-out hover:text-white motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {footer.support}
                </a>
              </li>
            </ul>
          </nav>

          {/* Connect / Socials */}
          <div className="space-y-3 lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white dark:text-foreground">
              {footer.contactHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80 dark:text-muted-foreground">
              <li>
                <a
                  href="mailto:support@supplymarg.com"
                  className="rounded-sm outline-none transition-colors duration-150 ease-out hover:text-white motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  support@supplymarg.com
                </a>
              </li>
              {/* Social channels are not live yet: show them as plain text, not links to the form. */}
              <li className="text-white/60 dark:text-muted-foreground">Instagram <span className="text-xs">({footer.socialSoon})</span></li>
              <li className="text-white/60 dark:text-muted-foreground">YouTube <span className="text-xs">({footer.socialSoon})</span></li>
              <li className="text-white/60 dark:text-muted-foreground">WhatsApp <span className="text-xs">({footer.socialSoon})</span></li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-white/15 dark:bg-border" />

        <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-white/75 sm:flex-row sm:text-left dark:text-muted-foreground">
          <p>{footer.copyright}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <a href={legalHref('/privacy')} className="hover:text-white dark:hover:text-foreground">
              {footer.privacy}
            </a>
            <a href={legalHref('/terms')} className="hover:text-white dark:hover:text-foreground">
              {footer.terms}
            </a>
            <a href={legalHref('/account-deletion')} className="hover:text-white dark:hover:text-foreground">
              {footer.accountDeletion}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}


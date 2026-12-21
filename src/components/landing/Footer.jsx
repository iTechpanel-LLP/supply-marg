const SUPPORT_EMAIL = 'support@supplymarg.com'

export function Footer({ copy, language = 'en', isSubpage = false }) {
  const f = copy.footer
  const legalHref = (path) => (language === 'hi' ? `${path}?lang=hi` : path)
  const homeAnchor = (hash) => {
    if (!isSubpage) return hash
    return language === 'hi' ? `/?lang=hi${hash}` : `/${hash}`
  }
  const logoHref = isSubpage ? (language === 'hi' ? '/?lang=hi' : '/') : '#top'
  const linkClass = 'block text-sm text-primary-foreground/70 transition-colors hover:text-white'

  return (
    <footer className="bg-brand-navy-dark text-primary-foreground/80">
      <div className="page-container py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <a href={logoHref} className="inline-flex items-center rounded-lg bg-white px-2 py-1">
              <img src="/logo.svg" alt="Supply Marg" width="120" height="40" className="h-9 w-auto object-contain" />
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/70">{f.description}</p>
          </div>

          <nav aria-label={f.productHeading}>
            <h2 className="mb-4 font-display text-sm font-bold text-white">{f.productHeading}</h2>
            <ul className="space-y-2.5">
              <li><a href={homeAnchor('#features')} className={linkClass}>{copy.features.heading}</a></li>
              <li><a href={homeAnchor('#how')} className={linkClass}>{copy.howItWorks.heading}</a></li>
              <li><a href={homeAnchor('#pricing')} className={linkClass}>{copy.pricing.heading}</a></li>
              <li><a href={homeAnchor('#faq')} className={linkClass}>{copy.faq.heading}</a></li>
              <li><a href={homeAnchor('#download')} className={linkClass}>{copy.download.heading}</a></li>
            </ul>
          </nav>

          <nav aria-label={f.supportHeading}>
            <h2 className="mb-4 font-display text-sm font-bold text-white">{f.supportHeading}</h2>
            <ul className="space-y-2.5">
              <li><a href={legalHref('/privacy')} className={linkClass}>{f.privacy}</a></li>
              <li><a href={legalHref('/terms')} className={linkClass}>{f.terms}</a></li>
              <li><a href={legalHref('/account-deletion')} className={linkClass}>{f.accountDeletion}</a></li>
              <li><a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>{f.support}</a></li>
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 font-display text-sm font-bold text-white">{f.contactHeading}</h2>
            <ul className="space-y-2.5">
              <li><a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>{SUPPORT_EMAIL}</a></li>
            </ul>
            <p className="mt-4 text-xs text-primary-foreground/50">{f.socialSoon}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-primary-foreground/50 sm:flex-row sm:justify-between">
          <span>{f.copyright}</span>
          <span>{f.tagline}</span>
        </div>
      </div>
    </footer>
  )
}

import { ADDRESSES, BUSINESS, telHref } from '@/lib/business'
import { Logo } from '@/components/Logo'
import { ArrowUp, ArrowRight, Mail } from 'lucide-react'

const PRODUCT_LINKS = {
  en: [
    { href: '#how', label: 'How it works' },
    { href: '#features', label: 'Features' },
    { href: '#contact', label: 'Get early access' },
  ],
  hi: [
    { href: '#how', label: 'यह कैसे काम करता है' },
    { href: '#features', label: 'विशेषताएँ' },
    { href: '#contact', label: 'पहले एक्सेस पाएँ' },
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

  const supportLinks = [
    { path: '/privacy', label: footer.privacy },
    { path: '/terms', label: footer.terms },
    { path: '/refund', label: footer.refund },
    { path: '/account-deletion', label: footer.accountDeletion },
    { path: '/support', label: footer.support },
  ]

  return (
    <footer className="bg-night text-white">
      <div className="page-container pt-14 pb-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <a href={logoHref} className="inline-flex items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-white">
              <Logo onNight className="h-16" />
            </a>
            <p className="max-w-sm text-base leading-relaxed text-white/80">{footer.description}</p>
            <address className="max-w-sm space-y-3 text-sm leading-relaxed text-white/80 not-italic">
              {ADDRESSES.map((place) => (
                <p key={place.en}>
                  <span className="block font-semibold text-white">{place[language] ?? place.en}</span>
                  {place.value}
                </p>
              ))}
              <p className="flex flex-wrap gap-x-5">
                {BUSINESS.phone && <a href={telHref(BUSINESS.phone)} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{BUSINESS.phone}</a>}
                {BUSINESS.email && <a href={`mailto:${BUSINESS.email}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{BUSINESS.email}</a>}
              </p>
            </address>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={homeAnchor('#contact')}
                className="glass-solid glass-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-orange-dark px-6 text-sm font-semibold text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                <ArrowRight className="size-4" aria-hidden="true" />
                {productLinks.at(-1).label}
              </a>
              <a
                href="mailto:support@supplymarg.com"
                className="glass glass-night glass-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                <Mail className="size-4" aria-hidden="true" />
                support@supplymarg.com
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:col-span-7 lg:gap-x-10">
            <nav aria-label={footer.productHeading}>
              <h3 className="font-display text-base font-bold">{footer.productHeading}</h3>
              <ul className="mt-3 text-[15px] text-white/75">
                {productLinks.map((item) => (
                  <li key={item.href}>
                    <a href={homeAnchor(item.href)} className="inline-flex min-h-11 items-center rounded-sm outline-none transition-[color,translate] duration-200 ease-glass hover:translate-x-1 hover:text-white focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none motion-reduce:hover:translate-x-0">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={footer.supportHeading}>
              <h3 className="font-display text-base font-bold">{footer.supportHeading}</h3>
              <ul className="mt-3 text-[15px] text-white/75">
                {supportLinks.map((item) => (
                  <li key={item.path}>
                    <a href={legalHref(item.path)} className="inline-flex min-h-11 items-center rounded-sm outline-none transition-[color,translate] duration-200 ease-glass hover:translate-x-1 hover:text-white focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none motion-reduce:hover:translate-x-0">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center gap-4 border-t border-white/15 pt-6 text-center text-sm text-white/75 sm:flex-row sm:justify-between sm:text-left">
          <p>{footer.copyright}</p>
          <a href="#main-content" aria-label={language === 'hi' ? 'ऊपर जाएँ' : 'Back to top'} className="glass glass-night glass-press inline-flex size-11 shrink-0 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none">
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

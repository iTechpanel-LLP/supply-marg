import { ArrowRight, ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '@/components/Logo'
import { BUSINESS, telHref } from '@/lib/business'

const TEXT = {
  en: {
    how: 'How it works',
    features: 'Features',
    tour: 'App tour',
    access: 'Get early access',
    contact: 'Contact',
    office: 'Operating office',
    about: 'About us',
    pricing: 'Pricing',
    refund: 'Refund & Cancellation',
    shipping: 'Shipping & Delivery',
    contactUs: 'Contact us',
    bannerTitle: 'Ready to leave the notebook?',
    bannerBody: 'Leave your details and our team will contact you.',
    top: 'Back to top',
  },
  hi: {
    how: 'यह कैसे काम करता है',
    features: 'विशेषताएँ',
    tour: 'ऐप टूर',
    access: 'पहले एक्सेस पाएँ',
    contact: 'संपर्क करें',
    office: 'संचालन कार्यालय',
    about: 'हमारे बारे में',
    pricing: 'कीमतें',
    refund: 'रिफ़ंड और रद्दीकरण',
    shipping: 'शिपिंग और डिलीवरी',
    contactUs: 'संपर्क करें',
    bannerTitle: 'रजिस्टर छोड़ने को तैयार हैं?',
    bannerBody: 'अपनी जानकारी दें, हमारी टीम आपसे संपर्क करेगी।',
    top: 'ऊपर जाएँ',
  },
}

const SUPPORT_EMAIL = 'support@supplymarg.com'

const FOCUS = 'rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-white'
const LINK = `${FOCUS} inline-flex min-h-10 items-center transition-[color,translate] duration-200 ease-glass hover:translate-x-1 hover:text-white motion-reduce:transition-none motion-reduce:hover:translate-x-0`

function LinkColumn({ heading, links, className }) {
  return (
    <nav aria-label={heading} className={className}>
      <h3 className="text-sm font-bold text-brand-orange-light">{heading}</h3>
      <ul className="mt-3 text-[15px] text-white/75">
        {links.map((item) => (
          <li key={item.href}>
            <a href={item.href} className={LINK}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function ContactRow({ icon: Icon, children }) {
  return (
    <li className="flex gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
        <Icon className="size-4 text-brand-orange-light" aria-hidden="true" />
      </span>
      <div className="flex min-h-10 min-w-0 flex-col justify-center">{children}</div>
    </li>
  )
}

export function Footer({ copy, language, isSubpage = false }) {
  const { footer } = copy
  const text = TEXT[language] ?? TEXT.en
  const hindi = language === 'hi'
  const withLang = (path) => (hindi ? `${path}?lang=hi` : path)
  const homeAnchor = (hash) => (isSubpage ? `${hindi ? '/?lang=hi' : '/'}${hash}` : hash)

  const productLinks = [
    { href: homeAnchor('#how'), label: text.how },
    { href: homeAnchor('#features'), label: text.features },
    { href: '/app', label: text.tour },
    { href: withLang('/pricing'), label: text.pricing },
    { href: withLang('/about'), label: text.about },
    { href: homeAnchor('#contact'), label: text.access },
  ]
  const supportLinks = [
    { href: withLang('/privacy'), label: footer.privacy },
    { href: withLang('/terms'), label: footer.terms },
    { href: withLang('/refund'), label: text.refund },
    { href: withLang('/shipping'), label: text.shipping },
    { href: withLang('/contact'), label: text.contactUs },
    { href: withLang('/account-deletion'), label: footer.accountDeletion },
    { href: withLang('/support'), label: footer.support },
  ]

  return (
    <footer className="bg-night text-white">
      <div className="h-1 bg-gradient-to-r from-brand-navy-light via-brand-orange to-brand-orange-light" aria-hidden="true" />
      <div className="page-container pt-12 pb-8 sm:pt-16">
        {/* The home page already ends with the form, so only other pages get the invitation. */}
        {isSubpage && (
          <div className="glass glass-night mb-12 flex flex-col items-start justify-between gap-5 rounded-3xl p-6 sm:p-8 md:flex-row md:items-center">
            <div>
              <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{text.bannerTitle}</p>
              <p className="mt-2 text-base text-white/80">{text.bannerBody}</p>
            </div>
            <a
              href={homeAnchor('#contact')}
              className="glass-solid glass-press inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-brand-orange-dark px-6 text-sm font-semibold text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none md:w-auto"
            >
              {text.access}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        )}

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="col-span-2 space-y-4 lg:col-span-4">
            <a href={isSubpage ? (hindi ? '/?lang=hi' : '/') : '#top'} className={`${FOCUS} inline-flex`}>
              <Logo onNight className="h-16" />
            </a>
            <p className="max-w-sm text-base leading-relaxed text-white/80">{footer.description}</p>
          </div>

          <LinkColumn heading={footer.productHeading} links={productLinks} className="lg:col-span-2" />
          <LinkColumn heading={footer.supportHeading} links={supportLinks} className="lg:col-span-2" />

          <div className="col-span-2 lg:col-span-4">
            <h3 className="text-sm font-bold text-brand-orange-light">{text.contact}</h3>
            <ul className="mt-4 space-y-4 text-sm leading-relaxed text-white/80">
              <ContactRow icon={Mail}>
                <a href={`mailto:${SUPPORT_EMAIL}`} className={`${FOCUS} break-all underline-offset-4 hover:underline`}>{SUPPORT_EMAIL}</a>
              </ContactRow>
              {BUSINESS.phone && (
                <ContactRow icon={Phone}>
                  <a href={telHref(BUSINESS.phone)} className={`${FOCUS} underline-offset-4 hover:underline`}>{BUSINESS.phone}</a>
                </ContactRow>
              )}
              <ContactRow icon={MapPin}>
                <address className="not-italic">
                  <span className="block font-semibold text-white">{text.office}</span>
                  {BUSINESS.operatingAddress}
                </address>
              </ContactRow>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/75">
          <p>{footer.copyright}</p>
          <a href="#main-content" aria-label={text.top} className="glass glass-night glass-press inline-flex size-11 shrink-0 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none">
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

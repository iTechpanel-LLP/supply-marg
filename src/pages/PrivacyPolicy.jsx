import { useEffect } from 'react'
import {
  CheckCircle2,
  CreditCard,
  Globe,
  Home,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
  Trash2,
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

const LEGAL_NAV_LABELS = {
  '/privacy': { en: 'Privacy Policy', hi: 'गोपनीयता नीति' },
  '/terms': { en: 'Terms of Use', hi: 'उपयोग की शर्तें' },
  '/account-deletion': { en: 'Account deletion', hi: 'खाता हटाएँ' },
}

const TRUST_ICONS = [ShieldCheck, CreditCard, Trash2]

const POLICY_COPY = {
  en: {
    homeBtn: 'Home',
    homeLabel: 'Go to home page',
    navAria: 'Legal pages',
    jumpAria: 'Jump to section',
    switchTo: 'हिन्दी',
    switchLabel: 'Switch to Hindi',
    lightLabel: 'Switch to light mode',
    darkLabel: 'Switch to dark mode',
    eyebrow: 'Privacy & Data Protection',
    title: 'Privacy Policy',
    subtitle:
      'Clear, honest details on what Supply Marg collects, how we use and protect it, and the control you have over your account.',
    updated: 'Last updated: [add date before launch]',
    trustPills: ['We never sell data', 'Direct UPI payments', 'Delete account anytime'],
    draftBadge: 'Draft',
    draftNote:
      'Pending legal review. Complete items in [square brackets] before publishing.',
    ctaHeading: 'Questions about your privacy?',
    ctaBody: `Email our team at ${CONTACT_EMAIL}, go back to the home page, or manage account deletion.`,
    emailBtn: 'Email us',
    deleteBtn: 'Account deletion',
    sections: [
      {
        id: 'who-we-are',
        num: '01',
        heading: 'Who we are',
        body: [
          `Supply Marg is operated by ${OPERATOR} ("we"). This policy covers the Supply Marg app and website.`,
          `Questions or requests: ${CONTACT_EMAIL}. Grievance officer: [name, email, phone]. Registered address: [address].`,
        ],
      },
      {
        id: 'what-we-collect',
        num: '02',
        heading: 'What we collect',
        items: [
          'Account: mobile number (used for OTP sign-in), name, profile photo, and preferred language.',
          'Profile and delivery: email, address, optional alternate phone number, and map coordinates of your delivery location.',
          'Devices: device identifier, device name, app and OS version, push-notification token, and notification settings.',
          'Sign-in and security: OTP requests, session records (IP address, browser or app details), and failed sign-in attempts.',
          'Deliveries and payments: delivery records, items, quantities, routes and shifts, and payments recorded between customers and suppliers — including amount, method, UPI ID, remarks and payment proof.',
          'Support and feedback: support tickets, connection requests and messages, and supplier ratings and reviews.',
        ],
      },
      {
        id: 'how-we-use-it',
        num: '03',
        heading: 'How we use it',
        body: [
          'We use your information to sign you in, run daily delivery records, calculate monthly bills, record payments, send in-app and push notifications, answer support tickets, and protect accounts from misuse.',
        ],
        callout: 'We do not sell personal data or use it for third-party advertising.',
      },
      {
        id: 'who-sees-your-data',
        num: '04',
        heading: 'Who sees your data',
        items: [
          'Connected suppliers see what they need to deliver and bill you: your name, phone number, address, delivery records, and payments.',
          'Supply Marg staff access account data strictly to provide support and carry out approvals and audits.',
          'Service providers process data for us: Razorpay for subscription payments, push-notification services, and cloud hosting [confirm providers].',
        ],
      },
      {
        id: 'retention',
        num: '05',
        heading: 'How long we keep it',
        items: [
          'While your account is active, we keep your data to run the service.',
          'Financial, invoice, subscription and delivery history is kept after account deletion for accounting, tax and dispute reasons for [retention period].',
          'Sign-in records and activity logs are kept for [retention period] for security.',
        ],
      },
      {
        id: 'your-rights',
        num: '06',
        heading: 'Your rights',
        items: [
          'View and correct your profile in the app, and delete your account anytime (see the Account deletion page).',
          'Turn off push notifications in your device settings at any time.',
          `To exercise any other right, email ${CONTACT_EMAIL}. We respond within [number] days.`,
        ],
      },
      {
        id: 'children',
        num: '07',
        heading: 'Children',
        body: [
          'Supply Marg is for adults who run or receive daily deliveries. We do not knowingly collect data from children under [age].',
        ],
      },
      {
        id: 'security',
        num: '08',
        heading: 'Security',
        body: [
          'Sign-in uses one-time passwords (OTP). Session tokens are stored only as hashes, expire automatically, and can be revoked. Repeated failed sign-in attempts lock the account for a short period.',
          'No system is perfectly secure. Please tell us right away if you think your account is compromised.',
        ],
      },
      {
        id: 'changes',
        num: '09',
        heading: 'Changes to this policy',
        body: [
          'We will post changes on this page and update the date above. Material changes will be notified in the app before they take effect.',
        ],
      },
    ],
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
    eyebrow: 'गोपनीयता और डेटा सुरक्षा',
    title: 'गोपनीयता नीति',
    subtitle:
      'सप्लाई मार्ग कौन-सी जानकारी लेता है, उसका उपयोग और सुरक्षा कैसे करता है, और आपके खाते पर आपके अधिकार क्या हैं।',
    updated: 'अंतिम अपडेट: [लॉन्च से पहले तारीख जोड़ें]',
    trustPills: ['डेटा कभी नहीं बेचते', 'सीधा UPI भुगतान', 'कभी भी खाता हटाएँ'],
    draftBadge: 'ड्राफ्ट',
    draftNote:
      'यह ड्राफ्ट कानूनी समीक्षा के अधीन है। प्रकाशित करने से पहले [कोष्ठक] वाले विवरण भरें।',
    ctaHeading: 'गोपनीयता से जुड़ा कोई सवाल?',
    ctaBody: `${CONTACT_EMAIL} पर ईमेल करें, होम पेज पर वापस जाएँ या खाता हटाएँ पृष्ठ देखें।`,
    emailBtn: 'ईमेल करें',
    deleteBtn: 'खाता हटाएँ',
    sections: [
      {
        id: 'who-we-are',
        num: '01',
        heading: 'हम कौन हैं',
        body: [
          `सप्लाई मार्ग का संचालन ${OPERATOR} ("हम") करता है। यह नीति सप्लाई मार्ग ऐप और वेबसाइट पर लागू होती है।`,
          `प्रश्न या अनुरोध: ${CONTACT_EMAIL}. शिकायत अधिकारी: [नाम, ईमेल, फ़ोन]. पंजीकृत पता: [पता].`,
        ],
      },
      {
        id: 'what-we-collect',
        num: '02',
        heading: 'हम कौन-सी जानकारी लेते हैं',
        items: [
          'खाता: मोबाइल नंबर (OTP साइन-इन के लिए), नाम, प्रोफ़ाइल फ़ोटो और पसंदीदा भाषा।',
          'प्रोफ़ाइल और डिलीवरी: ईमेल, पता, वैकल्पिक दूसरा फ़ोन नंबर और डिलीवरी स्थान के मैप निर्देशांक।',
          'डिवाइस: डिवाइस पहचानकर्ता, डिवाइस का नाम, ऐप और OS संस्करण, पुश-नोटिफ़िकेशन टोकन और सेटिंग्स।',
          'साइन-इन और सुरक्षा: OTP अनुरोध, सेशन रिकॉर्ड (IP पता, ब्राउज़र या ऐप की जानकारी) और विफल साइन-इन प्रयास।',
          'डिलीवरी और भुगतान: डिलीवरी रिकॉर्ड, आइटम, मात्रा, रूट और शिफ्ट, तथा ग्राहक और सप्लायर के बीच दर्ज भुगतान — राशि, तरीका, UPI ID, टिप्पणी और प्रमाण।',
          'सहायता और फ़ीडबैक: सहायता टिकट, कनेक्शन अनुरोध और संदेश, तथा सप्लायर की रेटिंग और समीक्षा।',
        ],
      },
      {
        id: 'how-we-use-it',
        num: '03',
        heading: 'हम जानकारी का उपयोग कैसे करते हैं',
        body: [
          'साइन-इन करने, दैनिक डिलीवरी रिकॉर्ड रखने, मासिक बिल बनाने, भुगतान दर्ज करने, ऐप और पुश नोटिफ़िकेशन भेजने, सहायता टिकटों का जवाब देने और खातों को दुरुपयोग से बचाने के लिए।',
        ],
        callout: 'हम व्यक्तिगत डेटा नहीं बेचते और विज्ञापन के लिए उपयोग नहीं करते।',
      },
      {
        id: 'who-sees-your-data',
        num: '04',
        heading: 'आपका डेटा कौन देखता है',
        items: [
          'आपसे जुड़े सप्लायर डिलीवरी और बिलिंग के लिए ज़रूरी विवरण देखते हैं: आपका नाम, फ़ोन नंबर, पता, डिलीवरी रिकॉर्ड और भुगतान।',
          'सप्लाई मार्ग के कर्मचारी सहायता, स्वीकृति और ऑडिट के लिए खाता डेटा देखते हैं।',
          'सेवा प्रदाता हमारे लिए डेटा संसाधित करते हैं: सब्सक्रिप्शन भुगतान के लिए Razorpay, पुश-नोटिफ़िकेशन सेवा और क्लाउड होस्टिंग [प्रदाता की पुष्टि करें]।',
        ],
      },
      {
        id: 'retention',
        num: '05',
        heading: 'हम डेटा कितने समय तक रखते हैं',
        items: [
          'जब तक आपका खाता सक्रिय है, हम सेवा चलाने के लिए डेटा रखते हैं।',
          'खाता हटाने के बाद भी वित्तीय, इनवॉइस, सब्सक्रिप्शन और डिलीवरी इतिहास लेखा, कर और विवाद के कारणों से [अवधि] तक रखा जाता है।',
          'सुरक्षा के लिए साइन-इन रिकॉर्ड और गतिविधि लॉग [अवधि] तक रखे जाते हैं।',
        ],
      },
      {
        id: 'your-rights',
        num: '06',
        heading: 'आपके अधिकार',
        items: [
          'आप ऐप में अपनी प्रोफ़ाइल देख और सुधार सकते हैं, और अपना खाता कभी भी हटा सकते हैं (खाता हटाएँ पृष्ठ देखें)।',
          'आप किसी भी समय अपने डिवाइस सेटिंग्स में पुश नोटिफ़िकेशन बंद कर सकते हैं।',
          `अन्य किसी भी अधिकार के लिए ${CONTACT_EMAIL} पर ईमेल करें। हम [संख्या] दिनों के भीतर जवाब देते हैं।`,
        ],
      },
      {
        id: 'children',
        num: '07',
        heading: 'बच्चे',
        body: [
          'सप्लाई मार्ग उन वयस्कों के लिए है जो दैनिक डिलीवरी चलाते या प्राप्त करते हैं। हम [आयु] से कम उम्र के बच्चों का डेटा जानबूझकर नहीं लेते।',
        ],
      },
      {
        id: 'security',
        num: '08',
        heading: 'सुरक्षा',
        body: [
          'साइन-इन वन-टाइम पासवर्ड (OTP) से होता है। सेशन टोकन केवल हैश के रूप में संग्रहीत होते हैं, समाप्त होते हैं और रद्द किए जा सकते हैं। बार-बार विफल प्रयासों पर खाता कुछ समय के लिए लॉक हो जाता है।',
          'कोई भी सिस्टम पूरी तरह सुरक्षित नहीं है। अगर आपको लगे कि खाता असुरक्षित है, तो तुरंत हमें बताएं।',
        ],
      },
      {
        id: 'changes',
        num: '09',
        heading: 'इस नीति में बदलाव',
        body: [
          'बदलाव इस पृष्ठ पर प्रकाशित होंगे और ऊपर की तारीख अपडेट होगी। महत्वपूर्ण बदलावों की सूचना लागू होने से पहले ऐप में दी जाएगी।',
        ],
      },
    ],
  },
}

// Subtle highlight for [bracketed placeholders] pending legal review.
function renderText(text) {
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

export function PrivacyPolicy({ lang = 'en', switchLangHref, onToggleDark, dark = false }) {
  const copy = POLICY_COPY[lang] ?? POLICY_COPY.en
  const otherLang = lang === 'en' ? 'hi' : 'en'
  const homeHref = lang === 'hi' ? '/?lang=hi' : '/'
  const getPageHref = (p) => `${p}?lang=${lang}`

  useEffect(() => {
    document.title = `${copy.title} — Supply Marg`
  }, [copy.title])

  return (
    <div lang={lang} className="min-h-screen bg-background text-foreground">
      {/* Clean Sticky Header matching the home page */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="page-container flex h-16 items-center justify-between gap-4 sm:h-[72px] lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          {/* Logo */}
          <div className="flex items-center justify-start">
            <a
              href={homeHref}
              aria-label={copy.homeLabel}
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
            aria-label={copy.navAria}
            className="hidden items-center justify-center gap-1 lg:flex"
          >
            {LEGAL_PAGE_PATHS.map((p) => {
              const active = p === '/privacy'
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

          {/* Right Controls: Home Button + Language + Theme */}
          <div className="flex items-center justify-end gap-2">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-10 gap-1.5 px-3 font-semibold sm:h-9"
            >
              <a href={homeHref} aria-label={copy.homeLabel}>
                <Home className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">{copy.homeBtn}</span>
              </a>
            </Button>

            <a
              href={switchLangHref ?? `/privacy?lang=${otherLang}`}
              hrefLang={otherLang}
              lang={otherLang}
              aria-label={copy.switchLabel}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-xs font-semibold text-foreground outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:h-9"
            >
              <Globe className="size-3.5 text-muted-foreground" aria-hidden="true" />
              <span>{copy.switchTo}</span>
            </a>

            {onToggleDark && (
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={onToggleDark}
                aria-label={dark ? copy.lightLabel : copy.darkLabel}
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
          aria-label={copy.navAria}
          className="page-container flex gap-1.5 overflow-x-auto border-t border-border/60 py-2 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {LEGAL_PAGE_PATHS.map((p) => {
            const active = p === '/privacy'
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
              <span>{copy.eyebrow}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                {copy.title}
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-foreground/85 sm:text-xl">
                {copy.subtitle}
              </p>
            </div>

            {/* Metadata + Trust Pills */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-foreground/80 sm:text-[15px]">
              <span>{renderText(copy.updated)}</span>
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

            <div className="flex flex-wrap gap-2.5 pt-1">
              {copy.trustPills.map((label, idx) => {
                const Icon = TRUST_ICONS[idx] ?? ShieldCheck
                return (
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
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main id="main-content" tabIndex={-1} className="page-container py-10 outline-none sm:py-14">
        <div className="mx-auto max-w-4xl space-y-6">
          {/* Simple Quick Jump Pills */}
          <nav
            aria-label={copy.jumpAria}
            className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {copy.sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground/85 transition-colors hover:border-brand-navy/30 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="font-mono text-xs font-bold text-brand-orange-dark dark:text-brand-orange-light">
                  {sec.num}
                </span>
                <span>{sec.heading}</span>
              </a>
            ))}
          </nav>

          {/* Single Clean, Editorial Policy Card */}
          <Card className="divide-y divide-border overflow-hidden border-border bg-card shadow-brand">
            {copy.sections.map((section) => (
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
                      {renderText(paragraph)}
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
                          <span>{renderText(item)}</span>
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

          {/* Polished Brand Action Card (matches DownloadSection style) */}
          <Card className="overflow-hidden border-border bg-brand-navy p-6 text-white shadow-brand dark:bg-secondary dark:text-foreground sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-lg space-y-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-1 w-8 rounded-full bg-white/80 dark:bg-foreground/60" />
                  <span className="h-1 w-3 rounded-full bg-brand-orange" />
                </div>
                <h2 className="font-display text-2xl font-bold">{copy.ctaHeading}</h2>
                <p className="text-base leading-relaxed text-white/90 dark:text-foreground/85">
                  {copy.ctaBody}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2.5">
                <Button
                  asChild
                  className="bg-brand-orange-dark text-white hover:bg-brand-orange-dark/90"
                >
                  <a href={homeHref}>
                    <Home className="size-4" aria-hidden="true" />
                    <span>{copy.homeBtn}</span>
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white/30 bg-transparent text-white hover:bg-white/15 hover:text-white dark:border-border dark:text-foreground dark:hover:bg-background dark:hover:text-foreground"
                >
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    <Mail className="size-4" aria-hidden="true" />
                    <span>{copy.emailBtn}</span>
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white/30 bg-transparent text-white hover:bg-white/15 hover:text-white dark:border-border dark:text-foreground dark:hover:bg-background dark:hover:text-foreground"
                >
                  <a href={getPageHref('/account-deletion')}>
                    <Trash2 className="size-4" aria-hidden="true" />
                    <span>{copy.deleteBtn}</span>
                  </a>
                </Button>
              </div>
            </div>
          </Card>

          {/* Subtle Draft Note */}
          <div className="flex items-center gap-2.5 text-sm text-foreground/80">
            <Badge variant="secondary" className="shrink-0">
              {copy.draftBadge}
            </Badge>
            <p>{copy.draftNote}</p>
          </div>
        </div>
      </main>

      <Footer copy={LANDING_COPY[lang] ?? LANDING_COPY.en} language={lang} isSubpage />
    </div>
  )
}

export default PrivacyPolicy

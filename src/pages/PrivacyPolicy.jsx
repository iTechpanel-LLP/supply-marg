import { useEffect } from 'react'
import {
  CheckCircle2,
  Globe,
  Home,
  Mail,
  Moon,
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

const POLICY_COPY = {
  en: {
    homeLabel: 'Go to home page',
    navAria: 'Legal pages',
    switchTo: 'हिन्दी',
    switchLabel: 'Switch to Hindi',
    lightLabel: 'Switch to light mode',
    darkLabel: 'Switch to dark mode',
    eyebrow: 'Privacy & Data Protection',
    title: 'Privacy Policy',
    subtitle:
      'How Supply Marg collects, uses, and protects your information when you use our app and website.',
    updated: 'Last updated: [add date before launch]',
    draftBadge: 'Draft',
    draftNote:
      'Pending legal review. Items in [square brackets] must be completed before publishing.',
    contactHeading: 'Questions or privacy requests?',
    contactBody: `Write to ${CONTACT_EMAIL} or visit our account deletion page.`,
    emailBtn: 'Email us',
    deleteBtn: 'Account deletion',
    sections: [
      {
        num: '01',
        heading: 'Who we are',
        body: [
          `Supply Marg is operated by ${OPERATOR} ("we"). This policy covers the Supply Marg app and website.`,
          `Questions or requests: ${CONTACT_EMAIL}. Grievance officer: [name, email, phone]. Registered address: [address].`,
        ],
      },
      {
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
        num: '03',
        heading: 'How we use it',
        body: [
          'We use your information to sign you in, run daily delivery records, calculate monthly bills, record payments, send in-app and push notifications, answer support tickets, and protect accounts from misuse.',
          'We do not sell personal data or use it for advertising.',
        ],
      },
      {
        num: '04',
        heading: 'Who sees your data',
        items: [
          'Connected suppliers see what they need to deliver and bill you: your name, phone number, address, delivery records, and payments.',
          'Supply Marg staff access account data strictly to provide support and carry out approvals and audits.',
          'Service providers process data for us: Razorpay for subscription payments, push-notification services, and cloud hosting [confirm providers].',
        ],
      },
      {
        num: '05',
        heading: 'How long we keep it',
        items: [
          'While your account is active, we keep your data to run the service.',
          'Financial, invoice, subscription and delivery history is kept after account deletion for accounting, tax and dispute reasons for [retention period].',
          'Sign-in records and activity logs are kept for [retention period] for security.',
        ],
      },
      {
        num: '06',
        heading: 'Your rights',
        items: [
          'View and correct your profile in the app, and delete your account anytime (see the Account deletion page).',
          'Turn off push notifications in your device settings at any time.',
          `To exercise any other right, email ${CONTACT_EMAIL}. We respond within [number] days.`,
        ],
      },
      {
        num: '07',
        heading: 'Children',
        body: [
          'Supply Marg is for adults who run or receive daily deliveries. We do not knowingly collect data from children under [age].',
        ],
      },
      {
        num: '08',
        heading: 'Security',
        body: [
          'Sign-in uses one-time passwords (OTP). Session tokens are stored only as hashes, expire automatically, and can be revoked. Repeated failed sign-in attempts lock the account for a short period.',
          'No system is perfectly secure. Please tell us right away if you think your account is compromised.',
        ],
      },
      {
        num: '09',
        heading: 'Changes to this policy',
        body: [
          'We will post changes on this page and update the date above. Material changes will be notified in the app before they take effect.',
        ],
      },
    ],
  },
  hi: {
    homeLabel: 'होम पेज पर जाएँ',
    navAria: 'कानूनी पृष्ठ',
    switchTo: 'English',
    switchLabel: 'Switch to English',
    lightLabel: 'लाइट मोड चालू करें',
    darkLabel: 'डार्क मोड चालू करें',
    eyebrow: 'गोपनीयता और डेटा सुरक्षा',
    title: 'गोपनीयता नीति',
    subtitle:
      'जब आप सप्लाई मार्ग ऐप और वेबसाइट का उपयोग करते हैं, तो हम आपकी जानकारी कैसे लेते, उपयोग करते और सुरक्षित रखते हैं।',
    updated: 'अंतिम अपडेट: [लॉन्च से पहले तारीख जोड़ें]',
    draftBadge: 'ड्राफ्ट',
    draftNote:
      'यह ड्राफ्ट कानूनी समीक्षा के अधीन है। प्रकाशित करने से पहले [कोष्ठक] वाले विवरण भरें।',
    contactHeading: 'गोपनीयता से जुड़ा कोई सवाल?',
    contactBody: `${CONTACT_EMAIL} पर ईमेल करें या खाता हटाएँ पृष्ठ देखें।`,
    emailBtn: 'ईमेल करें',
    deleteBtn: 'खाता हटाएँ',
    sections: [
      {
        num: '01',
        heading: 'हम कौन हैं',
        body: [
          `सप्लाई मार्ग का संचालन ${OPERATOR} ("हम") करता है। यह नीति सप्लाई मार्ग ऐप और वेबसाइट पर लागू होती है।`,
          `प्रश्न या अनुरोध: ${CONTACT_EMAIL}. शिकायत अधिकारी: [नाम, ईमेल, फ़ोन]. पंजीकृत पता: [पता].`,
        ],
      },
      {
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
        num: '03',
        heading: 'हम जानकारी का उपयोग कैसे करते हैं',
        body: [
          'साइन-इन करने, दैनिक डिलीवरी रिकॉर्ड रखने, मासिक बिल बनाने, भुगतान दर्ज करने, ऐप और पुश नोटिफ़िकेशन भेजने, सहायता टिकटों का जवाब देने और खातों को दुरुपयोग से बचाने के लिए।',
          'हम व्यक्तिगत डेटा नहीं बेचते और विज्ञापन के लिए उपयोग नहीं करते।',
        ],
      },
      {
        num: '04',
        heading: 'आपका डेटा कौन देखता है',
        items: [
          'आपसे जुड़े सप्लायर डिलीवरी और बिलिंग के लिए ज़रूरी विवरण देखते हैं: आपका नाम, फ़ोन नंबर, पता, डिलीवरी रिकॉर्ड और भुगतान।',
          'सप्लाई मार्ग के कर्मचारी सहायता, स्वीकृति और ऑडिट के लिए खाता डेटा देखते हैं।',
          'सेवा प्रदाता हमारे लिए डेटा संसाधित करते हैं: सब्सक्रिप्शन भुगतान के लिए Razorpay, पुश-नोटिफ़िकेशन सेवा और क्लाउड होस्टिंग [प्रदाता की पुष्टि करें]।',
        ],
      },
      {
        num: '05',
        heading: 'हम डेटा कितने समय तक रखते हैं',
        items: [
          'जब तक आपका खाता सक्रिय है, हम सेवा चलाने के लिए डेटा रखते हैं।',
          'खाता हटाने के बाद भी वित्तीय, इनवॉइस, सब्सक्रिप्शन और डिलीवरी इतिहास लेखा, कर और विवाद के कारणों से [अवधि] तक रखा जाता है।',
          'सुरक्षा के लिए साइन-इन रिकॉर्ड और गतिविधि लॉग [अवधि] तक रखे जाते हैं।',
        ],
      },
      {
        num: '06',
        heading: 'आपके अधिकार',
        items: [
          'आप ऐप में अपनी प्रोफ़ाइल देख और सुधार सकते हैं, और अपना खाता कभी भी हटा सकते हैं (खाता हटाएँ पृष्ठ देखें)।',
          'आप किसी भी समय अपने डिवाइस सेटिंग्स में पुश नोटिफ़िकेशन बंद कर सकते हैं।',
          `अन्य किसी भी अधिकार के लिए ${CONTACT_EMAIL} पर ईमेल करें। हम [संख्या] दिनों के भीतर जवाब देते हैं।`,
        ],
      },
      {
        num: '07',
        heading: 'बच्चे',
        body: [
          'सप्लाई मार्ग उन वयस्कों के लिए है जो दैनिक डिलीवरी चलाते या प्राप्त करते हैं। हम [आयु] से कम उम्र के बच्चों का डेटा जानबूझकर नहीं लेते।',
        ],
      },
      {
        num: '08',
        heading: 'सुरक्षा',
        body: [
          'साइन-इन वन-टाइम पासवर्ड (OTP) से होता है। सेशन टोकन केवल हैश के रूप में संग्रहीत होते हैं, समाप्त होते हैं और रद्द किए जा सकते हैं। बार-बार विफल प्रयासों पर खाता कुछ समय के लिए लॉक हो जाता है।',
          'कोई भी सिस्टम पूरी तरह सुरक्षित नहीं है। अगर आपको लगे कि खाता असुरक्षित है, तो तुरंत हमें बताएं।',
        ],
      },
      {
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
      {/* Simple, modern single-row header matching the home page */}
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

          {/* Center Legal Nav (desktop) */}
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

          {/* Right Controls: Home icon + Language + Theme */}
          <div className="flex items-center justify-end gap-2">
            <Button
              asChild
              variant="outline"
              size="icon"
              className="size-10 sm:size-9"
            >
              <a href={homeHref} aria-label={copy.homeLabel} title={copy.homeLabel}>
                <Home className="size-4 text-foreground" aria-hidden="true" />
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

        {/* Legal Nav (mobile) */}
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

      {/* Main Content */}
      <main id="main-content" tabIndex={-1} className="page-container py-12 outline-none sm:py-16">
        <div className="mx-auto max-w-4xl space-y-8">
          {/* Clean Hero Header */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-brand-orange-soft px-3 py-1 text-xs font-semibold text-brand-navy dark:bg-secondary dark:text-foreground">
              <span className="size-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
              <span>{copy.eyebrow}</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {copy.title}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
              {copy.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground sm:text-sm">
              <span>{renderText(copy.updated)}</span>
              <span aria-hidden="true">·</span>
              <span>{OPERATOR}</span>
            </div>
          </div>

          {/* Single Clean, Airy Policy Card */}
          <Card className="divide-y divide-border overflow-hidden border-border bg-card shadow-brand">
            {copy.sections.map((section) => (
              <section key={section.num} className="space-y-3 p-6 sm:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-brand-orange-dark dark:text-brand-orange-light">
                    {section.num}
                  </span>
                  <h2 className="font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
                    {section.heading}
                  </h2>
                </div>

                <div className="space-y-3 sm:pl-7">
                  {section.body?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm leading-7 text-muted-foreground sm:text-[15px]"
                    >
                      {renderText(paragraph)}
                    </p>
                  ))}

                  {section.items && (
                    <ul className="space-y-2.5">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-6 text-muted-foreground sm:text-[15px]"
                        >
                          <CheckCircle2
                            className="mt-1 size-4 shrink-0 text-brand-orange-dark dark:text-brand-orange-light"
                            aria-hidden="true"
                          />
                          <span>{renderText(item)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </Card>

          {/* Compact Contact Row */}
          <div className="flex flex-col gap-4 rounded-xl border border-border bg-muted/40 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="space-y-1">
              <p className="font-display text-base font-bold text-foreground">
                {copy.contactHeading}
              </p>
              <p className="text-sm text-muted-foreground">{copy.contactBody}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button
                asChild
                size="sm"
                className="min-h-10 bg-brand-orange-dark px-4 text-white hover:bg-brand-orange-dark/90 sm:min-h-9"
              >
                <a href={`mailto:${CONTACT_EMAIL}`}>
                  <Mail className="size-4" aria-hidden="true" />
                  <span>{copy.emailBtn}</span>
                </a>
              </Button>
              <Button asChild variant="outline" size="sm" className="min-h-10 px-4 sm:min-h-9">
                <a href={getPageHref('/account-deletion')}>
                  <Trash2 className="size-4" aria-hidden="true" />
                  <span>{copy.deleteBtn}</span>
                </a>
              </Button>
            </div>
          </div>

          {/* Subtle Draft Note */}
          <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
            <Badge variant="secondary" className="shrink-0">
              {copy.draftBadge}
            </Badge>
            <p>{copy.draftNote}</p>
          </div>
        </div>
      </main>

      <Footer copy={LANDING_COPY[lang] ?? LANDING_COPY.en} language={lang} />
    </div>
  )
}

export default PrivacyPolicy

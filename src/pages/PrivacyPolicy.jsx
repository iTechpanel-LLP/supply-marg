import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  Baby,
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
  Database,
  Eye,
  FileEdit,
  Globe,
  Info,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Moon,
  Printer,
  Shield,
  ShieldCheck,
  Smartphone,
  Sun,
  Trash2,
  UserCheck,
  Users,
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
  '/account-deletion': { en: 'Delete your account', hi: 'खाता हटाएँ' },
}

const DATA_CATEGORY_ICONS = [UserCheck, MapPin, Smartphone, KeyRound, CreditCard, MessageSquare]

const POLICY_COPY = {
  en: {
    back: 'Back to Supply Marg',
    navAria: 'Legal pages',
    tocHeading: 'On this page',
    tocAria: 'Table of contents',
    switchTo: 'हिन्दी',
    switchLabel: 'Switch to Hindi',
    printBtn: 'Print / Save PDF',
    lightLabel: 'Switch to light mode',
    darkLabel: 'Switch to dark mode',
    eyebrow: 'Legal · Privacy & Data Protection',
    title: 'Privacy Policy',
    subtitle:
      'A clear explanation of what personal information Supply Marg collects, how we use and protect it, and the rights you have over your account.',
    meta: {
      operatorLabel: 'Operator',
      updatedLabel: 'Last updated',
      updatedValue: '[add date before launch]',
      contactLabel: 'Privacy contact',
    },
    highlights: [
      {
        title: 'We never sell your data',
        description: 'Personal information is used solely to run the service — never for ads or data brokerage.',
      },
      {
        title: 'Direct UPI payments',
        description: 'Customers pay suppliers directly. Supply Marg records payments and does not hold money.',
      },
      {
        title: 'You control your account',
        description: 'View or edit your profile anytime and request full account deletion from the app or web.',
      },
    ],
    draftBanner:
      'Draft pending legal review. Items highlighted in [square brackets] must be completed before publishing.',
    ctaCard: {
      heading: 'Questions about your privacy?',
      body: `Reach our team directly at ${CONTACT_EMAIL} or visit our account deletion page to remove your account and profile data.`,
      emailBtn: 'Email privacy team',
      deleteBtn: 'Account deletion page',
    },
    sections: [
      {
        id: 'who-we-are',
        num: '01',
        heading: 'Who we are',
        type: 'paragraphs',
        body: [
          `Supply Marg is operated by ${OPERATOR} ("we", "us"). This Privacy Policy applies to the Supply Marg mobile application and website.`,
        ],
        details: [
          { label: 'Operator', value: OPERATOR },
          { label: 'Questions or requests', value: CONTACT_EMAIL },
          { label: 'Grievance officer', value: '[name, email, phone]' },
          { label: 'Registered address', value: '[address]' },
        ],
      },
      {
        id: 'what-we-collect',
        num: '02',
        heading: 'What we collect',
        type: 'categories',
        intro: 'We collect only the information needed to run daily deliveries, billing, and account security:',
        categories: [
          {
            title: 'Account details',
            description: 'Mobile number (used for one-time-password sign-in), name, profile photo, and preferred language.',
          },
          {
            title: 'Profile & delivery',
            description: 'Email address, postal address, optional alternate phone number, and map coordinates of your delivery location.',
          },
          {
            title: 'Device information',
            description: 'Device identifier, device name, app and OS version, push-notification token, and notification preferences.',
          },
          {
            title: 'Sign-in & security',
            description: 'One-time-password requests, session records (IP address, browser or app details), and failed sign-in attempts.',
          },
          {
            title: 'Deliveries & payments',
            description: 'Delivery records, items, quantities, routes and shifts, and payments recorded between customers and suppliers — including amount, method, UPI ID, remarks and payment proof.',
          },
          {
            title: 'Support & feedback',
            description: 'Support tickets, connection requests and messages, and supplier ratings and reviews.',
          },
        ],
      },
      {
        id: 'how-we-use-it',
        num: '03',
        heading: 'How we use your information',
        type: 'list',
        items: [
          'Sign you in securely with mobile one-time passwords (OTP).',
          'Maintain daily delivery logs, routes, shifts, and item quantities.',
          'Calculate monthly bills, statements, and payment records.',
          'Send essential in-app and push notifications about deliveries and bills.',
          'Respond to support tickets, disputes, and account requests.',
          'Protect accounts and the platform from fraud, spam, and misuse.',
        ],
        callout: 'We do not sell personal data or use it for third-party advertising.',
      },
      {
        id: 'who-sees-your-data',
        num: '04',
        heading: 'Who sees your data',
        type: 'list',
        items: [
          'Connected suppliers see the details required to deliver and bill you: your name, phone number, address, delivery records, and payments.',
          'Supply Marg staff access account data strictly to provide customer support, carry out approvals, and perform audits.',
          'Service providers process data on our behalf: Razorpay for supplier subscription payments, push-notification services, and cloud hosting [confirm providers].',
        ],
      },
      {
        id: 'retention',
        num: '05',
        heading: 'How long we keep it',
        type: 'list',
        items: [
          'While your account is active, we retain your data to provide the service.',
          'After account deletion, financial, invoice, subscription, and delivery history is retained for accounting, tax, and dispute resolution for [retention period].',
          'Sign-in records and security activity logs are retained for [retention period] to protect against misuse.',
        ],
      },
      {
        id: 'your-rights',
        num: '06',
        heading: 'Your rights',
        type: 'list',
        items: [
          'View and update your profile information directly inside the app.',
          'Delete your account at any time (see the Account deletion page).',
          'Turn off push notifications in your device settings whenever you prefer.',
          `To exercise any other privacy right, email ${CONTACT_EMAIL}. We respond within [number] days.`,
        ],
      },
      {
        id: 'children',
        num: '07',
        heading: 'Children’s privacy',
        type: 'paragraphs',
        body: [
          'Supply Marg is intended for adults who operate or receive daily deliveries. We do not knowingly collect personal data from children under [age].',
        ],
      },
      {
        id: 'security',
        num: '08',
        heading: 'Security',
        type: 'list',
        items: [
          'Sign-in uses one-time passwords (OTP) verified on your mobile number.',
          'Session tokens are stored only as cryptographic hashes, expire automatically, and can be revoked.',
          'Repeated failed sign-in attempts temporarily lock the account to deter unauthorised access.',
        ],
        note: 'No digital system is 100% immune to risk. Please contact us immediately if you believe your account has been compromised.',
      },
      {
        id: 'changes',
        num: '09',
        heading: 'Changes to this policy',
        type: 'paragraphs',
        body: [
          'We will post any updates on this page and revise the "Last updated" date at the top. Material changes will be notified inside the app before they take effect.',
        ],
      },
    ],
  },
  hi: {
    back: 'सप्लाई मार्ग पर वापस',
    navAria: 'कानूनी पृष्ठ',
    tocHeading: 'इस पृष्ठ पर',
    tocAria: 'विषय सूची',
    switchTo: 'English',
    switchLabel: 'Switch to English',
    printBtn: 'प्रिंट / PDF सहेजें',
    lightLabel: 'लाइट मोड चालू करें',
    darkLabel: 'डार्क मोड चालू करें',
    eyebrow: 'कानूनी · गोपनीयता और डेटा सुरक्षा',
    title: 'गोपनीयता नीति',
    subtitle:
      'सप्लाई मार्ग कौन-सी व्यक्तिगत जानकारी लेता है, उसका उपयोग और सुरक्षा कैसे करता है, और आपके खाते पर आपके अधिकार क्या हैं।',
    meta: {
      operatorLabel: 'संचालक',
      updatedLabel: 'अंतिम अपडेट',
      updatedValue: '[लॉन्च से पहले तारीख जोड़ें]',
      contactLabel: 'संपर्क ईमेल',
    },
    highlights: [
      {
        title: 'हम आपका डेटा नहीं बेचते',
        description: 'व्यक्तिगत जानकारी केवल सेवा चलाने के लिए उपयोग होती है — विज्ञापन के लिए नहीं।',
      },
      {
        title: 'सीधा UPI भुगतान',
        description: 'ग्राहक सीधे सप्लायर को भुगतान करते हैं। सप्लाई मार्ग पैसा अपने पास नहीं रखता।',
      },
      {
        title: 'खाते पर आपका पूरा नियंत्रण',
        description: 'प्रोफ़ाइल कभी भी बदलें और ऐप या वेबसाइट से खाता हटाने का अनुरोध करें।',
      },
    ],
    draftBanner:
      'यह ड्राफ्ट कानूनी समीक्षा के अधीन है। प्रकाशित करने से पहले [कोष्ठक] वाले सभी विवरण भरना अनिवार्य है।',
    ctaCard: {
      heading: 'गोपनीयता से जुड़ा कोई सवाल?',
      body: `हमारी टीम को सीधे ${CONTACT_EMAIL} पर ईमेल करें या खाता हटाने के लिए नीचे दिए पृष्ठ पर जाएँ।`,
      emailBtn: 'ईमेल भेजें',
      deleteBtn: 'खाता हटाएँ पृष्ठ',
    },
    sections: [
      {
        id: 'who-we-are',
        num: '01',
        heading: 'हम कौन हैं',
        type: 'paragraphs',
        body: [
          `सप्लाई मार्ग का संचालन ${OPERATOR} ("हम") करता है। यह नीति सप्लाई मार्ग ऐप और वेबसाइट पर लागू होती है।`,
        ],
        details: [
          { label: 'संचालक', value: OPERATOR },
          { label: 'प्रश्न या अनुरोध', value: CONTACT_EMAIL },
          { label: 'शिकायत अधिकारी', value: '[नाम, ईमेल, फ़ोन]' },
          { label: 'पंजीकृत पता', value: '[पता]' },
        ],
      },
      {
        id: 'what-we-collect',
        num: '02',
        heading: 'हम कौन-सी जानकारी लेते हैं',
        type: 'categories',
        intro: 'दैनिक डिलीवरी, बिलिंग और खाते की सुरक्षा के लिए हम केवल ज़रूरी जानकारी एकत्र करते हैं:',
        categories: [
          {
            title: 'खाता विवरण',
            description: 'मोबाइल नंबर (OTP साइन-इन के लिए), नाम, प्रोफ़ाइल फ़ोटो और पसंदीदा भाषा।',
          },
          {
            title: 'प्रोफ़ाइल और डिलीवरी',
            description: 'ईमेल, पता, वैकल्पिक दूसरा फ़ोन नंबर और डिलीवरी स्थान के मैप निर्देशांक।',
          },
          {
            title: 'डिवाइस जानकारी',
            description: 'डिवाइस पहचानकर्ता, डिवाइस का नाम, ऐप और OS संस्करण, पुश-नोटिफ़िकेशन टोकन और सेटिंग्स।',
          },
          {
            title: 'साइन-इन और सुरक्षा',
            description: 'OTP अनुरोध, सेशन रिकॉर्ड (IP पता, ब्राउज़र/ऐप विवरण) और विफल साइन-इन प्रयास।',
          },
          {
            title: 'डिलीवरी और भुगतान',
            description: 'डिलीवरी रिकॉर्ड, आइटम, मात्रा, रूट व शिफ्ट, और भुगतान विवरण — राशि, तरीका, UPI ID, टिप्पणी और प्रमाण।',
          },
          {
            title: 'सहायता और फ़ीडबैक',
            description: 'सहायता टिकट, कनेक्शन अनुरोध और संदेश, तथा सप्लायर की रेटिंग और समीक्षा।',
          },
        ],
      },
      {
        id: 'how-we-use-it',
        num: '03',
        heading: 'हम जानकारी का उपयोग कैसे करते हैं',
        type: 'list',
        items: [
          'मोबाइल वन-टाइम पासवर्ड (OTP) के ज़रिए सुरक्षित साइन-इन करने के लिए।',
          'दैनिक डिलीवरी रिकॉर्ड, रूट, शिफ्ट और आइटम मात्रा रखने के लिए।',
          'मासिक बिल, स्टेटमेंट और भुगतान रिकॉर्ड बनाने के लिए।',
          'डिलीवरी और बिल से जुड़े आवश्यक ऐप व पुश नोटिफ़िकेशन भेजने के लिए।',
          'सहायता टिकटों और खाता अनुरोधों का जवाब देने के लिए।',
          'खातों को दुरुपयोग और धोखाधड़ी से सुरक्षित रखने के लिए।',
        ],
        callout: 'हम व्यक्तिगत डेटा नहीं बेचते और विज्ञापन के लिए उपयोग नहीं करते।',
      },
      {
        id: 'who-sees-your-data',
        num: '04',
        heading: 'आपका डेटा कौन देखता है',
        type: 'list',
        items: [
          'आपसे जुड़े सप्लायर डिलीवरी और बिलिंग के लिए ज़रूरी विवरण देखते हैं: नाम, फ़ोन नंबर, पता, डिलीवरी रिकॉर्ड और भुगतान।',
          'सप्लाई मार्ग के कर्मचारी सहायता, स्वीकृति और ऑडिट के लिए खाता डेटा देखते हैं।',
          'सेवा प्रदाता हमारे लिए डेटा संसाधित करते हैं: सब्सक्रिप्शन भुगतान के लिए Razorpay, पुश-नोटिफ़िकेशन सेवा और क्लाउड होस्टिंग [प्रदाता की पुष्टि करें]।',
        ],
      },
      {
        id: 'retention',
        num: '05',
        heading: 'हम डेटा कितने समय तक रखते हैं',
        type: 'list',
        items: [
          'जब तक आपका खाता सक्रिय है, हम सेवा चलाने के लिए डेटा रखते हैं।',
          'खाता हटाने के बाद भी वित्तीय, इनवॉइस, सब्सक्रिप्शन और डिलीवरी इतिहास लेखा, कर और विवाद समाधान के लिए [अवधि] तक रखा जाता है।',
          'सुरक्षा के लिए साइन-इन रिकॉर्ड और गतिविधि लॉग [अवधि] तक रखे जाते हैं।',
        ],
      },
      {
        id: 'your-rights',
        num: '06',
        heading: 'आपके अधिकार',
        type: 'list',
        items: [
          'आप ऐप में अपनी प्रोफ़ाइल कभी भी देख और सुधार सकते हैं।',
          'आप अपना खाता हटा सकते हैं (खाता हटाएँ पृष्ठ देखें)।',
          'आप डिवाइस सेटिंग्स से पुश नोटिफ़िकेशन कभी भी बंद कर सकते हैं।',
          `अन्य किसी भी अधिकार के लिए ${CONTACT_EMAIL} पर ईमेल करें। हम [संख्या] दिनों के भीतर जवाब देते हैं।`,
        ],
      },
      {
        id: 'children',
        num: '07',
        heading: 'बच्चों की गोपनीयता',
        type: 'paragraphs',
        body: [
          'सप्लाई मार्ग उन वयस्कों के लिए है जो दैनिक डिलीवरी चलाते या प्राप्त करते हैं। हम [आयु] से कम उम्र के बच्चों का डेटा जानबूझकर नहीं लेते।',
        ],
      },
      {
        id: 'security',
        num: '08',
        heading: 'सुरक्षा',
        type: 'list',
        items: [
          'साइन-इन मोबाइल नंबर पर सत्यापित वन-टाइम पासवर्ड (OTP) से होता है।',
          'सेशन टोकन केवल सुरक्षित हैश के रूप में संग्रहीत होते हैं, समय पर समाप्त होते हैं और रद्द किए जा सकते हैं।',
          'बार-बार विफल साइन-इन प्रयासों पर खाता कुछ समय के लिए लॉक हो जाता है।',
        ],
        note: 'कोई भी डिजिटल सिस्टम पूरी तरह जोखिम-मुक्त नहीं है। अगर आपको लगे कि खाता असुरक्षित है, तो तुरंत हमें बताएं।',
      },
      {
        id: 'changes',
        num: '09',
        heading: 'इस नीति में बदलाव',
        type: 'paragraphs',
        body: [
          'कोई भी बदलाव इस पृष्ठ पर प्रकाशित होगा और ऊपर की तारीख अपडेट की जाएगी। महत्वपूर्ण बदलावों की सूचना लागू होने से पहले ऐप में दी जाएगी।',
        ],
      },
    ],
  },
}

const SECTION_ICONS = {
  'who-we-are': Building2,
  'what-we-collect': Database,
  'how-we-use-it': Eye,
  'who-sees-your-data': Users,
  retention: Clock,
  'your-rights': UserCheck,
  children: Baby,
  security: Lock,
  changes: FileEdit,
}

const HIGHLIGHT_ICONS = [ShieldCheck, CreditCard, Trash2]

// Highlights [bracketed placeholders] cleanly so reviewers spot fields to complete before launch.
function renderWithPlaceholders(text) {
  const parts = text.split(/(\[[^\]]+\])/g)
  return parts.map((part, idx) => {
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <mark
          key={idx}
          className="rounded bg-brand-orange-soft px-1.5 py-0.5 font-mono text-[0.85em] font-medium text-brand-navy dark:bg-secondary dark:text-brand-orange-light"
        >
          {part}
        </mark>
      )
    }
    return <span key={idx}>{part}</span>
  })
}

export function PrivacyPolicy({ lang = 'en', switchLangHref, onToggleDark, dark = false }) {
  const copy = POLICY_COPY[lang] ?? POLICY_COPY.en
  const otherLang = lang === 'en' ? 'hi' : 'en'
  const [activeId, setActiveId] = useState(copy.sections[0].id)

  useEffect(() => {
    document.title = `${copy.title} — Supply Marg`
  }, [copy.title])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0.1, 0.4] },
    )

    for (const sec of copy.sections) {
      const el = document.getElementById(sec.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [copy.sections])

  const getPageHref = (p) => `${p}?lang=${lang}`

  return (
    <div lang={lang} className="min-h-screen bg-background text-foreground">
      {/* Cohesive Brand Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md print:hidden">
        <div className="page-container flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <a
              href={lang === 'hi' ? '/?lang=hi' : '/'}
              className="inline-flex shrink-0 items-center rounded-md py-1 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label="Supply Marg — Home"
            >
              <span className="inline-flex items-center rounded-md bg-white px-2 py-1 dark:border dark:border-border/80">
                <img
                  src="/logo.svg"
                  alt="Supply Marg — Deliver Ease"
                  className="h-8 w-auto object-contain sm:h-9"
                />
              </span>
            </a>

            <span className="hidden h-5 w-px bg-border sm:block" aria-hidden="true" />

            <a
              href={lang === 'hi' ? '/?lang=hi' : '/'}
              className="hidden min-h-9 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>{copy.back}</span>
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={switchLangHref ?? `/privacy?lang=${otherLang}`}
              hrefLang={otherLang}
              lang={otherLang}
              aria-label={copy.switchLabel}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-xs font-semibold text-foreground outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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
                className="size-9"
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

        {/* Legal Sub-navigation */}
        <nav
          aria-label={copy.navAria}
          className="border-t border-border/70 bg-muted/40"
        >
          <div className="page-container flex items-center justify-between gap-4">
            <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {LEGAL_PAGE_PATHS.map((p) => {
                const isActive = p === '/privacy'
                return (
                  <a
                    key={p}
                    href={getPageHref(p)}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'relative shrink-0 whitespace-nowrap px-3 py-2.5 text-xs font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:text-sm',
                      isActive
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {LEGAL_NAV_LABELS[p]?.[lang] ?? LEGAL_NAV_LABELS[p]?.en}
                    {isActive && (
                      <span
                        className="absolute right-0 bottom-0 left-0 h-0.5 bg-brand-orange-dark"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground sm:inline-flex"
            >
              <Printer className="size-3.5" aria-hidden="true" />
              <span>{copy.printBtn}</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero / Document Header */}
      <section className="relative overflow-hidden border-b border-border bg-muted/35 py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 size-80 rounded-full bg-brand-orange-soft/70 blur-3xl dark:bg-brand-orange/10"
        />

        <div className="page-container relative space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-brand-orange-soft px-3.5 py-1 text-xs font-semibold text-brand-navy dark:bg-secondary dark:text-foreground">
            <Shield className="size-3.5 text-brand-orange-dark dark:text-brand-orange-light" aria-hidden="true" />
            <span>{copy.eyebrow}</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {copy.title}
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {copy.subtitle}
            </p>
          </div>

          {/* Metadata Bar */}
          <dl className="flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-5 text-sm">
            <div className="flex items-center gap-2">
              <dt className="text-muted-foreground">{copy.meta.operatorLabel}:</dt>
              <dd className="font-semibold text-foreground">{OPERATOR}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="text-muted-foreground">{copy.meta.updatedLabel}:</dt>
              <dd className="font-semibold text-foreground">
                {renderWithPlaceholders(copy.meta.updatedValue)}
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="text-muted-foreground">{copy.meta.contactLabel}:</dt>
              <dd>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-brand-orange-dark underline-offset-4 hover:underline dark:text-brand-orange-light"
                >
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Main Content */}
      <main id="main-content" tabIndex={-1} className="page-container py-10 outline-none sm:py-14">
        <div className="space-y-10">
          {/* At-a-glance Privacy Highlights */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {copy.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx] ?? ShieldCheck
              return (
                <Card
                  key={item.title}
                  className="flex items-start gap-3.5 border-border bg-card p-5 shadow-brand"
                >
                  <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-orange-soft text-brand-navy dark:bg-secondary dark:text-brand-orange-light">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-display text-sm font-bold text-foreground">{item.title}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </Card>
              )
            })}
          </div>

          {/* Mobile Quick Jump TOC */}
          <nav
            aria-label={copy.tocAria}
            className="flex gap-2 overflow-x-auto pb-1 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden print:hidden"
          >
            {copy.sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={cn(
                  'shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors',
                  activeId === sec.id
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground',
                )}
              >
                {sec.num}. {sec.heading}
              </a>
            ))}
          </nav>

          {/* 2-Column Sticky TOC + Policy Body */}
          <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
            {/* Desktop Sticky Table of Contents */}
            <aside className="hidden lg:block print:hidden">
              <div className="sticky top-[132px] space-y-3">
                <p className="px-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  {copy.tocHeading}
                </p>
                <nav aria-label={copy.tocAria} className="space-y-0.5 border-l border-border">
                  {copy.sections.map((sec) => {
                    const isActive = activeId === sec.id
                    return (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        className={cn(
                          '-ml-px flex items-center gap-2.5 border-l-2 py-2 pl-3 pr-2 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring',
                          isActive
                            ? 'border-brand-orange-dark font-semibold text-foreground'
                            : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground',
                        )}
                      >
                        <span className="font-mono text-[11px] opacity-75">{sec.num}</span>
                        <span className="leading-snug">{sec.heading}</span>
                      </a>
                    )
                  })}
                </nav>
              </div>
            </aside>

            {/* Policy Sections */}
            <article className="space-y-6">
              {copy.sections.map((section) => {
                const Icon = SECTION_ICONS[section.id] ?? Shield
                return (
                  <Card
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-32 border-border bg-card p-6 shadow-brand sm:p-8"
                  >
                    <div className="space-y-5">
                      <div className="flex items-start gap-3.5 border-b border-border pb-4">
                        <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-brand-navy dark:text-brand-orange-light">
                          <Icon className="size-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-mono text-xs font-semibold text-muted-foreground">
                            {section.num}
                          </span>
                          <h2 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                            {section.heading}
                          </h2>
                        </div>
                      </div>

                      {section.intro && (
                        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {renderWithPlaceholders(section.intro)}
                        </p>
                      )}

                      {section.body?.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-sm leading-7 text-foreground/85 sm:text-base"
                        >
                          {renderWithPlaceholders(paragraph)}
                        </p>
                      ))}

                      {section.details && (
                        <dl className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                          {section.details.map((row) => (
                            <div
                              key={row.label}
                              className="rounded-lg border border-border bg-muted/40 p-3.5"
                            >
                              <dt className="text-xs font-semibold text-muted-foreground">
                                {row.label}
                              </dt>
                              <dd className="mt-1 text-sm font-medium text-foreground">
                                {renderWithPlaceholders(row.value)}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      {section.categories && (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {section.categories.map((cat, idx) => {
                            const CatIcon = DATA_CATEGORY_ICONS[idx] ?? Database
                            return (
                              <div
                                key={cat.title}
                                className="space-y-1.5 rounded-lg border border-border bg-muted/35 p-4"
                              >
                                <div className="flex items-center gap-2">
                                  <CatIcon
                                    className="size-4 shrink-0 text-brand-orange-dark dark:text-brand-orange-light"
                                    aria-hidden="true"
                                  />
                                  <h3 className="font-display text-sm font-bold text-foreground">
                                    {cat.title}
                                  </h3>
                                </div>
                                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                                  {cat.description}
                                </p>
                              </div>
                            )
                          })}
                        </div>
                      )}

                      {section.items && (
                        <ul className="space-y-3">
                          {section.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/85 sm:text-base"
                            >
                              <CheckCircle2
                                className="mt-1 size-4 shrink-0 text-brand-orange-dark dark:text-brand-orange-light"
                                aria-hidden="true"
                              />
                              <span>{renderWithPlaceholders(item)}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.callout && (
                        <div className="flex items-start gap-3 rounded-lg border border-border bg-brand-orange-soft p-4 text-sm font-semibold text-brand-navy dark:bg-secondary dark:text-foreground">
                          <ShieldCheck
                            className="mt-0.5 size-4 shrink-0 text-brand-orange-dark dark:text-brand-orange-light"
                            aria-hidden="true"
                          />
                          <p>{section.callout}</p>
                        </div>
                      )}

                      {section.note && (
                        <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/60 p-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                          <p>{section.note}</p>
                        </div>
                      )}
                    </div>
                  </Card>
                )
              })}

              {/* Privacy Contact & Deletion CTA Card */}
              <Card className="border-border bg-brand-navy p-6 text-white shadow-brand dark:bg-secondary dark:text-foreground sm:p-8 print:hidden">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="max-w-xl space-y-1.5">
                    <h2 className="font-display text-xl font-bold">{copy.ctaCard.heading}</h2>
                    <p className="text-sm leading-relaxed text-white/80 dark:text-muted-foreground">
                      {copy.ctaCard.body}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
                    <Button
                      asChild
                      className="bg-brand-orange-dark text-white hover:bg-brand-orange-dark/90"
                    >
                      <a href={`mailto:${CONTACT_EMAIL}`}>
                        <Mail className="size-4" aria-hidden="true" />
                        <span>{copy.ctaCard.emailBtn}</span>
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="border-white/25 bg-transparent text-white hover:bg-white/10 dark:border-border dark:text-foreground dark:hover:bg-background"
                    >
                      <a href={getPageHref('/account-deletion')}>
                        <Trash2 className="size-4" aria-hidden="true" />
                        <span>{copy.ctaCard.deleteBtn}</span>
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Legal Draft Banner */}
              <div className="flex items-start gap-2.5 rounded-lg border border-dashed border-border bg-muted/40 px-4 py-3 text-xs text-muted-foreground">
                <Badge variant="secondary" className="shrink-0">
                  Draft
                </Badge>
                <p className="leading-relaxed">{copy.draftBanner}</p>
              </div>
            </article>
          </div>
        </div>
      </main>

      <Footer copy={LANDING_COPY[lang] ?? LANDING_COPY.en} language={lang} />
    </div>
  )
}

export default PrivacyPolicy

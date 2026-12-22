import { ArrowLeft, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { LEGAL_PAGE_PATHS } from '@/lib/legalPaths'
import { PrivacyPolicy } from '@/pages/PrivacyPolicy'

const CONTACT_EMAIL = 'support@supplymarg.com'
const OPERATOR = 'iTechpanel LLP'

const DRAFT_NOTE = {
  en: 'Draft pending legal review. Items in [square brackets] must be completed before publishing.',
  hi: 'यह ड्राफ्ट कानूनी समीक्षा के अधीन है। प्रकाशित करने से पहले [कोष्ठक] वाले विवरण भरें।',
}
const LAST_UPDATED = {
  en: 'Last updated: [add date before launch]',
  hi: 'अंतिम अपडेट: [लॉन्च से पहले तारीख जोड़ें]',
}
const UI = {
  en: {
    back: 'Back to Supply Marg',
    switchTo: 'हिन्दी',
    switchLabel: 'Switch to Hindi',
    nav: 'Legal pages',
    lightLabel: 'Switch to light mode',
    darkLabel: 'Switch to dark mode',
  },
  hi: {
    back: 'सप्लाई मार्ग पर वापस',
    switchTo: 'English',
    switchLabel: 'Switch to English',
    nav: 'कानूनी पृष्ठ',
    lightLabel: 'लाइट मोड चालू करें',
    darkLabel: 'डार्क मोड चालू करें',
  },
}

const PAGES = {
  '/privacy': {
    en: {
      title: 'Privacy Policy',
      sections: [
        {
          heading: 'Who we are',
          body: [
            `Supply Marg is operated by ${OPERATOR} ("we"). This policy covers the Supply Marg app and website.`,
            `Questions or requests: ${CONTACT_EMAIL}. Grievance officer: [name, email, phone]. Registered address: [address].`,
          ],
        },
        {
          heading: 'What we collect',
          body: [
            'Account: mobile number (used for one-time-password sign-in), name, profile photo, and preferred language.',
            'Profile and delivery: email, address, optional alternate phone number, and the map coordinates of your delivery location.',
            'Devices: device identifier, device name, app and OS version, push-notification token, and notification settings.',
            'Sign-in and security: one-time-password requests, session records (IP address, browser or app details), and failed sign-in attempts.',
            'Deliveries and payments: delivery records, items, quantities, routes and shifts, and payments recorded between customers and suppliers, including amount, method, UPI ID, remarks and payment proof.',
            'Support and feedback: support tickets, connection requests and messages, and supplier ratings and reviews.',
          ],
        },
        {
          heading: 'How we use it',
          body: [
            'To sign you in, run daily delivery records, calculate monthly bills, record payments, send in-app and push notifications, answer support tickets, and protect accounts from misuse.',
            'We do not sell personal data or use it for advertising.',
          ],
        },
        {
          heading: 'Who sees your data',
          body: [
            'Your connected suppliers see the details they need to deliver to you and to bill you: your name, phone number, address, delivery records, and payments.',
            'Supply Marg staff see account data to provide support and carry out approvals and audits.',
            'Service providers process data for us: Razorpay for subscription payments, push-notification services, and cloud hosting [confirm providers].',
          ],
        },
        {
          heading: 'How long we keep it',
          body: [
            'While your account is active, we keep your data to run the service.',
            'Financial, invoice, subscription and delivery history is kept after account deletion, for accounting, tax and dispute reasons, for [retention period].',
            'Sign-in records and activity logs are kept for [retention period] for security.',
          ],
        },
        {
          heading: 'Your rights',
          body: [
            'You can view and correct your profile in the app, and you can delete your account (see the account deletion page).',
            'You can turn off push notifications in your device settings at any time.',
            `To exercise any other right, email ${CONTACT_EMAIL}. We respond within [number] days.`,
          ],
        },
        {
          heading: 'Children',
          body: ['Supply Marg is for adults who run or receive daily deliveries. We do not knowingly collect data from children under [age].'],
        },
        {
          heading: 'Security',
          body: [
            'Sign-in uses one-time passwords. Session tokens are stored only as hashes, expire, and can be revoked. Repeated failed sign-in attempts lock the account for a short period.',
            'No system is perfectly secure. Tell us at once if you think your account is compromised.',
          ],
        },
        {
          heading: 'Changes to this policy',
          body: ['We will post changes on this page and update the date above. Material changes will be notified in the app before they take effect.'],
        },
      ],
    },
    hi: {
      title: 'गोपनीयता नीति',
      sections: [
        {
          heading: 'हम कौन हैं',
          body: [
            `सप्लाई मार्ग का संचालन ${OPERATOR} ("हम") करता है। यह नीति सप्लाई मार्ग ऐप और वेबसाइट पर लागू होती है।`,
            `प्रश्न या अनुरोध: ${CONTACT_EMAIL}. शिकायत अधिकारी: [नाम, ईमेल, फ़ोन]. पंजीकृत पता: [पता].`,
          ],
        },
        {
          heading: 'हम कौन-सी जानकारी लेते हैं',
          body: [
            'खाता: मोबाइल नंबर (वन-टाइम पासवर्ड से साइन-इन के लिए), नाम, प्रोफ़ाइल फ़ोटो और पसंदीदा भाषा।',
            'प्रोफ़ाइल और डिलीवरी: ईमेल, पता, वैकल्पिक दूसरा फ़ोन नंबर और डिलीवरी स्थान के मैप निर्देशांक।',
            'डिवाइस: डिवाइस पहचानकर्ता, डिवाइस का नाम, ऐप और OS संस्करण, पुश-नोटिफ़िकेशन टोकन और नोटिफ़िकेशन सेटिंग्स।',
            'साइन-इन और सुरक्षा: वन-टाइम पासवर्ड अनुरोध, सेशन रिकॉर्ड (IP पता, ब्राउज़र या ऐप की जानकारी) और विफल साइन-इन प्रयास।',
            'डिलीवरी और भुगतान: डिलीवरी रिकॉर्ड, आइटम, मात्रा, रूट और शिफ्ट, तथा ग्राहक और सप्लायर के बीच दर्ज भुगतान, जिसमें राशि, तरीका, UPI ID, टिप्पणी और भुगतान का प्रमाण शामिल है।',
            'सहायता और फ़ीडबैक: सहायता टिकट, कनेक्शन अनुरोध और संदेश, तथा सप्लायर की रेटिंग और समीक्षा।',
          ],
        },
        {
          heading: 'हम जानकारी का उपयोग कैसे करते हैं',
          body: [
            'साइन-इन करने, दैनिक डिलीवरी रिकॉर्ड रखने, मासिक बिल बनाने, भुगतान दर्ज करने, ऐप और पुश नोटिफ़िकेशन भेजने, सहायता टिकटों का जवाब देने और खातों को दुरुपयोग से बचाने के लिए।',
            'हम व्यक्तिगत डेटा नहीं बेचते और विज्ञापन के लिए उपयोग नहीं करते।',
          ],
        },
        {
          heading: 'आपका डेटा कौन देखता है',
          body: [
            'आपसे जुड़े सप्लायर डिलीवरी और बिलिंग के लिए ज़रूरी विवरण देखते हैं: आपका नाम, फ़ोन नंबर, पता, डिलीवरी रिकॉर्ड और भुगतान।',
            'सप्लाई मार्ग के कर्मचारी सहायता, स्वीकृति और ऑडिट के लिए खाता डेटा देखते हैं।',
            'सेवा प्रदाता हमारे लिए डेटा संसाधित करते हैं: सब्सक्रिप्शन भुगतान के लिए Razorpay, पुश-नोटिफ़िकेशन सेवा और क्लाउड होस्टिंग [प्रदाता की पुष्टि करें]।',
          ],
        },
        {
          heading: 'हम डेटा कितने समय तक रखते हैं',
          body: [
            'जब तक आपका खाता सक्रिय है, हम सेवा चलाने के लिए डेटा रखते हैं।',
            'खाता हटाने के बाद भी वित्तीय, इनवॉइस, सब्सक्रिप्शन और डिलीवरी इतिहास लेखा, कर और विवाद के कारणों से [अवधि] तक रखा जाता है।',
            'सुरक्षा के लिए साइन-इन रिकॉर्ड और गतिविधि लॉग [अवधि] तक रखे जाते हैं।',
          ],
        },
        {
          heading: 'आपके अधिकार',
          body: [
            'आप ऐप में अपनी प्रोफ़ाइल देख और सुधार सकते हैं, और अपना खाता हटा सकते हैं (खाता हटाने वाला पृष्ठ देखें)।',
            'आप किसी भी समय अपने डिवाइस सेटिंग्स में पुश नोटिफ़िकेशन बंद कर सकते हैं।',
            `अन्य किसी भी अधिकार के लिए ${CONTACT_EMAIL} पर ईमेल करें। हम [संख्या] दिनों के भीतर जवाब देते हैं।`,
          ],
        },
        {
          heading: 'बच्चे',
          body: ['सप्लाई मार्ग उन वयस्कों के लिए है जो दैनिक डिलीवरी चलाते या प्राप्त करते हैं। हम [आयु] से कम उम्र के बच्चों का डेटा जानबूझकर नहीं लेते।'],
        },
        {
          heading: 'सुरक्षा',
          body: [
            'साइन-इन वन-टाइम पासवर्ड से होता है। सेशन टोकन केवल हैश के रूप में संग्रहीत होते हैं, समाप्त होते हैं और रद्द किए जा सकते हैं। बार-बार विफल प्रयासों पर खाता कुछ समय के लिए लॉक हो जाता है।',
            'कोई भी सिस्टम पूरी तरह सुरक्षित नहीं है। अगर आपको लगे कि खाता असुरक्षित है, तुरंत हमें बताएं।',
          ],
        },
        {
          heading: 'इस नीति में बदलाव',
          body: ['बदलाव इस पृष्ठ पर प्रकाशित होंगे और ऊपर की तारीख अपडेट होगी। महत्वपूर्ण बदलावों की सूचना लागू होने से पहले ऐप में दी जाएगी।'],
        },
      ],
    },
  },
  '/terms': {
    en: {
      title: 'Terms of Use',
      sections: [
        {
          heading: 'Using Supply Marg',
          body: [
            'Supply Marg helps suppliers of daily-delivery goods (such as milk, bread, dairy, fruit and flowers) run routes, deliveries and monthly bills, and lets customers follow their deliveries and bills.',
            'You must provide accurate details and keep your sign-in private. You are responsible for activity on your account.',
          ],
        },
        {
          heading: 'Your content',
          body: [
            'You keep ownership of the data you enter, such as items, prices, customer records and reviews. You allow us to store and process it to run the service.',
            'Do not post false, abusive or unlawful content. We may remove content and suspend accounts that break these terms.',
          ],
        },
        {
          heading: 'Payments between suppliers and customers',
          body: [
            'Customers pay suppliers directly, for example by UPI. Supply Marg records these payments and does not hold the money.',
            'Each supplier is responsible for its prices, delivery and refunds to its customers.',
          ],
        },
        {
          heading: 'Plans and free use',
          body: [
            'Customers use Supply Marg free of charge.',
            'Suppliers choose a plan (trial, monthly or yearly). Plan prices, customer and staff limits, and features are shown in the app and on the pricing section. Subscriptions are billed through Razorpay and invoices are available in the app.',
            'Prices may change with notice. Changes do not affect a plan that has already been paid for the current period.',
          ],
        },
        {
          heading: 'Listings and catalogue',
          body: [
            'Catalogue items and plans shown on the website come from our live system. Listing a supplier or item is not an endorsement of that business.',
          ],
        },
        {
          heading: 'Availability and liability',
          body: [
            'We work to keep Supply Marg available, but we do not guarantee uninterrupted service.',
            'To the extent allowed by law, our liability is limited to the fees you paid us in the [period] before the claim. We are not liable for losses from a supplier’s goods, delivery or pricing.',
          ],
        },
        {
          heading: 'Ending use',
          body: [
            'You can stop using Supply Marg and delete your account at any time (see the account deletion page). We can suspend or close accounts that break these terms.',
          ],
        },
        {
          heading: 'Governing law',
          body: ['These terms are governed by the laws of India. Courts at [city] have exclusive jurisdiction.'],
        },
        {
          heading: 'Contact',
          body: [`${OPERATOR}, [address]. Email ${CONTACT_EMAIL}.`],
        },
      ],
    },
    hi: {
      title: 'उपयोग की शर्तें',
      sections: [
        {
          heading: 'सप्लाई मार्ग का उपयोग',
          body: [
            'सप्लाई मार्ग दैनिक डिलीवरी वाले सामान (जैसे दूध, ब्रेड, डेयरी, फल और फूल) के सप्लायरों को रूट, डिलीवरी और मासिक बिल चलाने में मदद करता है, और ग्राहकों को अपनी डिलीवरी और बिल देखने देता है।',
            'आपको सही जानकारी देनी होगी और अपना साइन-इन गोपनीय रखना होगा। अपने खाते की गतिविधि की ज़िम्मेदारी आपकी है।',
          ],
        },
        {
          heading: 'आपकी सामग्री',
          body: [
            'आप अपनी दर्ज की गई जानकारी के मालिक रहते हैं, जैसे आइटम, कीमतें, ग्राहक रिकॉर्ड और समीक्षाएं। सेवा चलाने के लिए आप हमें इसे संग्रहीत और संसाधित करने की अनुमति देते हैं।',
            'झूठी, अपमानजनक या गैरकानूनी सामग्री पोस्ट न करें। इन शर्तों के उल्लंघन पर हम सामग्री हटा सकते हैं और खाते निलंबित कर सकते हैं।',
          ],
        },
        {
          heading: 'सप्लायर और ग्राहकों के बीच भुगतान',
          body: [
            'ग्राहक सप्लायर को सीधे भुगतान करते हैं, जैसे UPI से। सप्लाई मार्ग इन भुगतानों को दर्ज करता है, पर पैसा अपने पास नहीं रखता।',
            'हर सप्लायर अपनी कीमतों, डिलीवरी और अपने ग्राहकों के रिफ़ंड के लिए ज़िम्मेदार है।',
          ],
        },
        {
          heading: 'प्लान और निःशुल्क उपयोग',
          body: [
            'ग्राहक सप्लाई मार्ग का उपयोग निःशुल्क करते हैं।',
            'सप्लायर ट्रायल, मासिक या वार्षिक प्लान चुनते हैं। प्लान की कीमतें, ग्राहक और स्टाफ़ की सीमाएं और सुविधाएं ऐप और कीमत वाले भाग में दिखाई जाती हैं। सब्सक्रिप्शन का बिल Razorpay से बनता है और इनवॉइस ऐप में उपलब्ध हैं।',
            'कीमतें सूचना देकर बदली जा सकती हैं। बदलाव उस प्लान पर लागू नहीं होते जिसका वर्तमान अवधि का भुगतान हो चुका है।',
          ],
        },
        {
          heading: 'सूची और कैटलॉग',
          body: ['वेबसाइट पर दिखाए गए कैटलॉग आइटम और प्लान हमारे लाइव सिस्टम से आते हैं। किसी सप्लायर या आइटम को सूची में दिखाना उस व्यवसाय का समर्थन नहीं है।'],
        },
        {
          heading: 'उपलब्धता और दायित्व',
          body: [
            'हम सप्लाई मार्ग को उपलब्ध रखने का प्रयास करते हैं, पर निरंतर सेवा की गारंटी नहीं देते।',
            'कानून की अनुमति की सीमा तक, हमारी देनदारी दावे से पहले [अवधि] में आपके द्वारा दिए गए शुल्क तक सीमित है। सप्लायर के सामान, डिलीवरी या कीमत से होने वाले नुकसान के लिए हम ज़िम्मेदार नहीं हैं।',
          ],
        },
        {
          heading: 'उपयोग बंद करना',
          body: ['आप कभी भी सप्लाई मार्ग का उपयोग बंद कर सकते हैं और अपना खाता हटा सकते हैं (खाता हटाने वाला पृष्ठ देखें)। इन शर्तों के उल्लंघन पर हम खाते निलंबित या बंद कर सकते हैं।'],
        },
        {
          heading: 'लागू कानून',
          body: ['ये शर्तें भारत के कानूनों से शासित हैं। [शहर] की अदालतों का विशेष क्षेत्राधिकार होगा।'],
        },
        {
          heading: 'संपर्क',
          body: [`${OPERATOR}, [पता]। ईमेल ${CONTACT_EMAIL}।`],
        },
      ],
    },
  },
  '/account-deletion': {
    en: {
      title: 'Delete your account',
      sections: [
        {
          heading: 'Delete from the app',
          body: ['Open the app, go to your profile, and choose Delete account. You will confirm with a one-time password sent to your registered number.'],
        },
        {
          heading: 'Request by email',
          body: [
            `If you cannot open the app, email ${CONTACT_EMAIL} from the address you use with us, or write to us with the mobile number on your account and the reason for deletion (optional).`,
            'For security, we may ask you to verify the request before we act on it.',
          ],
        },
        {
          heading: 'What gets deleted',
          body: [
            'Removed: your profile (email, address, alternate number, map location), devices and push tokens, sign-in sessions, notifications, connection requests and leads, supplier reviews you wrote, and support tickets for the role you are leaving.',
            'Released: your mobile number is detached from the account so it can be used for a new account later.',
            'Kept for legal and accounting reasons: payment, invoice, subscription, and delivery history, and any records other parties need to settle bills. These are kept for [retention period].',
          ],
        },
        {
          heading: 'How long it takes',
          body: [
            'We review requests within [number] working days. Once approved, the removal runs as one batch and cannot be undone.',
            '[Confirm before launch: whether outstanding bills must be settled before deletion.] Download your bill records before you request deletion.',
          ],
        },
        {
          heading: 'If you are a supplier',
          body: [
            'Deleting a supplier account also removes your business settings, payment (UPI) details, items, routes, staff assignments and reviews.',
            'Your customers keep their delivery and bill history, and any unpaid bills must be settled before deletion. Supplier plan invoices are kept for accounting.',
          ],
        },
      ],
    },
    hi: {
      title: 'अपना खाता हटाएँ',
      sections: [
        {
          heading: 'ऐप से हटाएँ',
          body: ['ऐप खोलें, प्रोफ़ाइल पर जाएं और "खाता हटाएं" चुनें। पंजीकृत नंबर पर भेजे गए वन-टाइम पासवर्ड से पुष्टि करें।'],
        },
        {
          heading: 'ईमेल से अनुरोध करें',
          body: [
            `अगर ऐप नहीं खुल रहा, तो जिस ईमेल से आप हमारे साथ हैं उससे ${CONTACT_EMAIL} पर लिखें, या अपने खाते के मोबाइल नंबर और (वैकल्पिक) कारण के साथ संदेश भेजें।`,
            'सुरक्षा के लिए, कार्रवाई से पहले हम अनुरोध की पुष्टि मांग सकते हैं।',
          ],
        },
        {
          heading: 'क्या हटाया जाएगा',
          body: [
            'हटाया जाएगा: आपकी प्रोफ़ाइल (ईमेल, पता, दूसरा नंबर, मैप स्थान), डिवाइस और पुश टोकन, साइन-इन सेशन, नोटिफ़िकेशन, कनेक्शन अनुरोध और लीड, आपकी लिखी सप्लायर समीक्षाएं, और जिस भूमिका को छोड़ रहे हैं उसके सहायता टिकट।',
            'मुक्त किया जाएगा: आपका मोबाइल नंबर खाते से अलग कर दिया जाएगा, ताकि भविष्य में नए खाते के लिए उपलब्ध हो।',
            'कानूनी और लेखा कारणों से रखा जाएगा: भुगतान, इनवॉइस, सब्सक्रिप्शन और डिलीवरी इतिहास, और बिल निपटाने के लिए ज़रूरी रिकॉर्ड। ये [अवधि] तक रखे जाएंगे।',
          ],
        },
        {
          heading: 'इसमें कितना समय लगता है',
          body: [
            'हम [संख्या] कार्यदिवसों में अनुरोध की समीक्षा करते हैं। स्वीकृति के बाद हटाने की प्रक्रिया एक साथ होती है और इसे पूर्ववत नहीं किया जा सकता।',
            '[पुष्टि करें: बकाया बिल चुकाने अनिवार्य हैं या नहीं।] अनुरोध से पहले अपने बिल रिकॉर्ड डाउनलोड कर लें।',
          ],
        },
        {
          heading: 'यदि आप सप्लायर हैं',
          body: [
            'सप्लायर खाता हटाने पर आपकी व्यवसाय सेटिंग्स, भुगतान (UPI) विवरण, आइटम, रूट, स्टाफ़ असाइनमेंट और समीक्षाएं भी हट जाती हैं।',
            'आपके ग्राहकों के पास डिलीवरी और बिल इतिहास रहेगा। [पुष्टि करें: हटाने से पहले बकाया बिल चुकाने अनिवार्य हैं या नहीं।] सप्लायर प्लान के इनवॉइस लेखा के लिए रखे जाएंगे।',
          ],
        },
      ],
    },
  },
}

const LANG_STORAGE_KEY = 'sm-lang'

// ?lang= wins, then the language saved on the landing page, then the device language.
function resolveLanguage() {
  const param = new URLSearchParams(window.location.search).get('lang')
  if (param === 'en' || param === 'hi') return param
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY)
    if (saved === 'en' || saved === 'hi') return saved
  } catch { /* storage unavailable */ }
  const preferred = (navigator.languages?.[0] ?? navigator.language ?? 'en').toLowerCase()
  return preferred.startsWith('hi') ? 'hi' : 'en'
}

const SWITCH_LANG_HREF = (path, lang) => `${path}?lang=${lang}`

export function LegalPage({ path, dark = false, onToggleDark }) {
  const pages = PAGES[path]
  if (!pages) return null

  const lang = resolveLanguage()
  const page = pages[lang]
  const otherLang = lang === 'en' ? 'hi' : 'en'
  const t = UI[lang]

  if (path === '/privacy') {
    return (
      <PrivacyPolicy
        lang={lang}
        switchLangHref={SWITCH_LANG_HREF(path, otherLang)}
        dark={dark}
        onToggleDark={onToggleDark}
      />
    )
  }

  return (
    <div lang={lang} className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background">
        <div className="page-container flex h-16 items-center justify-between gap-4">
          <a
            href={lang === 'hi' ? '/?lang=hi' : '/'}
            className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>{t.back}</span>
          </a>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={SWITCH_LANG_HREF(path, otherLang)}
              hrefLang={otherLang}
              lang={otherLang}
              className="inline-flex min-h-11 items-center rounded-md border border-border px-3 text-sm font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label={t.switchLabel}
            >
              {t.switchTo}
            </a>

            {onToggleDark && (
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={onToggleDark}
                aria-label={dark ? t.lightLabel : t.darkLabel}
                className="size-11"
              >
                {dark ? (
                  <Sun className="size-4 text-brand-orange-light" aria-hidden="true" />
                ) : (
                  <Moon className="size-4 text-brand-navy" aria-hidden="true" />
                )}
              </Button>
            )}
          </div>
        </div>
        <nav aria-label={t.nav} className="page-container flex flex-wrap gap-x-5 gap-y-2 pb-3 text-sm font-medium text-muted-foreground">
          {LEGAL_PAGE_PATHS.map((p) => (
            <a
              key={p}
              href={SWITCH_LANG_HREF(p, lang)}
              aria-current={p === path ? 'page' : undefined}
              className={p === path ? 'font-semibold text-foreground underline underline-offset-4' : 'hover:text-foreground'}
            >
              {PAGES[p][lang].title}
            </a>
          ))}
        </nav>
      </header>

      <main id="main-content" tabIndex={-1} className="page-container py-10 outline-none sm:py-14">
        <article className="mx-auto max-w-3xl space-y-8">
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{page.title}</h1>
            <p className="text-sm text-muted-foreground">{LAST_UPDATED[lang]}</p>
          </div>

          <Card className="gap-0 space-y-8 border-border bg-card p-6 shadow-brand sm:p-8">
            {page.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-display text-lg font-bold text-foreground">{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-7 text-muted-foreground sm:text-base">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </Card>

          <p className="text-xs text-muted-foreground">{DRAFT_NOTE[lang]}</p>
        </article>
      </main>
    </div>
  )
}

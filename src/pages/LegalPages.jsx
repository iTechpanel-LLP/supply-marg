import { ArrowLeft } from 'lucide-react'
import { Card } from '@/components/ui/card'

export const LEGAL_PAGE_PATHS = ['/privacy', '/terms', '/account-deletion']

const CONTACT_EMAIL = 'support@supplymarg.com'
const OPERATOR = 'iTechpanel LLP'
const DRAFT_NOTE = {
  en: 'This page is a draft until it has been reviewed by counsel. Bracketed items must be completed before publishing.',
  hi: 'यह पृष्ठ कानूनी सलाहकार की समीक्षा तक एक ड्राफ्ट है। प्रकाशित करने से पहले कोष्ठक वाले विवरण भरें।',
}
const LAST_UPDATED = {
  en: 'Last updated: [Add date before launch]',
  hi: 'अंतिम अपडेट: [लॉन्च से पहले तारीख जोड़ें]',
}
const LANG_LABEL = { en: 'Language', hi: 'भाषा' }

const PAGES = {
  '/privacy': {
    en: {
      title: 'Privacy Policy',
      sections: [
        {
          heading: 'Who we are',
          body: [
            `Supply Marg is operated by ${OPERATOR} ("we", "us"). This policy explains what personal data the Supply Marg app and website collect, why, and what rights you have over it.`,
            'Registered address: [add registered address]. Grievance officer: [name, email, phone].',
          ],
        },
        {
          heading: 'Information we collect',
          body: [
            'Account details: name, mobile number, city or area, and business type (for suppliers and customers).',
            'Delivery records: the products, quantities, dates and status of daily deliveries that suppliers and customers enter in the app.',
            'Billing details: monthly bill amounts, payment status, and UPI QR codes that a supplier chooses to share. Supply Marg does not process or store card or bank details.',
            'Enquiry details: anything you type into the contact, connect or notify forms on this website.',
            'Device and usage data: app version, device type, and crash reports, used to keep the app working.',
          ],
        },
        {
          heading: 'How we use it',
          body: [
            'To provide the app: record deliveries, create bills, and show payment status.',
            'To connect customers with suppliers when a customer asks to connect.',
            'To respond to your enquiries and send service messages.',
            'To fix bugs, keep the service secure, and improve it.',
            'We do not sell your personal data and do not use it for advertising.',
          ],
        },
        {
          heading: 'Who sees your data',
          body: [
            'A supplier sees the customers and delivery records they add. A customer sees the supplier they connect with and their own delivery and bill history.',
            'Service providers that host our servers, send messages, or provide analytics process data only on our instructions.',
            'We may disclose data if the law requires it.',
          ],
        },
        {
          heading: 'How long we keep it',
          body: [
            'We keep account and delivery records while your account is active. When you delete your account, we delete or anonymise your personal data within [30] days, except records we must keep for tax, accounting or legal reasons.',
          ],
        },
        {
          heading: 'Your rights',
          body: [
            'You can access, correct, or ask us to delete your personal data, and withdraw consent for optional uses. Under India\u2019s Digital Personal Data Protection Act, 2023, you can also raise a complaint with us first and then with the Data Protection Board.',
            `To exercise these rights, email ${CONTACT_EMAIL} from your registered mobile number, or use the steps on the Account deletion page.`,
          ],
        },
        {
          heading: 'Children',
          body: ['Supply Marg is not intended for children under 18. Do not create an account for a child.'],
        },
        {
          heading: 'Security',
          body: [
            'We use encryption in transit and access controls on our systems. No service is perfectly secure, so please keep your phone and login details protected.',
          ],
        },
        {
          heading: 'Changes to this policy',
          body: ['We will post changes on this page and update the date above. Material changes will be notified in the app.'],
        },
      ],
    },
    hi: {
      title: 'गोपनीयता नीति',
      sections: [
        {
          heading: 'हम कौन हैं',
          body: [
            `सप्लाई मार्ग का संचालन ${OPERATOR} ("हम") करता है। यह नीति बताती है कि सप्लाई मार्ग ऐप और वेबसाइट कौन-सा व्यक्तिगत डेटा एकत्र करते हैं, क्यों करते हैं, और इस पर आपके क्या अधिकार हैं।`,
            'पंजीकृत पता: [पंजीकृत पता लिखें]। शिकायत अधिकारी: [नाम, ईमेल, फ़ोन]।',
          ],
        },
        {
          heading: 'हम कौन-सी जानकारी लेते हैं',
          body: [
            'खाते की जानकारी: नाम, मोबाइल नंबर, शहर या इलाका, और व्यवसाय का प्रकार (सप्लायर और ग्राहकों के लिए)।',
            'डिलीवरी रिकॉर्ड: सप्लायर और ग्राहक ऐप में जो उत्पाद, मात्रा, तारीख और दैनिक डिलीवरी की स्थिति दर्ज करते हैं।',
            'बिलिंग विवरण: मासिक बिल की रकम, भुगतान की स्थिति, और वह UPI QR कोड जिसे सप्लायर साझा करना चुनें। सप्लाई मार्ग कार्ड या बैंक विवरण संसाधित या संग्रहीत नहीं करता।',
            'पूछताछ का विवरण: इस वेबसाइट के संपर्क, कनेक्ट या सूचना फ़ॉर्म में आप जो भी लिखें।',
            'डिवाइस और उपयोग डेटा: ऐप का संस्करण, डिवाइस का प्रकार और क्रैश रिपोर्ट, ऐप को चालू रखने के लिए।',
          ],
        },
        {
          heading: 'हम जानकारी का उपयोग कैसे करते हैं',
          body: [
            'ऐप चलाने के लिए: डिलीवरी दर्ज करना, बिल बनाना और भुगतान की स्थिति दिखाना।',
            'जब ग्राहक कनेक्ट करना चाहें, तब उन्हें सप्लायर से जोड़ना।',
            'आपकी पूछताछ का जवाब देना और सेवा से जुड़े संदेश भेजना।',
            'बग ठीक करना, सेवा को सुरक्षित रखना और उसे बेहतर बनाना।',
            'हम आपका व्यक्तिगत डेटा नहीं बेचते और उसका विज्ञापन के लिए उपयोग नहीं करते।',
          ],
        },
        {
          heading: 'आपका डेटा कौन देखता है',
          body: [
            'सप्लायर वे ग्राहक और डिलीवरी रिकॉर्ड देखते हैं जो वे जोड़ते हैं। ग्राहक वह सप्लायर देखते हैं जिससे वे जुड़े हैं, और अपना डिलीवरी व बिल इतिहास।',
            'हमारे सर्वर होस्ट करने, संदेश भेजने या विश्लेषण देने वाली सेवा-प्रदाता कंपनियाँ केवल हमारे निर्देश पर डेटा संसाधित करती हैं।',
            'कानून की ज़रूरत हो तो हम डेटा साझा कर सकते हैं।',
          ],
        },
        {
          heading: 'हम डेटा कितने समय तक रखते हैं',
          body: [
            'जब तक आपका खाता सक्रिय है, हम खाते और डिलीवरी रिकॉर्ड रखते हैं। खाता हटाने पर हम [30] दिनों के भीतर आपका व्यक्तिगत डेटा हटा या अनाम कर देते हैं, सिवाय उन रिकॉर्ड के जो कर, लेखा या कानूनी कारणों से रखने ज़रूरी हैं।',
          ],
        },
        {
          heading: 'आपके अधिकार',
          body: [
            'आप अपने व्यक्तिगत डेटा को देख, सुधार या हटवा सकते हैं, और वैकल्पिक उपयोग की सहमति वापस ले सकते हैं। भारत के डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023 के तहत आप पहले हमसे शिकायत कर सकते हैं और फिर डेटा संरक्षण बोर्ड के पास जा सकते हैं।',
            `इन अधिकारों के लिए अपने पंजीकृत मोबाइल नंबर से ${CONTACT_EMAIL} पर ईमेल करें, या खाता हटाने वाले पृष्ठ के चरण देखें।`,
          ],
        },
        {
          heading: 'बच्चे',
          body: ['सप्लाई मार्ग 18 वर्ष से कम आयु के बच्चों के लिए नहीं है। किसी बच्चे के लिए खाता न बनाएँ।'],
        },
        {
          heading: 'सुरक्षा',
          body: [
            'हम डेटा के आदान-प्रदान में एन्क्रिप्शन और अपने सिस्टम पर पहुँच नियंत्रण रखते हैं। कोई भी सेवा पूरी तरह सुरक्षित नहीं होती, इसलिए अपने फ़ोन और लॉगिन विवरण सुरक्षित रखें।',
          ],
        },
        {
          heading: 'इस नीति में बदलाव',
          body: ['बदलाव इस पृष्ठ पर प्रकाशित होंगे और ऊपर की तारीख अपडेट होगी। बड़े बदलावों की सूचना ऐप में दी जाएगी।'],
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
            `By using the Supply Marg app or website, you agree to these terms. ${OPERATOR} provides the service.`,
            'You must provide accurate information and keep your login details confidential. You are responsible for activity on your account.',
          ],
        },
        {
          heading: 'Your content',
          body: [
            'You are responsible for the delivery, billing and customer data you enter. Make sure you have the right to share customer information with us.',
            'Do not use Supply Marg for unlawful activity, to send spam, or to interfere with the service.',
          ],
        },
        {
          heading: 'Payments between suppliers and customers',
          body: [
            'Supply Marg helps record bills and payment status. Payments are made directly between customer and supplier, usually by UPI. We are not a party to those payments and do not guarantee them.',
          ],
        },
        {
          heading: 'Plans and free use',
          body: [
            'Customers use Supply Marg free of charge. Supplier plans, limits and prices are shown on the pricing section and may change with notice. Trial terms are shown at the point of sign-up.',
          ],
        },
        {
          heading: 'Sample listings',
          body: [
            'Supplier listings and prices shown on the website may be samples for preview only. They are not offers from those businesses.',
          ],
        },
        {
          heading: 'Availability and liability',
          body: [
            'We work to keep the service available but do not guarantee uninterrupted access. To the extent permitted by law, our liability is limited to the fees you paid us in the 12 months before a claim.',
          ],
        },
        {
          heading: 'Ending use',
          body: [
            'You can stop using Supply Marg at any time and delete your account using the Account deletion page. We may suspend accounts that break these terms.',
          ],
        },
        {
          heading: 'Governing law',
          body: ['These terms are governed by the laws of India. Courts at [city] have jurisdiction.'],
        },
        {
          heading: 'Contact',
          body: [`Questions about these terms: ${CONTACT_EMAIL}.`],
        },
      ],
    },
    hi: {
      title: 'उपयोग की शर्तें',
      sections: [
        {
          heading: 'सप्लाई मार्ग का उपयोग',
          body: [
            `सप्लाई मार्ग ऐप या वेबसाइट का उपयोग करके आप इन शर्तों से सहमत होते हैं। सेवा ${OPERATOR} प्रदान करता है।`,
            'आपको सही जानकारी देनी होगी और अपना लॉगिन विवरण गोपनीय रखना होगा। आपके खाते की गतिविधि की ज़िम्मेदारी आपकी है।',
          ],
        },
        {
          heading: 'आपकी सामग्री',
          body: [
            'आप जो डिलीवरी, बिलिंग और ग्राहक डेटा दर्ज करते हैं, उसकी ज़िम्मेदारी आपकी है। सुनिश्चित करें कि ग्राहक की जानकारी हमारे साथ साझा करने का आपको अधिकार है।',
            'सप्लाई मार्ग का उपयोग गैरकानूनी गतिविधि, स्पैम भेजने, या सेवा में बाधा डालने के लिए न करें।',
          ],
        },
        {
          heading: 'सप्लायर और ग्राहकों के बीच भुगतान',
          body: [
            'सप्लाई मार्ग बिल और भुगतान की स्थिति दर्ज करने में मदद करता है। भुगतान सीधे ग्राहक और सप्लायर के बीच होता है, आमतौर पर UPI से। हम उन भुगतानों के पक्षकार नहीं हैं और उनकी गारंटी नहीं देते।',
          ],
        },
        {
          heading: 'प्लान और निःशुल्क उपयोग',
          body: [
            'ग्राहक सप्लाई मार्ग निःशुल्क उपयोग करते हैं। सप्लायर के प्लान, सीमाएँ और कीमतें मूल्य निर्धारण अनुभाग में दिखाई जाती हैं और सूचना देकर बदल सकती हैं। ट्रायल की शर्तें साइन-अप के समय दिखाई जाती हैं।',
          ],
        },
        {
          heading: 'नमूना सूची',
          body: [
            'वेबसाइट पर दिखाई गई सप्लायर सूचियाँ और कीमतें केवल पूर्वावलोकन के लिए नमूना हो सकती हैं। वे उन व्यवसायों की ओर से प्रस्ताव नहीं हैं।',
          ],
        },
        {
          heading: 'उपलब्धता और दायित्व',
          body: [
            'हम सेवा उपलब्ध रखने का प्रयास करते हैं, पर निर्बाध पहुँच की गारंटी नहीं देते। कानून की अनुमति के अनुसार, हमारी देनदारी दावे से पहले के 12 महीनों में आपके द्वारा दिए गए शुल्क तक सीमित है।',
          ],
        },
        {
          heading: 'उपयोग बंद करना',
          body: [
            'आप कभी भी सप्लाई मार्ग का उपयोग बंद कर सकते हैं और खाता हटाने वाले पृष्ठ से अपना खाता हटा सकते हैं। ये शर्तें तोड़ने वाले खाते हम निलंबित कर सकते हैं।',
          ],
        },
        {
          heading: 'लागू कानून',
          body: ['ये शर्तें भारत के कानूनों के अधीन हैं। क्षेत्राधिकार [शहर] की अदालतों का होगा।'],
        },
        {
          heading: 'संपर्क',
          body: [`इन शर्तों के बारे में प्रश्न: ${CONTACT_EMAIL}।`],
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
          body: [
            'Open the Supply Marg app, go to [Profile > Settings > Delete account], and confirm. [Confirm the exact menu path with the app team before launch.]',
          ],
        },
        {
          heading: 'Request by email',
          body: [
            `If you cannot open the app, email ${CONTACT_EMAIL}. Send the email from any address, and include the mobile number linked to your Supply Marg account in the message, along with your name and city. Use the subject line "Delete my Supply Marg account".`,
            'We will verify the mobile number with a one-time code before we delete anything.',
          ],
        },
        {
          heading: 'What gets deleted',
          body: [
            'Your profile, mobile number, city and business details are deleted or anonymised.',
            'Delivery and bill records linked to your account are deleted, except records we must keep for tax, accounting or legal reasons. Those records are kept only for the period the law requires.',
          ],
        },
        {
          heading: 'How long it takes',
          body: [
            'We complete deletion within [30] days of a verified request and confirm by email once it is done.',
          ],
        },
        {
          heading: 'If you are a supplier',
          body: [
            'Customers linked to your account will lose access to their delivery and bill history in Supply Marg. Export or settle any outstanding bills before you delete your account.',
          ],
        },
      ],
    },
    hi: {
      title: 'अपना खाता हटाएँ',
      sections: [
        {
          heading: 'ऐप से हटाएँ',
          body: [
            'सप्लाई मार्ग ऐप खोलें, [प्रोफ़ाइल > सेटिंग्स > खाता हटाएँ] पर जाएँ, और पुष्टि करें। [लॉन्च से पहले ऐप टीम से सटीक मेन्यू पथ की पुष्टि करें।]',
          ],
        },
        {
          heading: 'ईमेल से अनुरोध करें',
          body: [
            `यदि आप ऐप नहीं खोल सकते, तो ${CONTACT_EMAIL} पर ईमेल करें। ईमेल किसी भी पते से भेजें, और संदेश में अपने सप्लाई मार्ग खाते से जुड़ा मोबाइल नंबर, अपना नाम और शहर लिखें। विषय में लिखें "Delete my Supply Marg account"।`,
            'कुछ भी हटाने से पहले हम एक बार के कोड से मोबाइल नंबर सत्यापित करेंगे।',
          ],
        },
        {
          heading: 'क्या हटाया जाएगा',
          body: [
            'आपकी प्रोफ़ाइल, मोबाइल नंबर, शहर और व्यवसाय का विवरण हटा या अनाम कर दिया जाएगा।',
            'आपके खाते से जुड़े डिलीवरी और बिल रिकॉर्ड हटा दिए जाएँगे, सिवाय उन रिकॉर्ड के जो कर, लेखा या कानूनी कारणों से रखने ज़रूरी हैं। वे रिकॉर्ड केवल उतनी अवधि तक रखे जाएँगे जितनी कानून माँगता है।',
          ],
        },
        {
          heading: 'इसमें कितना समय लगता है',
          body: ['सत्यापित अनुरोध के [30] दिनों के भीतर हम हटाने की प्रक्रिया पूरी करते हैं और पूरा होने पर ईमेल से पुष्टि करते हैं।'],
        },
        {
          heading: 'यदि आप सप्लायर हैं',
          body: [
            'आपके खाते से जुड़े ग्राहक सप्लाई मार्ग पर अपना डिलीवरी और बिल इतिहास खो देंगे। खाता हटाने से पहले बकाया बिल निर्यात करें या चुकता करें।',
          ],
        },
      ],
    },
  },
}

const SWITCH_LANG_HREF = (path, lang) => `${path}?lang=${lang}`

export function LegalPage({ path }) {
  const pages = PAGES[path]
  if (!pages) return null

  const params = new URLSearchParams(window.location.search)
  const lang = params.get('lang') === 'hi' ? 'hi' : 'en'
  const page = pages[lang]
  const otherLang = lang === 'en' ? 'hi' : 'en'

  return (
    <div lang={lang} className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background">
        <div className="page-container flex h-16 items-center justify-between gap-4">
          <a
            href={lang === 'hi' ? '/?lang=hi' : '/'}
            className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>{lang === 'hi' ? 'सप्लाई मार्ग पर वापस' : 'Back to Supply Marg'}</span>
          </a>

          <a
            href={SWITCH_LANG_HREF(path, otherLang)}
            hrefLang={otherLang}
            lang={otherLang}
            className="inline-flex min-h-11 items-center rounded-md border border-border px-3 text-sm font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label={lang === 'hi' ? 'Switch to English' : 'हिन्दी में देखें'}
          >
            {lang === 'hi' ? 'English' : 'हिन्दी'}
          </a>
        </div>
        <nav aria-label={LANG_LABEL[lang]} className="page-container flex flex-wrap gap-x-5 gap-y-2 pb-3 text-sm font-medium text-muted-foreground">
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

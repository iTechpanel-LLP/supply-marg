import {
  CreditCard,
  FileText,
  Scale,
  Shield,
  ShieldCheck,
  Smartphone,
  Trash2,
  UserCheck,
} from 'lucide-react'
import { LegalPageLayout } from '@/pages/LegalPageLayout'

const CONTACT_EMAIL = 'support@supplymarg.com'
const OPERATOR = 'iTechpanel LLP'

const PAGES = {
  '/privacy': {
    en: {
      eyebrow: 'Privacy & Data Protection',
      title: 'Privacy Policy',
      subtitle:
        'Clear, honest details on what Supply Marg collects, how we use and protect it, and the control you have over your account.',
      trustPills: [
        { Icon: ShieldCheck, label: 'We never sell data' },
        { Icon: CreditCard, label: 'Direct UPI payments' },
        { Icon: Trash2, label: 'Delete account anytime' },
      ],
      cta: {
        heading: 'Questions about your privacy?',
        body: `Email our team at ${CONTACT_EMAIL}, go back to the home page, or manage account deletion.`,
        secondary: { path: '/account-deletion', label: 'Account deletion', Icon: Trash2 },
      },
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
      eyebrow: 'गोपनीयता और डेटा सुरक्षा',
      title: 'गोपनीयता नीति',
      subtitle:
        'सप्लाई मार्ग कौन-सी जानकारी लेता है, उसका उपयोग और सुरक्षा कैसे करता है, और आपके खाते पर आपके अधिकार क्या हैं।',
      trustPills: [
        { Icon: ShieldCheck, label: 'डेटा कभी नहीं बेचते' },
        { Icon: CreditCard, label: 'सीधा UPI भुगतान' },
        { Icon: Trash2, label: 'कभी भी खाता हटाएँ' },
      ],
      cta: {
        heading: 'गोपनीयता से जुड़ा कोई सवाल?',
        body: `${CONTACT_EMAIL} पर ईमेल करें, होम पेज पर वापस जाएँ या खाता हटाएँ पृष्ठ देखें।`,
        secondary: { path: '/account-deletion', label: 'खाता हटाएँ', Icon: Trash2 },
      },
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
          callout: 'हम व्यक्तिगत डेटा नहीं बेचते और तृतीय-पक्ष विज्ञापन के लिए इसका उपयोग नहीं करते।',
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
  },
  '/terms': {
    en: {
      eyebrow: 'Legal · Service Terms',
      title: 'Terms of Use',
      subtitle:
        'Simple, transparent rules for suppliers, delivery staff, and customers using the Supply Marg app and website.',
      trustPills: [
        { Icon: UserCheck, label: 'Free for customers' },
        { Icon: CreditCard, label: 'Direct UPI billing' },
        { Icon: Scale, label: 'Governed by Indian law' },
      ],
      cta: {
        heading: 'Questions about our terms?',
        body: `Reach us at ${CONTACT_EMAIL}, go back to the home page, or review our Privacy Policy.`,
        secondary: { path: '/privacy', label: 'Privacy Policy', Icon: Shield },
      },
      sections: [
        {
          id: 'using-supply-marg',
          num: '01',
          heading: 'Using Supply Marg',
          body: [
            'Supply Marg helps suppliers of daily-delivery goods (such as milk, bread, dairy, fruit and flowers) run routes, deliveries and monthly bills, and lets customers follow their deliveries and bills.',
            'You must provide accurate details and keep your sign-in private. You are responsible for activity on your account.',
          ],
        },
        {
          id: 'your-content',
          num: '02',
          heading: 'Your content',
          body: [
            'You keep ownership of the data you enter, such as items, prices, customer records and reviews. You allow us to store and process it to run the service.',
            'Do not post false, abusive or unlawful content. We may remove content and suspend accounts that break these terms.',
          ],
        },
        {
          id: 'payments',
          num: '03',
          heading: 'Payments between suppliers and customers',
          body: [
            'Each supplier is responsible for its prices, delivery and refunds to its customers.',
          ],
          callout:
            'Customers pay suppliers directly (for example by UPI). Supply Marg records these payments and does not hold the money.',
        },
        {
          id: 'plans-and-free-use',
          num: '04',
          heading: 'Plans and free use',
          items: [
            'Customers use Supply Marg free of charge.',
            'Suppliers choose a plan (trial, monthly or yearly). Plan prices, customer and staff limits, and features are shown in the app and on the pricing section.',
            'Subscriptions are billed through Razorpay and invoices are available in the app.',
            'Prices may change with notice. Changes do not affect a plan that has already been paid for the current period.',
          ],
        },
        {
          id: 'listings-catalogue',
          num: '05',
          heading: 'Listings and catalogue',
          body: [
            'Catalogue items and plans shown on the website come from our live system. Listing a supplier or item is not an endorsement of that business.',
          ],
        },
        {
          id: 'availability-liability',
          num: '06',
          heading: 'Availability and liability',
          body: [
            'We work to keep Supply Marg available, but we do not guarantee uninterrupted service.',
            'To the extent allowed by law, our liability is limited to the fees you paid us in the [period] before the claim. We are not liable for losses from a supplier’s goods, delivery or pricing.',
          ],
        },
        {
          id: 'ending-use',
          num: '07',
          heading: 'Ending use',
          body: [
            'You can stop using Supply Marg and delete your account at any time (see the Account deletion page). We can suspend or close accounts that break these terms.',
          ],
        },
        {
          id: 'governing-law',
          num: '08',
          heading: 'Governing law',
          body: [
            'These terms are governed by the laws of India. Courts at [city] have exclusive jurisdiction.',
          ],
        },
        {
          id: 'contact',
          num: '09',
          heading: 'Contact',
          body: [`${OPERATOR}, [address]. Email ${CONTACT_EMAIL}.`],
        },
      ],
    },
    hi: {
      eyebrow: 'कानूनी · सेवा की शर्तें',
      title: 'उपयोग की शर्तें',
      subtitle:
        'सप्लाई मार्ग ऐप और वेबसाइट का उपयोग करने वाले सप्लायर्स, डिलीवरी स्टाफ़ और ग्राहकों के लिए सरल और स्पष्ट नियम।',
      trustPills: [
        { Icon: UserCheck, label: 'ग्राहकों के लिए मुफ़्त' },
        { Icon: CreditCard, label: 'सीधा UPI भुगतान' },
        { Icon: Scale, label: 'भारतीय कानून लागू' },
      ],
      cta: {
        heading: 'हमारी शर्तों से जुड़ा कोई सवाल?',
        body: `${CONTACT_EMAIL} पर ईमेल करें, होम पेज पर वापस जाएँ या गोपनीयता नीति देखें।`,
        secondary: { path: '/privacy', label: 'गोपनीयता नीति', Icon: Shield },
      },
      sections: [
        {
          id: 'using-supply-marg',
          num: '01',
          heading: 'सप्लाई मार्ग का उपयोग',
          body: [
            'सप्लाई मार्ग दैनिक डिलीवरी वाले सामान (जैसे दूध, ब्रेड, डेयरी, फल और फूल) के सप्लायरों को रूट, डिलीवरी और मासिक बिल चलाने में मदद करता है, और ग्राहकों को अपनी डिलीवरी और बिल देखने देता है।',
            'आपको सही जानकारी देनी होगी और अपना साइन-इन गोपनीय रखना होगा। अपने खाते की गतिविधि की ज़िम्मेदारी आपकी है।',
          ],
        },
        {
          id: 'your-content',
          num: '02',
          heading: 'आपकी सामग्री',
          body: [
            'आप अपनी दर्ज की गई जानकारी के मालिक रहते हैं, जैसे आइटम, कीमतें, ग्राहक रिकॉर्ड और समीक्षाएं। सेवा चलाने के लिए आप हमें इसे संग्रहीत और संसाधित करने की अनुमति देते हैं।',
            'झूठी, अपमानजनक या गैरकानूनी सामग्री पोस्ट न करें। इन शर्तों के उल्लंघन पर हम सामग्री हटा सकते हैं और खाते निलंबित कर सकते हैं।',
          ],
        },
        {
          id: 'payments',
          num: '03',
          heading: 'सप्लायर और ग्राहकों के बीच भुगतान',
          body: [
            'हर सप्लायर अपनी कीमतों, डिलीवरी और अपने ग्राहकों के रिफ़ंड के लिए ज़िम्मेदार है।',
          ],
          callout:
            'ग्राहक सप्लायर को सीधे भुगतान करते हैं (जैसे UPI से)। सप्लाई मार्ग इन भुगतानों को दर्ज करता है, पर पैसा अपने पास नहीं रखता।',
        },
        {
          id: 'plans-and-free-use',
          num: '04',
          heading: 'प्लान और निःशुल्क उपयोग',
          items: [
            'ग्राहक सप्लाई मार्ग का उपयोग निःशुल्क करते हैं।',
            'सप्लायर ट्रायल, मासिक या वार्षिक प्लान चुनते हैं। प्लान की कीमतें, ग्राहक और स्टाफ़ की सीमाएं और सुविधाएं ऐप और कीमत वाले भाग में दिखाई जाती हैं।',
            'सब्सक्रिप्शन का बिल Razorpay से बनता है और इनवॉइस ऐप में उपलब्ध हैं।',
            'कीमतें सूचना देकर बदली जा सकती हैं। बदलाव उस प्लान पर लागू नहीं होते जिसका वर्तमान अवधि का भुगतान हो चुका है।',
          ],
        },
        {
          id: 'listings-catalogue',
          num: '05',
          heading: 'सूची और कैटलॉग',
          body: [
            'वेबसाइट पर दिखाए गए कैटलॉग आइटम और प्लान हमारे लाइव सिस्टम से आते हैं। किसी सप्लायर या आइटम को सूची में दिखाना उस व्यवसाय का समर्थन नहीं है।',
          ],
        },
        {
          id: 'availability-liability',
          num: '06',
          heading: 'उपलब्धता और दायित्व',
          body: [
            'हम सप्लाई मार्ग को उपलब्ध रखने का प्रयास करते हैं, पर निरंतर सेवा की गारंटी नहीं देते।',
            'कानून की अनुमति की सीमा तक, हमारी देनदारी दावे से पहले [अवधि] में आपके द्वारा दिए गए शुल्क तक सीमित है। सप्लायर के सामान, डिलीवरी या कीमत से होने वाले नुकसान के लिए हम ज़िम्मेदार नहीं हैं।',
          ],
        },
        {
          id: 'ending-use',
          num: '07',
          heading: 'उपयोग बंद करना',
          body: [
            'आप कभी भी सप्लाई मार्ग का उपयोग बंद कर सकते हैं और अपना खाता हटा सकते हैं (खाता हटाएँ पृष्ठ देखें)। इन शर्तों के उल्लंघन पर हम खाते निलंबित या बंद कर सकते हैं।',
          ],
        },
        {
          id: 'governing-law',
          num: '08',
          heading: 'लागू कानून',
          body: [
            'ये शर्तें भारत के कानूनों से शासित हैं। [शहर] की अदालतों का विशेष क्षेत्राधिकार होगा।',
          ],
        },
        {
          id: 'contact',
          num: '09',
          heading: 'संपर्क',
          body: [`${OPERATOR}, [पता]। ईमेल ${CONTACT_EMAIL}।`],
        },
      ],
    },
  },
  '/account-deletion': {
    en: {
      eyebrow: 'Account & Data Controls',
      title: 'Delete your account',
      subtitle:
        'How to permanently delete your Supply Marg account, what data gets removed, and what records are retained for accounting.',
      trustPills: [
        { Icon: Smartphone, label: 'Delete right in app' },
        { Icon: Trash2, label: 'Clear data removal' },
        { Icon: ShieldCheck, label: 'OTP verified request' },
      ],
      cta: {
        heading: 'Need help deleting your account?',
        body: `Email ${CONTACT_EMAIL} with your registered mobile number, go back to home, or review our Privacy Policy.`,
        secondary: { path: '/privacy', label: 'Privacy Policy', Icon: FileText },
      },
      sections: [
        {
          id: 'delete-from-app',
          num: '01',
          heading: 'Delete from the app',
          body: [
            'Open the app, go to your profile, and choose Delete account. You will confirm with a one-time password sent to your registered number.',
          ],
        },
        {
          id: 'request-by-email',
          num: '02',
          heading: 'Request by email',
          body: [
            `If you cannot open the app, email ${CONTACT_EMAIL} from the address you use with us, or write to us with the mobile number on your account and the reason for deletion (optional).`,
            'For security, we may ask you to verify the request before we act on it.',
          ],
        },
        {
          id: 'what-gets-deleted',
          num: '03',
          heading: 'What gets deleted',
          items: [
            'Removed: your profile (email, address, alternate number, map location), devices and push tokens, sign-in sessions, notifications, connection requests and leads, supplier reviews you wrote, and support tickets for the role you are leaving.',
            'Released: your mobile number is detached from the account so it can be used for a new account later.',
            'Kept for legal and accounting reasons: payment, invoice, subscription, and delivery history, and any records other parties need to settle bills. These are kept for [retention period].',
          ],
        },
        {
          id: 'how-long',
          num: '04',
          heading: 'How long it takes',
          body: [
            'We review requests within [number] working days. Once approved, the removal runs as one batch and cannot be undone.',
          ],
          callout:
            '[Confirm before launch: whether outstanding bills must be settled before deletion.] Download your bill records before you request deletion.',
        },
        {
          id: 'if-supplier',
          num: '05',
          heading: 'If you are a supplier',
          items: [
            'Deleting a supplier account also removes your business settings, payment (UPI) details, items, routes, staff assignments and reviews.',
            'Your customers keep their delivery and bill history, and any unpaid bills must be settled before deletion. Supplier plan invoices are kept for accounting.',
          ],
        },
      ],
    },
    hi: {
      eyebrow: 'खाता और डेटा नियंत्रण',
      title: 'अपना खाता हटाएँ',
      subtitle:
        'अपना सप्लाई मार्ग खाता स्थायी रूप से कैसे हटाएँ, कौन-सा डेटा हटाया जाएगा और कौन-सा रिकॉर्ड लेखा के लिए सुरक्षित रखा जाता है।',
      trustPills: [
        { Icon: Smartphone, label: 'सीधे ऐप से हटाएँ' },
        { Icon: Trash2, label: 'साफ़ डेटा निष्कासन' },
        { Icon: ShieldCheck, label: 'OTP से सत्यापित अनुरोध' },
      ],
      cta: {
        heading: 'खाता हटाने में मदद चाहिए?',
        body: `अपने पंजीकृत मोबाइल नंबर के साथ ${CONTACT_EMAIL} पर ईमेल करें, होम पर वापस जाएँ या गोपनीयता नीति देखें।`,
        secondary: { path: '/privacy', label: 'गोपनीयता नीति', Icon: FileText },
      },
      sections: [
        {
          id: 'delete-from-app',
          num: '01',
          heading: 'ऐप से हटाएँ',
          body: [
            'ऐप खोलें, प्रोफ़ाइल पर जाएं और "खाता हटाएं" चुनें। पंजीकृत नंबर पर भेजे गए वन-टाइम पासवर्ड से पुष्टि करें।',
          ],
        },
        {
          id: 'request-by-email',
          num: '02',
          heading: 'ईमेल से अनुरोध करें',
          body: [
            `अगर ऐप नहीं खुल रहा, तो जिस ईमेल से आप हमारे साथ हैं उससे ${CONTACT_EMAIL} पर लिखें, या अपने खाते के मोबाइल नंबर और (वैकल्पिक) कारण के साथ संदेश भेजें।`,
            'सुरक्षा के लिए, कार्रवाई से पहले हम अनुरोध की पुष्टि मांग सकते हैं।',
          ],
        },
        {
          id: 'what-gets-deleted',
          num: '03',
          heading: 'क्या हटाया जाएगा',
          items: [
            'हटाया जाएगा: आपकी प्रोफ़ाइल (ईमेल, पता, दूसरा नंबर, मैप स्थान), डिवाइस और पुश टोकन, साइन-इन सेशन, नोटिफ़िकेशन, कनेक्शन अनुरोध और लीड, आपकी लिखी सप्लायर समीक्षाएं, और जिस भूमिका को छोड़ रहे हैं उसके सहायता टिकट।',
            'मुक्त किया जाएगा: आपका मोबाइल नंबर खाते से अलग कर दिया जाएगा, ताकि भविष्य में नए खाते के लिए उपलब्ध हो।',
            'कानूनी और लेखा कारणों से रखा जाएगा: भुगतान, इनवॉइस, सब्सक्रिप्शन और डिलीवरी इतिहास, और बिल निपटाने के लिए ज़रूरी रिकॉर्ड। ये [अवधि] तक रखे जाएंगे।',
          ],
        },
        {
          id: 'how-long',
          num: '04',
          heading: 'इसमें कितना समय लगता है',
          body: [
            'हम [संख्या] कार्यदिवसों में अनुरोध की समीक्षा करते हैं। स्वीकृति के बाद हटाने की प्रक्रिया एक साथ होती है और इसे पूर्ववत नहीं किया जा सकता।',
          ],
          callout:
            '[पुष्टि करें: बकाया बिल चुकाने अनिवार्य हैं या नहीं।] अनुरोध से पहले अपने बिल रिकॉर्ड डाउनलोड कर लें।',
        },
        {
          id: 'if-supplier',
          num: '05',
          heading: 'यदि आप सप्लायर हैं',
          items: [
            'सप्लायर खाता हटाने पर आपकी व्यवसाय सेटिंग्स, भुगतान (UPI) विवरण, आइटम, रूट, स्टाफ़ असाइनमेंट और समीक्षाएं भी हट जाती हैं।',
            'आपके ग्राहकों के पास डिलीवरी और बिल इतिहास रहेगा। [पुष्टि करें: हटाने से पहले बकाया बिल चुकाने अनिवार्य हैं या नहीं।] सप्लायर प्लान के इनवॉइस लेखा के लिए रखे जाएंगे।',
          ],
        },
      ],
    },
  },
  '/support': {
    en: {
      eyebrow: 'Help & Support',
      title: 'Support',
      subtitle:
        'Get help with sign-in, daily deliveries, monthly bills, UPI payments, supplier plans, or your Supply Marg account.',
      trustPills: [
        { Icon: ShieldCheck, label: 'In-app support tickets' },
        { Icon: Smartphone, label: 'English & Hindi help' },
        { Icon: CreditCard, label: 'Direct UPI billing guidance' },
      ],
      cta: {
        heading: 'Still need help?',
        body: `Email ${CONTACT_EMAIL} with your registered mobile number and a short description of your issue.`,
        secondary: { path: '/account-deletion', label: 'Account deletion', Icon: Trash2 },
      },
      sections: [
        {
          id: 'contact-support',
          num: '01',
          heading: 'Contact our team',
          body: [
            `Reach Supply Marg support by email at ${CONTACT_EMAIL}, or raise a support ticket directly inside the app.`,
            'To help us resolve your issue faster, include your registered mobile number, your role (supplier, customer, or delivery staff), and a brief summary or screenshot of the issue.',
          ],
        },
        {
          id: 'account-signin',
          num: '02',
          heading: 'Account & sign-in help',
          items: [
            'OTP sign-in: make sure your 10-digit mobile number is entered correctly and your phone has network coverage to receive SMS.',
            'Temporary lock: after repeated failed sign-in attempts, your account locks briefly for security. Wait a few minutes before trying again.',
            'Profile updates: update your name, address, preferred language, and delivery location anytime inside the app.',
          ],
        },
        {
          id: 'deliveries-routes',
          num: '03',
          heading: 'Deliveries, routes & staff',
          items: [
            'Missing or wrong entry: suppliers can correct daily delivery quantities and mark skipped days in the delivery log.',
            'Routes and shifts: suppliers can assign morning or evening routes to delivery staff and track completed rounds.',
            'Customer requests: new connection requests appear in the supplier dashboard for review and acceptance.',
          ],
        },
        {
          id: 'bills-payments',
          num: '04',
          heading: 'Bills & UPI payments',
          items: [
            'Direct payments: customers pay suppliers directly (for example via UPI). Supply Marg records these payments and does not hold the money.',
            'Payment status: every recorded payment shows a clear status — pending, confirmed, or denied with a reason if denied.',
            'Corrections: if a payment entry looks wrong, submit a payment correction request with remarks inside the app.',
          ],
          callout:
            'For refunds, pricing, or delivery disputes, please contact your supplier directly.',
        },
        {
          id: 'plans-invoices',
          num: '05',
          heading: 'Supplier plans & invoices',
          items: [
            'Customers use Supply Marg free of charge. Only suppliers subscribe to monthly or yearly plans.',
            'Supplier plan payments are billed via Razorpay, and subscription invoices are available inside the app.',
            'Questions about customer or staff limits on your plan can be raised through an in-app support ticket.',
          ],
        },
        {
          id: 'privacy-deletion',
          num: '06',
          heading: 'Privacy & account deletion',
          items: [
            'To permanently delete your account, open your profile in the app and choose Delete account (confirmed via OTP).',
            'If you cannot access the app, review our Account deletion page or email your request from your registered address.',
            `For privacy questions or data requests, email ${CONTACT_EMAIL}.`,
          ],
        },
      ],
    },
    hi: {
      eyebrow: 'मदद और सहायता',
      title: 'सहायता',
      subtitle:
        'साइन-इन, दैनिक डिलीवरी, मासिक बिल, UPI भुगतान, सप्लायर प्लान या अपने सप्लाई मार्ग खाते से जुड़ी किसी भी मदद के लिए।',
      trustPills: [
        { Icon: ShieldCheck, label: 'ऐप में सपोर्ट टिकट' },
        { Icon: Smartphone, label: 'अंग्रेज़ी और हिन्दी सहायता' },
        { Icon: CreditCard, label: 'सीधी UPI बिलिंग मदद' },
      ],
      cta: {
        heading: 'अभी भी मदद चाहिए?',
        body: `अपने पंजीकृत मोबाइल नंबर और समस्या के संक्षिप्त विवरण के साथ ${CONTACT_EMAIL} पर ईमेल करें।`,
        secondary: { path: '/account-deletion', label: 'खाता हटाएँ', Icon: Trash2 },
      },
      sections: [
        {
          id: 'contact-support',
          num: '01',
          heading: 'हमारी टीम से संपर्क करें',
          body: [
            `सप्लाई मार्ग सहायता टीम से ${CONTACT_EMAIL} पर ईमेल द्वारा संपर्क करें, या सीधे ऐप के अंदर से सपोर्ट टिकट बनाएँ।`,
            'जल्दी समाधान के लिए ईमेल में अपना पंजीकृत मोबाइल नंबर, अपनी भूमिका (सप्लायर, ग्राहक या डिलीवरी स्टाफ़) और समस्या का संक्षिप्त विवरण लिखें।',
          ],
        },
        {
          id: 'account-signin',
          num: '02',
          heading: 'खाता और साइन-इन सहायता',
          items: [
            'OTP साइन-इन: जांचें कि आपका 10-अंकों का मोबाइल नंबर सही है और SMS प्राप्त करने के लिए नेटवर्क उपलब्ध है।',
            'अस्थायी लॉक: बार-बार विफल प्रयासों के बाद सुरक्षा के लिए खाता थोड़ी देर के लिए लॉक हो जाता है। कुछ मिनट बाद पुनः प्रयास करें।',
            'प्रोफ़ाइल अपडेट: आप ऐप में अपना नाम, पता, पसंदीदा भाषा और डिलीवरी लोकेशन कभी भी अपडेट कर सकते हैं।',
          ],
        },
        {
          id: 'deliveries-routes',
          num: '03',
          heading: 'डिलीवरी, रूट और स्टाफ़',
          items: [
            'गलत या छूटी हुई एंट्री: सप्लायर दैनिक डिलीवरी लॉग में मात्रा सुधार सकते हैं और स्किप किए गए दिन मार्क कर सकते हैं।',
            'रूट और शिफ्ट: सप्लायर सुबह या शाम की शिफ्ट के रूट डिलीवरी स्टाफ़ को सौंप सकते हैं और राउंड ट्रैक कर सकते हैं।',
            'कनेक्शन अनुरोध: ग्राहकों के नए अनुरोध सप्लायर डैशबोर्ड में दिखाई देते हैं।',
          ],
        },
        {
          id: 'bills-payments',
          num: '04',
          heading: 'बिल और UPI भुगतान',
          items: [
            'सीधा भुगतान: ग्राहक सीधे सप्लायर को भुगतान करते हैं (जैसे UPI से)। सप्लाई मार्ग पैसा अपने पास नहीं रखता।',
            'भुगतान स्थिति: हर दर्ज भुगतान की स्पष्ट स्थिति दिखती है — पेंडिंग, कन्फर्म्ड या कारण के साथ अस्वीकृत।',
            'सुधार अनुरोध: यदि कोई भुगतान एंट्री गलत लगे, तो ऐप में टिप्पणी के साथ सुधार का अनुरोध भेजें।',
          ],
          callout:
            'रिफ़ंड, कीमत या डिलीवरी से जुड़े सवालों के लिए कृपया सीधे अपने सप्लायर से संपर्क करें।',
        },
        {
          id: 'plans-invoices',
          num: '05',
          heading: 'सप्लायर प्लान और इनवॉइस',
          items: [
            'ग्राहक सप्लाई मार्ग का उपयोग निःशुल्क करते हैं। केवल सप्लायर मासिक या वार्षिक प्लान लेते हैं।',
            'सप्लायर प्लान का भुगतान Razorpay से होता है और सब्सक्रिप्शन इनवॉइस ऐप में उपलब्ध हैं।',
            'प्लान में ग्राहक या स्टाफ़ की सीमा से जुड़े किसी भी सवाल के लिए ऐप में सपोर्ट टिकट बनाएँ।',
          ],
        },
        {
          id: 'privacy-deletion',
          num: '06',
          heading: 'गोपनीयता और खाता हटाना',
          items: [
            'खाता स्थायी रूप से हटाने के लिए ऐप में प्रोफ़ाइल खोलें और "खाता हटाएं" चुनें (OTP द्वारा पुष्टि)।',
            'यदि ऐप नहीं खुल रहा है, तो खाता हटाएँ पृष्ठ देखें या अपने पंजीकृत ईमेल से अनुरोध भेजें।',
            `गोपनीयता से जुड़े किसी भी सवाल के लिए ${CONTACT_EMAIL} पर ईमेल करें।`,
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

  return (
    <LegalPageLayout
      activePath={path}
      lang={lang}
      switchLangHref={SWITCH_LANG_HREF(path, otherLang)}
      dark={dark}
      onToggleDark={onToggleDark}
      pageCopy={page}
      trustPills={page.trustPills}
      cta={page.cta}
    />
  )
}

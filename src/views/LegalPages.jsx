'use client'

import { useEffect } from 'react'
import { useClientValue } from '@/hooks/useClientValue'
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
import { LegalPageLayout } from '@/views/LegalPageLayout'

const CONTACT_EMAIL = 'support@supplymarg.com'
const OPERATOR = 'iTechpanel LLP'

const PAGES = {
  '/privacy': {
    en: {
      eyebrow: 'Privacy & Data Protection',
      title: 'Privacy Policy',
      subtitle:
        'How Supply Marg collects, uses, and protects your information across our app and website.',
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
            `Supply Marg is operated by ${OPERATOR}. This policy covers the Supply Marg mobile app and website.`,
            `For any privacy question or request, contact us at ${CONTACT_EMAIL}.`,
          ],
        },
        {
          id: 'what-we-collect',
          num: '02',
          heading: 'What we collect',
          items: [
            'Account details: mobile number (for OTP sign-in), name, profile photo, and preferred language.',
            'Delivery details: email, address, optional alternate phone number, and delivery location coordinates.',
            'Device details: device identifier, app and OS version, and push-notification settings.',
            'Sign-in and security: OTP requests, session records, and failed sign-in attempts.',
            'Deliveries and payments: delivery logs, items, quantities, routes, shifts, and recorded payments (amount, method, UPI ID, remarks, and proof).',
            'Support and feedback: support tickets, connection requests, and supplier reviews.',
            'Website requests: item details submitted through the product request form (item name and unit), and enquiries sent through the contact form (name, mobile number, business type, city, and message).',
          ],
        },
        {
          id: 'how-we-use-it',
          num: '03',
          heading: 'How we use it',
          body: [
            'We use your information to sign you in, run daily delivery records, calculate monthly bills, record payments, send essential notifications, answer support tickets, and protect accounts from misuse.',
          ],
          callout: 'We do not sell personal data or use it for third-party advertising.',
        },
        {
          id: 'who-sees-your-data',
          num: '04',
          heading: 'Who sees your data',
          items: [
            'Connected suppliers see the details needed to deliver and bill you: your name, phone number, address, delivery records, and payments.',
            'Supply Marg staff access account data only to provide support and maintain service quality.',
            'Trusted service providers help us run payments, push notifications, and cloud hosting.',
          ],
        },
        {
          id: 'retention',
          num: '05',
          heading: 'How long we keep it',
          items: [
            'While your account is active, we keep your data to run the service.',
            'Transaction, invoice, and delivery records may be retained as needed for accounting, tax, and dispute resolution.',
            'Security and sign-in logs are kept only as long as needed to protect accounts.',
          ],
        },
        {
          id: 'your-rights',
          num: '06',
          heading: 'Your rights',
          items: [
            'View and update your profile directly in the app, and delete your account anytime.',
            'Turn off push notifications in your device settings whenever you prefer.',
            `Reach us at ${CONTACT_EMAIL} for any other privacy request.`,
          ],
        },
        {
          id: 'security',
          num: '07',
          heading: 'Security',
          body: [
            'Sign-in uses one-time passwords (OTP). Session tokens are stored securely as hashes, expire automatically, and can be revoked. Repeated failed attempts temporarily lock the account.',
            'If you suspect unauthorised access, please contact us right away.',
          ],
        },
        {
          id: 'changes',
          num: '08',
          heading: 'Changes to this policy',
          body: [
            'Updates will be posted on this page. Material changes will be notified inside the app before they take effect.',
          ],
        },
      ],
    },
    hi: {
      eyebrow: 'गोपनीयता और डेटा सुरक्षा',
      title: 'गोपनीयता नीति',
      subtitle:
        'सप्लाई मार्ग ऐप और वेबसाइट पर आपकी जानकारी कैसे एकत्र, उपयोग और सुरक्षित रखी जाती है।',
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
            `सप्लाई मार्ग का संचालन ${OPERATOR} करता है। यह नीति सप्लाई मार्ग ऐप और वेबसाइट पर लागू होती है।`,
            `किसी भी गोपनीयता प्रश्न या अनुरोध के लिए ${CONTACT_EMAIL} पर संपर्क करें।`,
          ],
        },
        {
          id: 'what-we-collect',
          num: '02',
          heading: 'हम कौन-सी जानकारी लेते हैं',
          items: [
            'खाता विवरण: मोबाइल नंबर (OTP साइन-इन के लिए), नाम, प्रोफ़ाइल फ़ोटो और पसंदीदा भाषा।',
            'डिलीवरी विवरण: ईमेल, पता, वैकल्पिक दूसरा फ़ोन नंबर और डिलीवरी लोकेशन।',
            'डिवाइस विवरण: डिवाइस पहचानकर्ता, ऐप और OS संस्करण, तथा पुश-नोटिफ़िकेशन सेटिंग्स।',
            'साइन-इन और सुरक्षा: OTP अनुरोध, सेशन रिकॉर्ड और विफल साइन-इन प्रयास।',
            'डिलीवरी और भुगतान: डिलीवरी लॉग, आइटम, मात्रा, रूट, शिफ्ट और दर्ज भुगतान (राशि, तरीका, UPI ID, टिप्पणी और प्रमाण)।',
            'सहायता और फ़ीडबैक: सपोर्ट टिकट, कनेक्शन अनुरोध और सप्लायर समीक्षाएँ।',
            'वेबसाइट अनुरोध: प्रोडक्ट अनुरोध फ़ॉर्म से भेजे गए विवरण (आइटम नाम और यूनिट), तथा संपर्क फ़ॉर्म की पूछताछ (नाम, मोबाइल नंबर, व्यवसाय प्रकार, शहर और संदेश)।',
          ],
        },
        {
          id: 'how-we-use-it',
          num: '03',
          heading: 'हम जानकारी का उपयोग कैसे करते हैं',
          body: [
            'साइन-इन करने, दैनिक डिलीवरी रिकॉर्ड रखने, मासिक बिल बनाने, भुगतान दर्ज करने, ज़रूरी नोटिफ़िकेशन भेजने, सपोर्ट टिकटों का जवाब देने और खातों की सुरक्षा के लिए।',
          ],
          callout: 'हम व्यक्तिगत डेटा नहीं बेचते और तृतीय-पक्ष विज्ञापन के लिए इसका उपयोग नहीं करते।',
        },
        {
          id: 'who-sees-your-data',
          num: '04',
          heading: 'आपका डेटा कौन देखता है',
          items: [
            'आपसे जुड़े सप्लायर डिलीवरी और बिलिंग के लिए ज़रूरी विवरण देखते हैं: नाम, फ़ोन नंबर, पता, डिलीवरी रिकॉर्ड और भुगतान।',
            'सप्लाई मार्ग के कर्मचारी केवल सहायता और सेवा गुणवत्ता के लिए खाता डेटा देखते हैं।',
            'विश्वसनीय सेवा प्रदाता भुगतान, पुश नोटिफ़िकेशन और क्लाउड होस्टिंग में हमारी मदद करते हैं।',
          ],
        },
        {
          id: 'retention',
          num: '05',
          heading: 'हम डेटा कितने समय तक रखते हैं',
          items: [
            'जब तक आपका खाता सक्रिय है, सेवा चलाने के लिए आपका डेटा सुरक्षित रखा जाता है।',
            'लेखा, कर और विवाद समाधान के लिए आवश्यक लेन-देन, इनवॉइस और डिलीवरी रिकॉर्ड रखे जा सकते हैं।',
            'सुरक्षा और साइन-इन लॉग केवल खाते की सुरक्षा के लिए आवश्यक समय तक रखे जाते हैं।',
          ],
        },
        {
          id: 'your-rights',
          num: '06',
          heading: 'आपके अधिकार',
          items: [
            'आप ऐप में अपनी प्रोफ़ाइल कभी भी देख और अपडेट कर सकते हैं, और अपना खाता हटा सकते हैं।',
            'आप डिवाइस सेटिंग्स से पुश नोटिफ़िकेशन कभी भी बंद कर सकते हैं।',
            `किसी भी अन्य गोपनीयता अनुरोध के लिए ${CONTACT_EMAIL} पर ईमेल करें।`,
          ],
        },
        {
          id: 'security',
          num: '07',
          heading: 'सुरक्षा',
          body: [
            'साइन-इन वन-टाइम पासवर्ड (OTP) से होता है। सेशन टोकन सुरक्षित हैश के रूप में संग्रहीत होते हैं, समय पर समाप्त होते हैं और रद्द किए जा सकते हैं। बार-बार विफल प्रयासों पर खाता कुछ समय के लिए लॉक हो जाता है।',
            'यदि आपको लगे कि आपका खाता असुरक्षित है, तो तुरंत हमें बताएं।',
          ],
        },
        {
          id: 'changes',
          num: '08',
          heading: 'इस नीति में बदलाव',
          body: [
            'बदलाव इस पृष्ठ पर प्रकाशित होंगे। महत्वपूर्ण बदलावों की सूचना लागू होने से पहले ऐप में दी जाएगी।',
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
        'Simple, transparent rules for suppliers, delivery staff, and customers using Supply Marg.',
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
            'Supply Marg helps daily-delivery suppliers run routes, deliveries, and monthly bills, and lets customers track their deliveries and bills.',
            'Please provide accurate details and keep your sign-in private. You are responsible for activity on your account.',
          ],
        },
        {
          id: 'your-content',
          num: '02',
          heading: 'Your content',
          body: [
            'You retain ownership of the data you enter, such as items, customer records, and reviews. You allow us to store and process it to run the service.',
            'Do not post false, abusive, or unlawful content. We may suspend accounts that violate these terms.',
          ],
        },
        {
          id: 'payments',
          num: '03',
          heading: 'Payments between suppliers and customers',
          body: [
            'Each supplier is responsible for its pricing, delivery, and refunds to its customers.',
          ],
          callout:
            'Customers pay suppliers directly (for example by UPI). Supply Marg records payments and does not hold the money.',
        },
        {
          id: 'plans-and-free-use',
          num: '04',
          heading: 'Plans and free use',
          items: [
            'Customers use Supply Marg free of charge.',
            'Suppliers choose a trial, monthly, or yearly plan. Plan limits and features are shown inside the app and on our pricing section.',
            'Subscriptions are billed through Razorpay with invoices available in the app.',
          ],
        },
        {
          id: 'availability',
          num: '05',
          heading: 'Availability',
          body: [
            'We work to keep Supply Marg reliable and available, though uninterrupted service cannot be guaranteed.',
            'We are not liable for losses arising from a supplier’s goods, pricing, or delivery.',
          ],
        },
        {
          id: 'ending-use',
          num: '06',
          heading: 'Ending use',
          body: [
            'You may stop using Supply Marg and delete your account at any time. We may suspend or close accounts that breach these terms.',
          ],
        },
        {
          id: 'governing-law',
          num: '07',
          heading: 'Governing law',
          body: [
            `These terms are governed by the laws of India. Questions may be directed to ${CONTACT_EMAIL}.`,
          ],
        },
      ],
    },
    hi: {
      eyebrow: 'कानूनी · सेवा की शर्तें',
      title: 'उपयोग की शर्तें',
      subtitle:
        'सप्लाई मार्ग का उपयोग करने वाले सप्लायर्स, डिलीवरी स्टाफ़ और ग्राहकों के लिए सरल और स्पष्ट नियम।',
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
            'सप्लाई मार्ग दैनिक डिलीवरी सप्लायरों को रूट, डिलीवरी और मासिक बिल चलाने में मदद करता है, और ग्राहकों को अपनी डिलीवरी व बिल देखने देता है।',
            'कृपया सही जानकारी दें और अपना साइन-इन गोपनीय रखें। अपने खाते की गतिविधि की ज़िम्मेदारी आपकी है।',
          ],
        },
        {
          id: 'your-content',
          num: '02',
          heading: 'आपकी सामग्री',
          body: [
            'आप अपनी दर्ज की गई जानकारी (आइटम, ग्राहक रिकॉर्ड और समीक्षाएँ) के मालिक रहते हैं। सेवा चलाने के लिए आप हमें इसे संसाधित करने की अनुमति देते हैं।',
            'झूठी, अपमानजनक या गैरकानूनी सामग्री पोस्ट न करें। उल्लंघन करने वाले खाते निलंबित किए जा सकते हैं।',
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
            'ग्राहक सप्लायर को सीधे भुगतान करते हैं (जैसे UPI से)। सप्लाई मार्ग भुगतान दर्ज करता है, पैसा अपने पास नहीं रखता।',
        },
        {
          id: 'plans-and-free-use',
          num: '04',
          heading: 'प्लान और निःशुल्क उपयोग',
          items: [
            'ग्राहक सप्लाई मार्ग का उपयोग निःशुल्क करते हैं।',
            'सप्लायर ट्रायल, मासिक या वार्षिक प्लान चुनते हैं। सीमाएँ और सुविधाएँ ऐप और कीमत वाले भाग में दिखाई जाती हैं।',
            'सब्सक्रिप्शन का बिल Razorpay से बनता है और इनवॉइस ऐप में उपलब्ध हैं।',
          ],
        },
        {
          id: 'availability',
          num: '05',
          heading: 'उपलब्धता',
          body: [
            'हम सप्लाई मार्ग को उपलब्ध और भरोसेमंद रखने का प्रयास करते हैं, पर निरंतर सेवा की गारंटी नहीं देते।',
            'सप्लायर के सामान, कीमत या डिलीवरी से होने वाले नुकसान के लिए हम ज़िम्मेदार नहीं हैं।',
          ],
        },
        {
          id: 'ending-use',
          num: '06',
          heading: 'उपयोग बंद करना',
          body: [
            'आप कभी भी सप्लाई मार्ग का उपयोग बंद कर सकते हैं और अपना खाता हटा सकते हैं। इन शर्तों के उल्लंघन पर खाते बंद किए जा सकते हैं।',
          ],
        },
        {
          id: 'governing-law',
          num: '07',
          heading: 'लागू कानून',
          body: [
            `ये शर्तें भारत के कानूनों से शासित हैं। किसी भी प्रश्न के लिए ${CONTACT_EMAIL} पर संपर्क करें।`,
          ],
        },
      ],
    },
  },
  '/account-deletion': {
    en: {
      eyebrow: 'Account & Data Controls',
      title: 'Delete your account',
      subtitle:
        'How to permanently delete your Supply Marg account and what happens to your data.',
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
            'Open the app, go to your profile, and select Delete account. Confirm using the one-time password (OTP) sent to your registered mobile number.',
          ],
        },
        {
          id: 'request-by-email',
          num: '02',
          heading: 'Request by email',
          body: [
            `If you cannot open the app, email ${CONTACT_EMAIL} with your registered mobile number. We may verify the request for security before taking action.`,
          ],
        },
        {
          id: 'what-gets-deleted',
          num: '03',
          heading: 'What gets deleted',
          items: [
            'Removed: profile details, devices, push tokens, sign-in sessions, notifications, connection requests, reviews, and support tickets for that role.',
            'Released: your mobile number is detached so it can be used again later.',
            'Retained: payment, invoice, subscription, and delivery history required for accounting and settling records.',
          ],
        },
        {
          id: 'if-supplier',
          num: '04',
          heading: 'If you are a supplier',
          items: [
            'Deleting a supplier account removes your business settings, UPI details, items, routes, and staff assignments.',
            'Your customers keep their past delivery and bill history. Please download your records before submitting a deletion request.',
          ],
        },
      ],
    },
    hi: {
      eyebrow: 'खाता और डेटा नियंत्रण',
      title: 'अपना खाता हटाएँ',
      subtitle:
        'अपना सप्लाई मार्ग खाता स्थायी रूप से कैसे हटाएँ और आपके डेटा के साथ क्या होता है।',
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
            'ऐप खोलें, प्रोफ़ाइल पर जाएँ और "खाता हटाएं" चुनें। अपने पंजीकृत मोबाइल नंबर पर भेजे गए OTP से पुष्टि करें।',
          ],
        },
        {
          id: 'request-by-email',
          num: '02',
          heading: 'ईमेल से अनुरोध करें',
          body: [
            `यदि ऐप नहीं खुल रहा है, तो अपने पंजीकृत मोबाइल नंबर के साथ ${CONTACT_EMAIL} पर ईमेल करें। सुरक्षा के लिए हम कार्रवाई से पहले अनुरोध की पुष्टि कर सकते हैं।`,
          ],
        },
        {
          id: 'what-gets-deleted',
          num: '03',
          heading: 'क्या हटाया जाएगा',
          items: [
            'हटाया जाएगा: प्रोफ़ाइल विवरण, डिवाइस, पुश टोकन, साइन-इन सेशन, नोटिफ़िकेशन, कनेक्शन अनुरोध, समीक्षाएँ और सहायता टिकट।',
            'मुक्त किया जाएगा: आपका मोबाइल नंबर खाते से अलग कर दिया जाएगा ताकि भविष्य में फिर उपयोग हो सके।',
            'सुरक्षित रखा जाएगा: लेखा और बिल रिकॉर्ड के लिए आवश्यक भुगतान, इनवॉइस, सब्सक्रिप्शन और डिलीवरी इतिहास।',
          ],
        },
        {
          id: 'if-supplier',
          num: '04',
          heading: 'यदि आप सप्लायर हैं',
          items: [
            'सप्लायर खाता हटाने पर व्यवसाय सेटिंग्स, UPI विवरण, आइटम, रूट और स्टाफ़ असाइनमेंट हट जाते हैं।',
            'आपके ग्राहकों के पास पिछला डिलीवरी और बिल इतिहास सुरक्षित रहेगा। कृपया खाता हटाने से पहले अपने रिकॉर्ड डाउनलोड कर लें।',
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
        'Get help with sign-in, daily deliveries, monthly bills, UPI payments, supplier plans, or your account.',
      trustPills: [
        { Icon: ShieldCheck, label: 'In-app support tickets' },
        { Icon: Smartphone, label: 'English & Hindi help' },
        { Icon: CreditCard, label: 'Direct UPI billing help' },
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
            `Reach Supply Marg support at ${CONTACT_EMAIL}, or raise a support ticket directly inside the app.`,
            'Include your registered mobile number and role (supplier, customer, or delivery staff) so we can help faster.',
          ],
        },
        {
          id: 'account-signin',
          num: '02',
          heading: 'Account & sign-in',
          items: [
            'OTP sign-in: check that your 10-digit mobile number is correct and SMS network is available.',
            'Temporary lock: after repeated failed attempts, wait a few minutes before trying again.',
            'Profile updates: edit your name, address, language, and delivery location anytime in the app.',
          ],
        },
        {
          id: 'bills-payments',
          num: '03',
          heading: 'Bills & UPI payments',
          items: [
            'Customers pay suppliers directly (for example via UPI). Supply Marg records these payments and does not hold the money.',
            'Every payment shows its status: pending, confirmed, or denied with a reason.',
            'For wrong entries, submit a payment correction request directly in the app.',
          ],
          callout:
            'For refunds, pricing, or delivery disputes, please contact your supplier directly.',
        },
        {
          id: 'plans-deletion',
          num: '04',
          heading: 'Plans & account deletion',
          items: [
            'Customers use Supply Marg free of charge. Only suppliers subscribe to monthly or yearly plans.',
            'Supplier plan payments are billed via Razorpay with invoices available in the app.',
            'To delete your account, open your profile in the app and choose Delete account (confirmed via OTP).',
          ],
        },
      ],
    },
    hi: {
      eyebrow: 'मदद और सहायता',
      title: 'सहायता',
      subtitle:
        'साइन-इन, दैनिक डिलीवरी, मासिक बिल, UPI भुगतान, सप्लायर प्लान या अपने खाते से जुड़ी मदद के लिए।',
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
            `सप्लाई मार्ग सहायता टीम से ${CONTACT_EMAIL} पर संपर्क करें, या सीधे ऐप के अंदर से सपोर्ट टिकट बनाएँ।`,
            'जल्दी समाधान के लिए अपना पंजीकृत मोबाइल नंबर और भूमिका (सप्लायर, ग्राहक या डिलीवरी स्टाफ़) लिखें।',
          ],
        },
        {
          id: 'account-signin',
          num: '02',
          heading: 'खाता और साइन-इन',
          items: [
            'OTP साइन-इन: जांचें कि आपका 10-अंकों का मोबाइल नंबर सही है और SMS नेटवर्क उपलब्ध है।',
            'अस्थायी लॉक: बार-बार विफल प्रयासों के बाद कुछ मिनट रुककर पुनः प्रयास करें।',
            'प्रोफ़ाइल अपडेट: ऐप में नाम, पता, भाषा और डिलीवरी लोकेशन कभी भी बदल सकते हैं।',
          ],
        },
        {
          id: 'bills-payments',
          num: '03',
          heading: 'बिल और UPI भुगतान',
          items: [
            'ग्राहक सीधे सप्लायर को भुगतान करते हैं (जैसे UPI से)। सप्लाई मार्ग पैसा अपने पास नहीं रखता।',
            'हर भुगतान की स्थिति दिखती है: पेंडिंग, कन्फर्म्ड या कारण के साथ अस्वीकृत।',
            'गलत एंट्री के लिए सीधे ऐप में सुधार अनुरोध भेजें।',
          ],
          callout:
            'रिफ़ंड, कीमत या डिलीवरी से जुड़े सवालों के लिए कृपया सीधे अपने सप्लायर से संपर्क करें।',
        },
        {
          id: 'plans-deletion',
          num: '04',
          heading: 'प्लान और खाता हटाना',
          items: [
            'ग्राहक सप्लाई मार्ग का उपयोग निःशुल्क करते हैं। केवल सप्लायर मासिक या वार्षिक प्लान लेते हैं।',
            'सप्लायर प्लान का भुगतान Razorpay से होता है और इनवॉइस ऐप में उपलब्ध हैं।',
            'खाता हटाने के लिए ऐप में प्रोफ़ाइल खोलें और "खाता हटाएं" चुनें (OTP द्वारा पुष्टि)।',
          ],
        },
      ],
    },
  },
}

const LANG_STORAGE_KEY = 'sm-lang'

// ?lang= wins, then the language saved on the landing page, then the device language.
function resolveLanguage() {
  if (typeof window === 'undefined') return 'en'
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
  const lang = useClientValue(resolveLanguage, null)

  useEffect(() => {
    if (!lang) return
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang)
    } catch { /* storage unavailable */ }
  }, [lang])

  const pages = PAGES[path]
  if (!pages) return null
  if (!lang) return <div className="min-h-screen bg-background" />

  const page = pages[lang] ?? pages.en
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

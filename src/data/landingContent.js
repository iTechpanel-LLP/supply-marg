// Landing page copy in English and Hindi.


export const LANDING_COPY = {
  en: {
    stickyAppCta: 'Get early access',
    hero: {
      pauseMotion: 'Pause motion',
      playMotion: 'Play motion',
      badge: 'One app for every daily vendor',
      title: 'Daily deliveries, billed and tracked in one app.',
      subtitle:
        'Milk, newspaper, tiffin, water jar, bread, fruit and flower vendors can record every delivery, send monthly bills, and track payments without a notebook.',
      primaryCta: 'Get early access',
      secondaryCta: 'See how customers use it',
      trustLine: 'Free forever for suppliers · Always free for customers',
    },
    screens: {
      customer: {
        heading: 'And for your customers',
        subtitle: 'One tap switches to customer view. Customers find a supplier, check each delivery and see what they owe.',
        items: [
          { id: 'c-home', title: 'Customer home', description: 'Track every delivery and find a supplier.' },
          { id: 'c-search', title: 'Find a supplier', description: 'See suppliers with their items and prices. Call or WhatsApp them.' },
          { id: 'c-supplier', title: 'Supplier profile', description: 'Products, rates, directions and reviews.' },
          { id: 'c-deliveries', title: 'Delivery log', description: 'Delivered, skipped or pending, day by day.' },
          { id: 'c-billing', title: 'Bills and ledger', description: 'What you owe and what you have paid.' },
          { id: 'c-profile', title: 'My profile', description: 'Your suppliers, theme, notifications and language.' },
        ],
      },
      tourLink: 'Take the full app tour',
      start: {
        heading: 'First time in the app',
        subtitle: 'Pick a language, take a short tour, sign in with your mobile number, then choose your role.',
        items: [
          { id: 'language', title: '1. Choose language', description: 'English or Hindi.' },
          { id: 'intro-1', title: '2. Daily deliveries made simple', description: 'Track daily deliveries with accurate records.' },
          { id: 'intro-2', title: '3. Stay in control', description: 'Customers, routes and performance in one place.' },
          { id: 'intro-3', title: '4. Never miss a delivery', description: 'See every delivery and its status.' },
          { id: 'intro-4', title: '5. Find trusted suppliers', description: 'Discover suppliers near you.' },
          { id: 'login', title: '6. Sign in', description: 'Enter your mobile number and get an OTP.' },
          { id: 'role', title: '7. Choose your role', description: 'Find a supplier, or become one.' },
        ],
      },
      heading: 'See the app',
      subtitle: 'Real screens from the Supply Marg Android app, shown with demo data. Swipe to see more.',
      items: [
        { id: 'home', title: 'Morning and evening shifts', description: 'A short checklist gets each shift running.' },
        { id: 'products', title: 'Products for any vendor', description: 'Newspaper, tiffin, water jar, flowers, fruit and more.' },
        { id: 'add-product', title: 'Set your own price', description: 'Pick an item, enter the price, save.' },
        { id: 'billing', title: 'Dues and payments', description: 'See what is pending and what is collected.' },
        { id: 'payments', title: 'Get paid by UPI', description: 'Add your UPI ID or upload your QR code.' },
        { id: 'account', title: 'Run the whole business', description: 'Customers, leads, staff, reviews and shop sharing.' },
        { id: 'reports', title: 'Reports', description: 'Revenue, deliveries, dues and top products.' },
      ],
    },
    problems: {
      heading: 'Why daily businesses move off notebooks',
      items: [
        {
          id: 'missed',
          title: 'Missed entries',
          description: 'Delivery notes get lost or scribbled out in paper notebooks.',
          mapsTo: 'Solved by daily delivery logs',
        },
        {
          id: 'billing',
          title: 'Billing mistakes',
          description: 'Monthly totals are worked out by hand at the end of every month.',
          mapsTo: 'Solved by automatic monthly bills',
        },
        {
          id: 'dues',
          title: 'Pending dues',
          description: 'Nobody is sure who has paid, who is pending, or which UTR belongs where.',
          mapsTo: 'Solved by payment confirmation & records',
        },
      ],
    },
    features: {
      heading: 'What each person can do',
      subtitle: 'Choose supplier, customer or delivery staff.',
      tabs: [
        { id: 'suppliers', label: 'For suppliers' },
        { id: 'customers', label: 'For customers' },
        { id: 'staff', label: 'For delivery staff' },
      ],
      moreSuppliersLabel: 'More for suppliers',
      moreSuppliers: [
        { title: 'Delivery staff', description: 'Invite staff, assign routes, and see who has done what.' },
        { title: 'Reports & analytics', description: 'Daily analytics and monthly supplier summaries.' },
        { title: 'Reviews', description: 'Customers rate your service and you can reply directly.' },
        { title: 'Business settings', description: 'Set your shop name, logo and details for clean bills.' },
        { title: 'Support tickets', description: 'Raise a ticket with the Supply Marg team anytime.' },
      ],
      cards: {
        suppliers: [
          {
            title: 'Customer management',
            description: 'Add customers, store address and phone, set routes and default quantities, and keep an active or inactive list.',
          },
          {
            title: 'Connect with customers',
            description: 'Send an invite or receive a connection request, and customers accept right inside the app.',
          },
          {
            title: 'Product list with units and images',
            description: 'Add deliverable items like milk, paneer, bread, bananas and flowers with clear units and photos. Customers see your items and prices in the app.',
          },
          {
            title: 'Daily delivery entry',
            description: 'Record quantity per customer per day, mark skipped days, and correct mistakes quickly.',
          },
          {
            title: 'Routes and shifts',
            description: 'Organise customers into routes and morning or evening shifts, then start and finish dispatch.',
          },
          {
            title: 'Monthly bills and payments',
            description: 'Generate bills, share your UPI ID or QR code, confirm payments received, and track dues.',
          },
        ],
        customers: [
          {
            title: 'Find your supplier',
            description: 'Search suppliers near you by area or category and send a one-tap connection request.',
          },
          {
            title: 'See every delivery',
            description: 'Check your daily delivery log, monthly summary, and exact items delivered each morning.',
          },
          {
            title: 'Bills and statement',
            description: 'View your monthly bill, full billing ledger, and downloadable statement anytime.',
          },
          {
            title: 'Pay online or record payment',
            description: 'Pay your supplier directly via UPI or record your payment with reference and history.',
          },
          {
            title: 'Correct a payment',
            description: 'Request a correction if an entry or payment looks wrong, and track its review status.',
          },
          {
            title: 'Notifications and reviews',
            description: 'Receive delivery and bill alerts, and share feedback with your supplier.',
          },
        ],
        staff: [
          {
            title: 'Your route in one screen',
            description: 'See only the customers and morning or evening shifts assigned to you.',
          },
          {
            title: 'Mark deliveries',
            description: 'Large, clear buttons to mark each stop delivered or skipped with a reason.',
          },
          {
            title: 'Update customer location',
            description: 'Save a customer location pin while you are right outside on the route.',
          },
          {
            title: 'Start and finish the route',
            description: 'Log clearly when each delivery round starts and when it finishes.',
          },
          {
            title: 'Your delivery log',
            description: 'Look back at past deliveries on your assigned route whenever needed.',
          },
        ],
      },
    },
    discovery: {
      heading: 'Find a supplier near you',
      subtitle: 'Search by area and category, connect in one tap, and your supplier gets your request right away.',
      searchPlaceholder: 'Enter area or pin code (e.g. Noida, 411038)',
      searchLabel: 'Location or pin code',
      allCategories: 'All',
      privacyNote: 'Phone numbers stay private until your supplier accepts your request.',
      connectBtn: 'Connect',
      requestedBtn: 'Request sent',
      emptyTitle: 'No suppliers in your area yet.',
      emptyBody: 'Tell us where you are and we will notify you when one joins.',
      notifyBtn: 'Notify me',
      notifySuccess: 'Thanks! Our team has noted your area and will notify you when a supplier joins.',
      sampleNote: 'Shops shown here are sample listings for preview only. They are not live suppliers.',
      sampleLabel: 'Sample listing',
      sendFailed: 'We could not save that just now. Please try again in a moment.',
      modal: {
        title: 'Send connection request',
        description: 'Share your daily requirement (optional). Max 200 characters.',
        placeholder: 'e.g. I want 1 litre milk and 1 pav packet daily from 7 am',
        submit: 'Send request',
        cancel: 'Cancel',
        sentMessage: 'Request sent. The supplier will contact you.',
        charCount: 'characters',
        phoneLabel: 'Your mobile number',
        phoneHint: 'The supplier will call you on this number.',
        phoneError: 'Enter a valid 10-digit mobile number.',
        emailInstead: 'Email us instead',
      },
    },
    howItWorks: {
      heading: 'How it works',
      subtitle: 'Three steps for suppliers and three for customers.',
      supplierTitle: 'For suppliers',
      supplierSteps: [
        {
          title: 'Sign up with your mobile number',
          description: 'Verify with OTP, then complete your business profile.',
        },
        {
          title: 'Add your customers and products',
          description: 'Add each customer, their route, and the daily items they receive.',
        },
        {
          title: 'Deliver, record, bill',
          description: 'Mark deliveries each day, share your UPI QR, and confirm payments when they arrive.',
        },
      ],
      customerTitle: 'For customers',
      customerSteps: [
        {
          title: 'Find your supplier',
          description: 'Search by area or category and send a connection request.',
        },
        {
          title: 'Get your daily deliveries',
          description: 'Receive your items and see every entry updated in the app.',
        },
        {
          title: 'Pay your monthly bill',
          description: 'Pay your supplier directly or record your payment with proof.',
        },
      ],
    },
    categories: {
      retry: 'Try again',
      heading: 'What you can deliver',
      subtitle:
        'One supplier can deliver milk, newspaper, tiffin, water jars, bread, fruit, flowers and more to the same customer. This list updates as new items are added.',
      catalogueHeading: 'Available items',
      loading: 'Loading items…',
      loadError: 'We could not load items right now. Please try again later.',
      empty: 'No items listed yet.',
      unitColumn: 'Unit',
      itemColumn: 'Item',
    },
    trust: {
      heading: 'Safe and transparent',
      subtitle: 'How sign-in, payments and account deletion work.',
      points: [
        {
          title: 'OTP sign-in with your mobile',
          description: 'Quick, password-free sign-in using your 10-digit Indian mobile number.',
        },
        {
          title: 'Direct customer-to-supplier payments',
          description: 'Customers pay you directly via UPI. Supply Marg does not hold your money.',
        },
        {
          title: 'Every payment has a clear record',
          description: 'Marked pending, confirmed or denied. A denied payment shows the reason.',
        },
        {
          title: 'Account deletion available anytime',
          description: 'Request full account deletion directly inside the app or from the link below.',
        },
      ],
    },
    faq: {
      helpTitle: 'Still need help?',
      helpBody: 'Open the support page',
      retry: 'Try again',
      supplierTab: 'For suppliers',
      customerTab: 'For customers',
      loading: 'Loading questions…',
      loadError: 'We could not load questions right now. Please try again later.',
      empty: 'No questions published yet.',
      heading: 'Frequently asked questions',
      subtitle: 'Quick answers for suppliers, households and delivery staff.',
      // Buying questions, shown before the ones published from the admin.
      buying: [
        { id: 'buy-free', question: 'Is Supply Marg free for customers?', answer: 'Yes. Customers never pay Supply Marg. They pay only their supplier for what is delivered.' },
        { id: 'buy-money', question: 'Do you hold my money?', answer: 'No. Customers pay suppliers directly, for example by UPI. Supply Marg only records the payment.' },
        { id: 'buy-data', question: 'Is my data safe?', answer: 'We do not sell personal data. Sign-in uses a one-time password, and you can delete your account at any time. The Privacy Policy has the details.' },
        { id: 'buy-language', question: 'Which languages can I use?', answer: 'English and Hindi.' },
        { id: 'buy-cancel', question: 'How do I cancel a paid plan?', answer: 'A paid plan runs until its end date, with no refund for unused days. A plan that has not started can be cancelled for a full refund. See the Refund & Cancellation Policy.' },
      ],
      items: [
        {
          q: 'Who can use Supply Marg?',
          a: 'Daily-delivery suppliers (milk, dairy, bakery, fruits, flowers and more), their delivery staff, and households who receive regular deliveries.',
        },
        {
          q: 'Do customers need to pay the app?',
          a: 'No. Customers never pay Supply Marg. Only suppliers subscribe to plans. Customers only pay their supplier for the items delivered.',
        },
        {
          q: 'How does a supplier add a customer?',
          a: 'Add customers directly from the Suppliers dashboard with address, phone, route and default quantities — or accept connection requests sent by customers.',
        },
        {
          q: 'Can my delivery staff use the app?',
          a: 'Yes. Invite your delivery helpers, assign specific routes and shifts, and let them mark items delivered or skipped right on their phone.',
        },
        {
          q: 'How are bills calculated?',
          a: 'Monthly bills are calculated automatically from daily delivered quantities multiplied by each item price, subtracting skipped days and recording payments.',
        },
        {
          q: 'How do I correct a wrong entry or payment?',
          a: 'Suppliers can correct daily delivery entries. Customers and suppliers can submit a payment correction request with notes and track its review.',
        },
        {
          q: 'Is Hindi supported?',
          a: 'Yes. Supply Marg supports both English and हिन्दी across plans, onboarding and daily screens.',
        },
        {
          q: 'How do I delete my account?',
          a: 'You can request account deletion directly in the app settings, or through the public Account deletion link in the footer below.',
        },
      ],
    },
    contact: {
      heading: 'Get early access',
      subtitle: 'The app is not on the stores yet. Leave your details and our team will contact you. Questions about routes or moving from your notebook are welcome too.',
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Rajesh Verma…',
      phoneLabel: 'Mobile number',
      phonePlaceholder: '10-digit mobile number',
      phoneError: 'Enter a valid 10-digit mobile number.',
      businessLabel: 'Business type',
      businessOptions: [
        { value: 'dairy', label: 'Dairy & Milk' },
        { value: 'bakery', label: 'Bakery & Bread / Pav' },
        { value: 'fruits', label: 'Fruits & Vegetables' },
        { value: 'flowers', label: 'Flowers & Puja' },
        { value: 'newspaper', label: 'Newspaper' },
        { value: 'tiffin', label: 'Tiffin service' },
        { value: 'water', label: 'Water jar' },
        { value: 'multi', label: 'Multi-category daily delivery' },
      ],
      cityLabel: 'City',
      cityPlaceholder: 'e.g. Pune…',
      messageLabel: 'Message',
      messagePlaceholder: 'Your question, your route, or an item you want added to our list…',
      submit: 'Get early access',
      submitting: 'Sending…',
      successTitle: 'Enquiry received!',
      successBody: 'Thank you. Our team has saved your request and will reach out shortly.',
      sendFailed: 'We could not send your enquiry just now. Please try again, or email us and we will reply shortly.',
      emailInstead: 'Email us instead',
      anotherBtn: 'Send another message',
      requiredError: 'Please fill in your name and city.',
    },
    footer: {
      description: 'Daily delivery tracking, billing and payment records for businesses and households across India.',
      productHeading: 'Product',
      supportHeading: 'Support & Legal',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      accountDeletion: 'Account deletion',
      refund: 'Refund & Cancellation',
      support: 'Support',
      copyright: '© 2026 iTechpanel LLP. Supply Marg is made in India by iTechpanel LLP.',
    },
  },
  hi: {
    stickyAppCta: 'पहले एक्सेस पाएँ',
    hero: {
      pauseMotion: 'एनिमेशन रोकें',
      playMotion: 'एनिमेशन चलाएँ',
      badge: 'हर रोज़ाना विक्रेता के लिए एक ऐप',
      title: 'दैनिक डिलीवरी, बिल और पेमेंट अब एक ही ऐप में।',
      subtitle:
        'दूध, अख़बार, टिफ़िन, पानी जार, ब्रेड, फल और फूल के विक्रेता बिना कॉपी-रजिस्टर के हर डिलीवरी दर्ज करें, मासिक बिल भेजें और पेमेंट ट्रैक करें।',
      primaryCta: 'पहले एक्सेस पाएँ',
      secondaryCta: 'ग्राहक कैसे इस्तेमाल करते हैं',
      trustLine: 'सप्लायर के लिए हमेशा मुफ़्त · ग्राहकों के लिए भी मुफ़्त',
    },
    screens: {
      customer: {
        heading: 'और आपके ग्राहकों के लिए',
        subtitle: 'एक टैप से ग्राहक व्यू खुलता है। ग्राहक सप्लायर खोजें, हर डिलीवरी देखें और बकाया जानें।',
        items: [
          { id: 'c-home', title: 'ग्राहक होम', description: 'हर डिलीवरी ट्रैक करें और सप्लायर खोजें।' },
          { id: 'c-search', title: 'सप्लायर खोजें', description: 'सप्लायर, उनका सामान और दाम देखें। कॉल या WhatsApp करें।' },
          { id: 'c-supplier', title: 'सप्लायर प्रोफ़ाइल', description: 'प्रोडक्ट, रेट, रास्ता और रिव्यू।' },
          { id: 'c-deliveries', title: 'डिलीवरी रिकॉर्ड', description: 'रोज़ का हिसाब: डिलीवर, स्किप या पेंडिंग।' },
          { id: 'c-billing', title: 'बिल और हिसाब', description: 'कितना बाकी है और कितना चुकाया।' },
          { id: 'c-profile', title: 'मेरी प्रोफ़ाइल', description: 'आपके सप्लायर, थीम, सूचनाएँ और भाषा।' },
        ],
      },
      tourLink: 'पूरा ऐप टूर देखें',
      start: {
        heading: 'ऐप पहली बार खोलें',
        subtitle: 'भाषा चुनें, छोटा परिचय देखें, मोबाइल नंबर से साइन इन करें और अपनी भूमिका चुनें।',
        items: [
          { id: 'language', title: '1. भाषा चुनें', description: 'अंग्रेज़ी या हिन्दी।' },
          { id: 'intro-1', title: '2. रोज़ की डिलीवरी आसान', description: 'सही रिकॉर्ड के साथ हर डिलीवरी ट्रैक करें।' },
          { id: 'intro-2', title: '3. पूरा नियंत्रण', description: 'ग्राहक, रूट और प्रदर्शन एक जगह।' },
          { id: 'intro-3', title: '4. कोई डिलीवरी न छूटे', description: 'हर डिलीवरी और उसकी स्थिति देखें।' },
          { id: 'intro-4', title: '5. भरोसेमंद सप्लायर खोजें', description: 'अपने आस-पास के सप्लायर खोजें।' },
          { id: 'login', title: '6. साइन इन', description: 'मोबाइल नंबर डालें और OTP पाएँ।' },
          { id: 'role', title: '7. भूमिका चुनें', description: 'सप्लायर खोजें, या खुद सप्लायर बनें।' },
        ],
      },
      heading: 'ऐप देखें',
      subtitle: 'सप्लाई मार्ग Android ऐप की असली स्क्रीन, डेमो डेटा के साथ। और देखने के लिए स्वाइप करें।',
      items: [
        { id: 'home', title: 'सुबह और शाम की शिफ्ट', description: 'छोटी चेकलिस्ट से हर शिफ्ट शुरू करें।' },
        { id: 'products', title: 'हर विक्रेता के लिए प्रोडक्ट', description: 'अख़बार, टिफ़िन, पानी जार, फूल, फल और अन्य।' },
        { id: 'add-product', title: 'अपना दाम तय करें', description: 'आइटम चुनें, दाम लिखें, सेव करें।' },
        { id: 'billing', title: 'बकाया और पेमेंट', description: 'कितना बाकी है और कितना मिला, देखें।' },
        { id: 'payments', title: 'UPI से भुगतान', description: 'अपनी UPI ID जोड़ें या QR कोड अपलोड करें।' },
        { id: 'account', title: 'पूरा व्यवसाय एक जगह', description: 'ग्राहक, लीड, स्टाफ, रिव्यू और दुकान शेयर।' },
        { id: 'reports', title: 'रिपोर्ट', description: 'कमाई, डिलीवरी, बकाया और ज़्यादा बिकने वाले प्रोडक्ट।' },
      ],
    },
    problems: {
      heading: 'दैनिक व्यवसाय रजिस्टर छोड़कर ऐप पर क्यों आ रहे हैं',
      items: [
        {
          id: 'missed',
          title: 'छूटी हुई एंट्री',
          description: 'कागज़ की कॉपी में डिलीवरी के नोट्स खो जाते हैं या कट-फट जाते हैं।',
          mapsTo: 'दैनिक डिलीवरी लॉग से समाधान',
        },
        {
          id: 'billing',
          title: 'बिलिंग की गलतियाँ',
          description: 'हर महीने के अंत में हाथ से जोड़ने पर गलतियाँ होती हैं।',
          mapsTo: 'ऑटोमैटिक मासिक बिल से समाधान',
        },
        {
          id: 'dues',
          title: 'बकाया की उलझन',
          description: 'पता नहीं चलता किसने पेमेंट किया, किसका बाकी है या कौन सा UTR किसका है।',
          mapsTo: 'पेमेंट कन्फर्मेशन और रिकॉर्ड से समाधान',
        },
      ],
    },
    features: {
      heading: 'हर व्यक्ति क्या कर सकता है',
      subtitle: 'सप्लायर, ग्राहक या डिलीवरी स्टाफ चुनें।',
      tabs: [
        { id: 'suppliers', label: 'सप्लायर्स के लिए' },
        { id: 'customers', label: 'ग्राहकों के लिए' },
        { id: 'staff', label: 'डिलीवरी स्टाफ के लिए' },
      ],
      moreSuppliersLabel: 'सप्लायर्स के लिए और सुविधाएँ',
      moreSuppliers: [
        { title: 'डिलीवरी स्टाफ', description: 'स्टाफ जोड़ें, रूट सौंपें और काम देखें।' },
        { title: 'रिपोर्ट्स और एनालिटिक्स', description: 'दैनिक एनालिटिक्स और मासिक सारांश।' },
        { title: 'रिव्यूज़', description: 'ग्राहक रेटिंग दें और आप सीधे जवाब दें।' },
        { title: 'बिज़नेस सेटिंग्स', description: 'बिल के लिए दुकान का नाम और विवरण सेट करें।' },
        { title: 'सपोर्ट टिकट', description: 'सप्लाई मार्ग टीम से कभी भी मदद लें।' },
      ],
      cards: {
        suppliers: [
          {
            title: 'ग्राहक प्रबंधन',
            description: 'ग्राहक जोड़ें, पता व फोन सहेजें, रूट और मात्रा सेट करें और सक्रिय/निष्क्रिय सूची रखें।',
          },
          {
            title: 'ग्राहकों से जुड़ें',
            description: 'इनवाइट भेजें या कनेक्शन रिक्वेस्ट स्वीकार करें — सब कुछ सीधे ऐप में।',
          },
          {
            title: 'फोटो और दाम के साथ प्रोडक्ट लिस्ट',
            description: 'दूध, पनीर, ब्रेड, केले और फूल जैसे सामान यूनिट और फोटो के साथ जोड़ें। ग्राहक ऐप में आपका सामान और दाम देखते हैं।',
          },
          {
            title: 'दैनिक डिलीवरी एंट्री',
            description: 'हर ग्राहक की रोज़ की मात्रा दर्ज करें, स्किप दिन चिन्हित करें और गलतियाँ तुरंत सुधारें।',
          },
          {
            title: 'रूट और शिफ्ट',
            description: 'ग्राहकों को रूट और सुबह या शाम की शिफ्ट में बाँटें, डिस्पैच शुरू और खत्म करें।',
          },
          {
            title: 'मासिक बिल और पेमेंट',
            description: 'बिल बनाएँ, UPI ID या QR शेयर करें, आए हुए पेमेंट कन्फर्म करें और बकाया ट्रैक करें।',
          },
        ],
        customers: [
          {
            title: 'अपना सप्लायर खोजें',
            description: 'अपने इलाके या कैटेगरी से सप्लायर खोजें और एक टैप में रिक्वेस्ट भेजें।',
          },
          {
            title: 'हर डिलीवरी देखें',
            description: 'दैनिक डिलीवरी लॉग, मासिक सारांश और रोज़ मिले सामान की जानकारी देखें।',
          },
          {
            title: 'बिल और स्टेटमेंट',
            description: 'मासिक बिल, पूरा बिलिंग लेजर और डाउनलोड करने योग्य स्टेटमेंट कभी भी देखें।',
          },
          {
            title: 'ऑनलाइन भुगतान या रिकॉर्ड',
            description: 'UPI से सीधे सप्लायर को भुगतान करें या पेमेंट रिकॉर्ड और इतिहास देखें।',
          },
          {
            title: 'पेमेंट सुधार अनुरोध',
            description: 'अगर कोई एंट्री या पेमेंट गलत लगे तो सुधार का अनुरोध करें और स्थिति देखें।',
          },
          {
            title: 'नोटिफिकेशन और रिव्यू',
            description: 'डिलीवरी व बिल अलर्ट पाएँ और अपने सप्लायर को रिव्यू दें।',
          },
        ],
        staff: [
          {
            title: 'एक स्क्रीन में पूरा रूट',
            description: 'सिर्फ वही ग्राहक और सुबह/शाम की शिफ्ट देखें जो आपको सौंपी गई हैं।',
          },
          {
            title: 'डिलीवरी मार्क करें',
            description: 'बड़े और आसान बटन से डिलीवर या कारण के साथ स्किप मार्क करें।',
          },
          {
            title: 'ग्राहक की लोकेशन अपडेट करें',
            description: 'रूट पर रहते हुए ग्राहक की सही लोकेशन पिन सहेजें।',
          },
          {
            title: 'रूट शुरू और समाप्त करें',
            description: 'हर डिलीवरी राउंड के शुरू और खत्म होने का समय लॉग करें।',
          },
          {
            title: 'आपका डिलीवरी लॉग',
            description: 'ज़रूरत पड़ने पर अपने रूट की पिछली डिलीवरी देखें।',
          },
        ],
      },
    },
    discovery: {
      heading: 'अपने पास का सप्लायर खोजें',
      subtitle: 'इलाके और कैटेगरी से खोजें, एक टैप में जुड़ें और आपके सप्लायर को तुरंत रिक्वेस्ट मिल जाएगी।',
      searchPlaceholder: 'इलाका या पिन कोड लिखें (जैसे नोएडा, 411038)',
      searchLabel: 'इलाका या पिन कोड',
      allCategories: 'सभी',
      privacyNote: 'सप्लायर द्वारा रिक्वेस्ट स्वीकार करने तक फोन नंबर निजी रहते हैं।',
      connectBtn: 'जुड़ें',
      requestedBtn: 'रिक्वेस्ट भेजी गई',
      emptyTitle: 'अभी आपके इलाके में कोई सप्लायर नहीं है।',
      emptyBody: 'हमें अपना इलाका बताएँ, नया सप्लायर जुड़ते ही हम आपको सूचना देंगे।',
      notifyBtn: 'मुझे सूचित करें',
      notifySuccess: 'धन्यवाद! हमारी टीम ने आपका इलाका नोट कर लिया है।',
      sampleNote: 'यहाँ दिखाई गई दुकानें केवल नमूना सूची हैं, ये लाइव सप्लायर नहीं हैं।',
      sampleLabel: 'नमूना सूची',
      sendFailed: 'अभी यह सहेजा नहीं जा सका। कृपया थोड़ी देर बाद फिर कोशिश करें।',
      modal: {
        title: 'कनेक्शन रिक्वेस्ट भेजें',
        description: 'अपनी दैनिक ज़रूरत लिखें (वैकल्पिक)। अधिकतम 200 अक्षर।',
        placeholder: 'जैसे: मुझे रोज़ सुबह 7 बजे 1 लीटर दूध और 1 पैकेट पाव चाहिए',
        submit: 'रिक्वेस्ट भेजें',
        cancel: 'रद्द करें',
        sentMessage: 'रिक्वेस्ट भेज दी गई है। सप्लायर आपसे संपर्क करेंगे।',
        charCount: 'अक्षर',
        phoneLabel: 'आपका मोबाइल नंबर',
        phoneHint: 'सप्लायर इसी नंबर पर आपसे संपर्क करेंगे।',
        phoneError: 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।',
        emailInstead: 'ईमेल से भेजें',
      },
    },
    howItWorks: {
      heading: 'यह कैसे काम करता है',
      subtitle: 'सप्लायर के लिए तीन कदम और ग्राहक के लिए तीन।',
      supplierTitle: 'सप्लायर्स के लिए',
      supplierSteps: [
        {
          title: 'मोबाइल नंबर से साइन अप करें',
          description: 'OTP से वेरिफाई करें और अपना बिज़नेस प्रोफाइल पूरा करें।',
        },
        {
          title: 'ग्राहक और प्रोडक्ट जोड़ें',
          description: 'हर ग्राहक, उनका रूट और रोज़ दिए जाने वाले सामान जोड़ें।',
        },
        {
          title: 'डिलीवर करें, दर्ज करें, बिल भेजें',
          description: 'रोज़ डिलीवरी मार्क करें, UPI QR शेयर करें और पेमेंट कन्फर्म करें।',
        },
      ],
      customerTitle: 'ग्राहकों के लिए',
      customerSteps: [
        {
          title: 'अपना सप्लायर खोजें',
          description: 'इलाके या कैटेगरी से खोजें और रिक्वेस्ट भेजें।',
        },
        {
          title: 'दैनिक डिलीवरी पाएँ',
          description: 'रोज़ सामान पाएँ और हर एंट्री ऐप में अपडेट देखें।',
        },
        {
          title: 'मासिक बिल भरें',
          description: 'सीधे सप्लायर को भुगतान करें या पेमेंट रिकॉर्ड करें।',
        },
      ],
    },
    categories: {
      retry: 'फिर से कोशिश करें',
      heading: 'आप क्या डिलीवर कर सकते हैं',
      subtitle:
        'एक ही सप्लायर दूध, अख़बार, टिफ़िन, पानी जार, ब्रेड, डेयरी, फल, फूल और अन्य सामान एक ही ग्राहक को पहुँचा सकता है। नया सामान जुड़ते ही यह सूची अपडेट होती है।',
      catalogueHeading: 'उपलब्ध आइटम',
      loading: 'आइटम लोड हो रहे हैं…',
      loadError: 'अभी आइटम लोड नहीं हो पाए। कृपया बाद में फिर कोशिश करें।',
      empty: 'अभी कोई आइटम नहीं है।',
      unitColumn: 'यूनिट',
      itemColumn: 'आइटम',
    },
    trust: {
      heading: 'सुरक्षित और पारदर्शी',
      subtitle: 'साइन-इन, पेमेंट और खाता हटाना कैसे काम करता है।',
      points: [
        {
          title: 'मोबाइल नंबर से OTP साइन-इन',
          description: 'बिना पासवर्ड के अपने 10-अंकों के मोबाइल नंबर से तेज़ साइन-इन।',
        },
        {
          title: 'सीधा ग्राहक-से-सप्लायर भुगतान',
          description: 'ग्राहक आपको सीधे UPI से भुगतान करते हैं। सप्लाई मार्ग पैसा अपने पास नहीं रखता।',
        },
        {
          title: 'हर पेमेंट का स्पष्ट रिकॉर्ड',
          description: 'पेंडिंग, कन्फर्म्ड या अस्वीकृत — अस्वीकृत होने पर स्पष्ट कारण के साथ।',
        },
        {
          title: 'कभी भी अकाउंट डिलीट करें',
          description: 'सीधे ऐप से या नीचे दिए लिंक से अकाउंट डिलीट करने का अनुरोध करें।',
        },
      ],
    },
    faq: {
      helpTitle: 'और मदद चाहिए?',
      helpBody: 'सहायता पेज खोलें',
      retry: 'फिर से कोशिश करें',
      supplierTab: 'सप्लायर के लिए',
      customerTab: 'ग्राहकों के लिए',
      loading: 'प्रश्न लोड हो रहे हैं…',
      loadError: 'अभी प्रश्न लोड नहीं हो पाए। कृपया बाद में फिर कोशिश करें।',
      empty: 'अभी कोई प्रश्न प्रकाशित नहीं है।',
      heading: 'अक्सर पूछे जाने वाले सवाल',
      subtitle: 'सप्लायर्स, ग्राहकों और डिलीवरी स्टाफ के लिए त्वरित उत्तर।',
      buying: [
        { id: 'buy-free', question: 'क्या सप्लाई मार्ग ग्राहकों के लिए मुफ़्त है?', answer: 'हाँ। ग्राहक सप्लाई मार्ग को कभी भुगतान नहीं करते। वे केवल अपने सप्लायर को मिले सामान का पैसा देते हैं।' },
        { id: 'buy-money', question: 'क्या आप मेरा पैसा अपने पास रखते हैं?', answer: 'नहीं। ग्राहक सीधे सप्लायर को भुगतान करते हैं, जैसे UPI से। सप्लाई मार्ग केवल भुगतान का रिकॉर्ड रखता है।' },
        { id: 'buy-data', question: 'क्या मेरा डेटा सुरक्षित है?', answer: 'हम व्यक्तिगत डेटा नहीं बेचते। साइन-इन वन-टाइम पासवर्ड से होता है और आप कभी भी अपना खाता हटा सकते हैं। पूरी जानकारी गोपनीयता नीति में है।' },
        { id: 'buy-language', question: 'कौन सी भाषाएँ उपलब्ध हैं?', answer: 'अंग्रेज़ी और हिन्दी।' },
        { id: 'buy-cancel', question: 'पेड प्लान कैसे रद्द करें?', answer: 'पेड प्लान अपनी अंतिम तारीख तक चलता है और बचे दिनों का रिफ़ंड नहीं मिलता। जो प्लान शुरू नहीं हुआ, उसे रद्द करने पर पूरा रिफ़ंड मिलता है। रिफ़ंड और रद्दीकरण नीति देखें।' },
      ],
      items: [
        {
          q: 'सप्लाई मार्ग का उपयोग कौन कर सकता है?',
          a: 'दैनिक डिलीवरी सप्लायर (दूध, डेयरी, बेकरी, फल, फूल आदि), उनका डिलीवरी स्टाफ और नियमित ग्राहक।',
        },
        {
          q: 'क्या ग्राहकों को ऐप का पैसा देना होता है?',
          a: 'नहीं। ग्राहकों के लिए सप्लाई मार्ग पूरी तरह मुफ़्त है। केवल सप्लायर्स ही प्लान लेते हैं।',
        },
        {
          q: 'सप्लायर नया ग्राहक कैसे जोड़ें?',
          a: 'डैशबोर्ड से पता, फोन, रूट और मात्रा भरकर ग्राहक जोड़ें, या ग्राहक की रिक्वेस्ट स्वीकार करें।',
        },
        {
          q: 'क्या मेरा डिलीवरी स्टाफ ऐप चला सकता है?',
          a: 'हाँ। अपने स्टाफ को जोड़ें, रूट व शिफ्ट सौंपें और वे फोन से ही डिलीवरी मार्क कर सकेंगे।',
        },
        {
          q: 'बिल की गणना कैसे होती है?',
          a: 'हर दिन डिलीवर की गई मात्रा और आइटम कीमत से मासिक बिल अपने आप तैयार होता है।',
        },
        {
          q: 'गलत एंट्री या पेमेंट कैसे सुधारें?',
          a: 'सप्लायर डिलीवरी एंट्री सुधार सकते हैं। पेमेंट के लिए सुधार अनुरोध भेजकर उसकी स्थिति देख सकते हैं।',
        },
        {
          q: 'क्या हिन्दी भाषा उपलब्ध है?',
          a: 'हाँ। प्लान, ऑनबोर्डिंग और दैनिक स्क्रीन अंग्रेज़ी व हिन्दी दोनों में उपलब्ध हैं।',
        },
        {
          q: 'मैं अपना अकाउंट कैसे डिलीट करूँ?',
          a: 'सीधे ऐप सेटिंग्स से या नीचे फुटर में दिए "अकाउंट डिलीट करें" लिंक से अनुरोध कर सकते हैं।',
        },
      ],
    },
    contact: {
      heading: 'पहले एक्सेस पाएँ',
      subtitle: 'ऐप अभी स्टोर पर नहीं आया है। अपनी जानकारी दें, हमारी टीम आपसे संपर्क करेगी। रूट या रजिस्टर से ऐप पर आने का सवाल भी भेज सकते हैं।',
      nameLabel: 'पूरा नाम',
      namePlaceholder: 'जैसे राजेश वर्मा…',
      phoneLabel: 'मोबाइल नंबर',
      phonePlaceholder: '10-अंकों का मोबाइल नंबर',
      phoneError: 'कृपया सही 10-अंकों का मोबाइल नंबर दर्ज करें।',
      businessLabel: 'व्यवसाय का प्रकार',
      businessOptions: [
        { value: 'dairy', label: 'डेयरी और दूध' },
        { value: 'bakery', label: 'बेकरी और ब्रेड / पाव' },
        { value: 'fruits', label: 'फल और सब्ज़ियाँ' },
        { value: 'flowers', label: 'फूल और पूजा' },
        { value: 'newspaper', label: 'अख़बार' },
        { value: 'tiffin', label: 'टिफ़िन सेवा' },
        { value: 'water', label: 'पानी जार' },
        { value: 'multi', label: 'मल्टी-कैटेगरी दैनिक डिलीवरी' },
      ],
      cityLabel: 'शहर',
      cityPlaceholder: 'जैसे पुणे…',
      messageLabel: 'संदेश',
      messagePlaceholder: 'आपका सवाल, रूट, या सूची में जोड़ने के लिए कोई आइटम…',
      submit: 'पहले एक्सेस पाएँ',
      submitting: 'भेजा जा रहा है…',
      successTitle: 'संदेश प्राप्त हुआ!',
      successBody: 'धन्यवाद। हमारी टीम ने आपका अनुरोध सहेज लिया है और जल्द संपर्क करेगी।',
      sendFailed: 'अभी आपका संदेश नहीं भेजा जा सका। कृपया दोबारा कोशिश करें, या हमें ईमेल करें, हम जल्द जवाब देंगे।',
      emailInstead: 'ईमेल से भेजें',
      anotherBtn: 'एक और संदेश भेजें',
      requiredError: 'कृपया अपना नाम और शहर दर्ज करें।',
    },
    footer: {
      description: 'भारत के व्यवसायों और परिवारों के लिए दैनिक डिलीवरी, बिलिंग और पेमेंट रिकॉर्ड ऐप।',
      productHeading: 'प्रोडक्ट',
      supportHeading: 'सहायता और नियम',
      privacy: 'गोपनीयता नीति',
      terms: 'सेवा की शर्तें',
      accountDeletion: 'अकाउंट डिलीट करें',
      refund: 'रिफ़ंड और रद्दीकरण',
      support: 'सहायता',
      copyright: '© 2026 iTechpanel LLP. सप्लाई मार्ग भारत में iTechpanel LLP ने बनाया है।',
    },
  },
}

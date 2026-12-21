// Bilingual landing page copy and sample catalogue/plan data derived from:
// - docs/product/LANDING_PAGE_SPEC.md
// - docs/design/DESIGN_SPEC.md
//
// NOTE: Pricing plans, supplier search results, and FAQ items are structured to
// match the future API responses (GET /subscription-plans, FAQs, search-suppliers)
// so they can be swapped to live fetch calls without changing the UI components.

export const LAUNCH_CATEGORIES = [
  {
    id: 'dairy',
    image: '/images/dairy.jpg',
    en: { name: 'Dairy', items: 'Milk, paneer, butter, curd' },
    hi: { name: 'डेयरी', items: 'दूध, पनीर, मक्खन, दही' },
  },
  {
    id: 'bakery',
    image: '/images/bakery.jpg',
    en: { name: 'Bakery', items: 'Pav, multigrain & daily bread' },
    hi: { name: 'बेकरी', items: 'पाव, मल्टीग्रेन व ताज़ी ब्रेड' },
  },
  {
    id: 'fruits',
    image: '/images/fruits.jpg',
    en: { name: 'Fruits & vegetables', items: 'Bananas, tender coconut & more' },
    hi: { name: 'फल और सब्ज़ियाँ', items: 'केले, नारियल पानी व अन्य' },
  },
  {
    id: 'flowers',
    image: '/images/flowers.jpg',
    en: { name: 'Flowers & puja', items: 'Marigold, jasmine & puja packets' },
    hi: { name: 'फूल और पूजा', items: 'गेंदा, चमेली व पूजा पैकेट' },
  },
  {
    id: 'beverages',
    image: '/images/beverages.jpg',
    en: { name: 'Beverages', items: 'Sweet lassi & buttermilk / chaas' },
    hi: { name: 'पेय पदार्थ', items: 'मीठी लस्सी व ताज़ा छाछ' },
  },
]


// Sample suppliers for public discovery preview (no phone numbers shown per spec §9.3)
export const SAMPLE_SUPPLIERS = [
  {
    id: 'sharma-dairy',
    shopName: { en: 'Sharma Daily Needs & Dairy', hi: 'शर्मा डेली नीड्स एंड डेयरी' },
    categories: ['dairy', 'beverages', 'bakery'],
    area: { en: 'Sector 18, Noida', hi: 'सेक्टर 18, नोएडा' },
    pinCode: '201301',
    description: {
      en: 'Morning delivery before 7 AM. Full cream milk, paneer, pav, bread, lassi and chaas.',
      hi: 'सुबह 7 बजे से पहले डिलीवरी। फुल क्रीम दूध, पनीर, पाव, ब्रेड, लस्सी और छाछ।',
    },
  },
  {
    id: 'gokul-fresh',
    shopName: { en: 'Gokul Fresh Basket', hi: 'गोकुल फ्रेश बास्केट' },
    categories: ['fruits', 'flowers', 'dairy'],
    area: { en: 'Indiranagar, Bengaluru', hi: 'इंदिरानगर, बेंगलुरु' },
    pinCode: '560038',
    description: {
      en: 'Daily puja flowers, tender coconut, bananas and farm-fresh milk delivered to apartments.',
      hi: 'रोज़ाना पूजा के फूल, नारियल पानी, केले और ताज़ा दूध अपार्टमेंट तक।',
    },
  },
  {
    id: 'anand-bakers',
    shopName: { en: 'Anand Morning Supply', hi: 'आनंद मॉर्निंग सप्लाई' },
    categories: ['bakery', 'dairy'],
    area: { en: 'Kothrud, Pune', hi: 'कोथरुड, पुणे' },
    pinCode: '411038',
    description: {
      en: 'Fresh pav, multigrain bread, salted butter and daily milk routes across Kothrud.',
      hi: 'कोथरुड में ताज़ा पाव, मल्टीग्रेन ब्रेड, मक्खन और रोज़ाना दूध की सप्लाई।',
    },
  },
  {
    id: 'kashi-puja',
    shopName: { en: 'Kashi Pushp & Phal', hi: 'काशी पुष्प एवं फल' },
    categories: ['flowers', 'fruits'],
    area: { en: 'Vaishali Nagar, Jaipur', hi: 'वैशाली नगर, जयपुर' },
    pinCode: '302021',
    description: {
      en: 'Morning puja flower packets, seasonal bananas and fresh tender coconuts every day.',
      hi: 'हर सुबह पूजा के फूलों के पैकेट, ताज़े केले और नारियल पानी।',
    },
  },
]

// Sample subscription plans matching GET /subscription-plans shape (suppliers only).
// Confirm actual launch pricing & trial terms before going live.
export const SAMPLE_PLANS = [
  {
    id: 'trial',
    isTrial: true,
    isRecommended: false,
    trialDays: 14,
    maxCustomers: 30,
    maxStaff: 1,
    monthlyPrice: 0,
    monthlySalePrice: null,
    yearlyPrice: 0,
    yearlySalePrice: null,
    en: {
      name: 'Starter Trial',
      description: 'Try Supply Marg with your first route and customers before choosing a plan.',
      features: [
        'Up to 30 regular customers',
        '1 delivery staff account',
        'Daily delivery log & skips',
        'Monthly bills & UPI QR sharing',
        'English & Hindi app interface',
      ],
    },
    hi: {
      name: 'स्टार्टर ट्रायल',
      description: 'प्लान चुनने से पहले अपने पहले रूट और ग्राहकों के साथ सप्लाई मार्ग आज़माएँ।',
      features: [
        'अधिकतम 30 नियमित ग्राहक',
        '1 डिलीवरी स्टाफ अकाउंट',
        'दैनिक डिलीवरी और स्किप रिकॉर्ड',
        'मासिक बिल और UPI QR शेयरिंग',
        'अंग्रेज़ी और हिन्दी ऐप',
      ],
    },
  },
  {
    id: 'growth',
    isTrial: false,
    isRecommended: true,
    trialDays: 0,
    maxCustomers: 250,
    maxStaff: 5,
    monthlyPrice: 299,
    monthlySalePrice: 399,
    yearlyPrice: 2999,
    yearlySalePrice: 4788,
    en: {
      name: 'Growth Supplier',
      description: 'For growing milk, bakery, dairy, fruit and flowers businesses with daily routes.',
      features: [
        'Up to 250 regular customers',
        'Up to 5 delivery staff accounts',
        'Morning & evening routes and shifts',
        'Payment confirmation & dues tracking',
        'Customer discovery leads & reports',
      ],
    },
    hi: {
      name: 'ग्रोथ सप्लायर',
      description: 'बढ़ते दूध, बेकरी, डेयरी, फल और फूल व्यवसाय के दैनिक रूट के लिए।',
      features: [
        'अधिकतम 250 नियमित ग्राहक',
        'अधिकतम 5 डिलीवरी स्टाफ अकाउंट',
        'सुबह और शाम के रूट व शिफ्ट',
        'पेमेंट कन्फर्मेशन और बकाया ट्रैकिंग',
        'ग्राहक लीड्स और रिपोर्ट्स',
      ],
    },
  },
  {
    id: 'unlimited',
    isTrial: false,
    isRecommended: false,
    trialDays: 0,
    maxCustomers: null, // null = Unlimited
    maxStaff: null,
    monthlyPrice: 599,
    monthlySalePrice: 799,
    yearlyPrice: 5999,
    yearlySalePrice: 9588,
    en: {
      name: 'Pro Unlimited',
      description: 'For large multi-route suppliers managing teams across neighbourhoods.',
      features: [
        'Unlimited regular customers',
        'Unlimited delivery staff accounts',
        'All reports & daily analytics',
        'Payment correction workflows',
        'Priority support tickets',
      ],
    },
    hi: {
      name: 'प्रो अनलिमिटेड',
      description: 'कई रूट और बड़ी टीम चलाने वाले सप्लायर्स के लिए।',
      features: [
        'असीमित नियमित ग्राहक',
        'असीमित डिलीवरी स्टाफ अकाउंट',
        'सभी रिपोर्ट और दैनिक एनालिटिक्स',
        'पेमेंट सुधार वर्कफ़्लो',
        'प्राथमिकता सपोर्ट टिकट',
      ],
    },
  },
]

export const LANDING_COPY = {
  en: {
    stickyAppCta: 'Get the app',
    hero: {
      badge: 'Multi-category daily delivery',
      title: 'Daily deliveries, billed and tracked in one app.',
      subtitle:
        'Suppliers of milk, bread, dairy, fruit, flowers and more can record every delivery, send monthly bills, and track payments without a notebook.',
      primaryCta: 'Start as a supplier',
      secondaryCta: 'Join as a customer',
      trustLine:
        'Built for milk, bread, dairy, fruit, flowers and daily-delivery businesses in India.',
      mockup: {
        routeLabel: "Today's Route · Route 3",
        shift: 'Morning shift',
        statusSummary: '42 delivered · 3 skipped · 5 pending',
        rows: [
          { name: 'Anand Sharma', item: 'Milk 1 L · Bread 1 pkt', status: 'delivered', label: 'Delivered' },
          { name: 'Meera Patel', item: 'Pav 6 pc · Butter 100 g', status: 'pending', label: 'Pending' },
          { name: 'Rohan Kulkarni', item: 'Puja flowers 1 pkt', status: 'skipped', label: 'Skipped' },
        ],
        billLabel: 'Monthly Bill · Dec 2026',
        billAmount: '₹1,240',
        billSub: 'due this month · UPI QR ready',
        billBadge: 'Pending',
      },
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
      heading: 'Everything your daily delivery business needs',
      subtitle: 'Switch views to see how Supply Marg works for every role on the route.',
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
            description: 'Add deliverable items like milk, paneer, bread, bananas and flowers with clear units and photos. Customers see the live list from the Supply Marg API.',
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
      subtitle: 'This keeps records accurate and saves hours at month-end.',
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
      heading: 'Launch categories & deliverable items',
      subtitle:
        'One supplier can deliver milk, bread, dairy, fruit, flowers and more to the same customer. Items load live from the catalogue.',
      catalogueHeading: 'Available items',
      loading: 'Loading items…',
      loadError: 'We could not load items right now. Please try again later.',
      empty: 'No items listed yet.',
      requestHeading: 'Need an item that is not listed?',
      requestSubtitle: 'Tell us what you want to add and we will add it to the catalogue.',
      requestName: 'Item name',
      requestUnit: 'Unit (e.g. Kg, Packet, Litre)',
      requestSubmit: 'Request item',
      requestSuccess: 'Thanks! Your item request has been received.',
      requestNameError: 'Please enter the item name.',
      requestError: 'We could not save that just now. Please try again, or email us instead.',
      requestEmailLink: 'Email the request',
      unitColumn: 'Unit',
      itemColumn: 'Item',
    },
    pricing: {
      retry: 'Try again',
      loading: 'Loading plans…',
      loadError: 'We could not load plans right now. Please try again later.',
      empty: 'No plans available for this billing cycle yet.',
      heading: 'Simple plans for suppliers',
      subtitle: 'Choose monthly or yearly billing. Only suppliers pay Supply Marg.',
      customerFreeNote: 'Customers never pay Supply Marg. Connecting, tracking deliveries and viewing bills is free for households.',
      monthlyLabel: 'Monthly',
      yearlyLabel: 'Yearly',
      saveBadge: 'Save more',
      trialBadge: '14-day free trial',
      recommendedBadge: 'Recommended',
      perMonth: '/ month',
      perYear: '/ year',
      freeLabel: 'Free',
      unlimitedLabel: 'Unlimited',
      customersLabel: 'customers',
      staffLabel: 'staff',
      trialCta: 'Start free trial',
      choosePlanCta: 'Choose plan',
      apiNote: 'Sample launch plans shown for preview. Final prices load from the Supply Marg plans API.',
    },
    trust: {
      heading: 'Built on clear records and trust',
      subtitle: 'Simple, transparent workflows designed for real neighbourhood businesses.',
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
          description: 'Tracked as pending, confirmed or denied — with a clear reason if denied.',
        },
        {
          title: 'Account deletion available anytime',
          description: 'Request full account deletion directly inside the app or from the link below.',
        },
      ],
    },
    download: {
      heading: 'Get the Supply Marg app',
      subtitle: 'Manage routes, daily deliveries, monthly bills and payments right from your phone.',
      googlePlaySub: 'Coming soon on',
      googlePlay: 'Google Play',
      appStoreSub: 'Coming soon on the',
      appStore: 'App Store',
      qrLabel: 'App download code coming soon',
      qrNote: 'Store links are placeholders until the official Google Play and App Store listings go live.',
    },
    faq: {
      retry: 'Try again',
      supplierTab: 'For suppliers',
      customerTab: 'For customers',
      loading: 'Loading questions…',
      loadError: 'We could not load questions right now. Please try again later.',
      empty: 'No questions published yet.',
      heading: 'Frequently asked questions',
      subtitle: 'Quick answers for suppliers, households and delivery staff.',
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
      heading: 'Talk to our team',
      subtitle: 'Questions about setting up your routes or migrating from notebooks? Send us a message.',
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Rajesh Verma',
      phoneLabel: 'Mobile number',
      phonePlaceholder: '10-digit mobile number',
      phoneError: 'Enter a valid 10-digit mobile number.',
      businessLabel: 'Business type',
      businessOptions: [
        { value: 'dairy', label: 'Dairy & Milk' },
        { value: 'bakery', label: 'Bakery & Bread / Pav' },
        { value: 'fruits', label: 'Fruits & Vegetables' },
        { value: 'flowers', label: 'Flowers & Puja' },
        { value: 'multi', label: 'Multi-category daily delivery' },
        { value: 'customer', label: 'Customer looking for a supplier' },
      ],
      cityLabel: 'City',
      cityPlaceholder: 'e.g. Pune',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell us about your route or question...',
      submit: 'Send enquiry',
      submitting: 'Sending...',
      successTitle: 'Enquiry received!',
      successBody: 'Thank you. Our team has saved your request and will reach out shortly.',
      sendFailed: 'We could not send your enquiry just now. Please try again, or email us and we will reply shortly.',
      emailInstead: 'Email us instead',
      anotherBtn: 'Send another message',
      requiredError: 'Please fill in your name and city.',
    },
    footer: {
      tagline: 'Deliver Ease',
      socialSoon: 'coming soon',
      description: 'Daily delivery tracking, billing and payment records for businesses and households across India.',
      productHeading: 'Product',
      supportHeading: 'Support & Legal',
      contactHeading: 'Connect',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      accountDeletion: 'Account deletion',
      support: 'Support',
      copyright: '© 2026 Supply Marg. All rights reserved.',
    },
  },
  hi: {
    stickyAppCta: 'ऐप डाउनलोड करें',
    hero: {
      badge: 'मल्टी-कैटेगरी दैनिक डिलीवरी',
      title: 'दैनिक डिलीवरी, बिल और पेमेंट अब एक ही ऐप में।',
      subtitle:
        'दूध, ब्रेड, डेयरी, फल, फूल और अन्य रोज़ाना सामान के सप्लायर बिना कॉपी-रजिस्टर के हर डिलीवरी दर्ज करें, मासिक बिल भेजें और पेमेंट ट्रैक करें।',
      primaryCta: 'सप्लायर के रूप में जुड़ें',
      secondaryCta: 'ग्राहक के रूप में जुड़ें',
      trustLine:
        'भारत के दूध, ब्रेड, डेयरी, फल, फूल और दैनिक डिलीवरी व्यवसायों के लिए बनाया गया।',
      mockup: {
        routeLabel: 'आज का रूट · रूट 3',
        shift: 'सुबह की शिफ्ट',
        statusSummary: '42 डिलीवर · 3 स्किप · 5 पेंडिंग',
        rows: [
          { name: 'आनंद शर्मा', item: 'दूध 1 ली. · ब्रेड 1 पैकेट', status: 'delivered', label: 'डिलीवर' },
          { name: 'मीरा पटेल', item: 'पाव 6 पीस · मक्खन 100 ग्रा.', status: 'pending', label: 'पेंडिंग' },
          { name: 'रोहन कुलकर्णी', item: 'पूजा के फूल 1 पैकेट', status: 'skipped', label: 'स्किप' },
        ],
        billLabel: 'मासिक बिल · दिसंबर 2026',
        billAmount: '₹1,240',
        billSub: 'इस माह बकाया · UPI QR तैयार',
        billBadge: 'पेंडिंग',
      },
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
      heading: 'आपके दैनिक डिलीवरी व्यवसाय की हर ज़रूरत',
      subtitle: 'हर भूमिका के लिए सप्लाई मार्ग कैसे काम करता है, देखने के लिए टैब बदलें।',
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
            description: 'दूध, पनीर, ब्रेड, केले और फूल जैसे सामान यूनिट और फोटो के साथ जोड़ें। ग्राहक API से लाइव सूची देखते हैं।',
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
      subtitle: 'इससे रिकॉर्ड सटीक रहता है और महीने के अंत में समय बचता है।',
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
      heading: 'लॉन्च कैटेगरी और उपलब्ध आइटम',
      subtitle:
        'एक ही सप्लायर दूध, ब्रेड, डेयरी, फल, फूल और अन्य सामान एक ही ग्राहक को पहुँचा सकता है। आइटम सीधे कैटलॉग से लाइव लोड होते हैं।',
      catalogueHeading: 'उपलब्ध आइटम',
      loading: 'आइटम लोड हो रहे हैं…',
      loadError: 'अभी आइटम लोड नहीं हो पाए। कृपया बाद में फिर कोशिश करें।',
      empty: 'अभी कोई आइटम नहीं है।',
      requestHeading: 'कोई आइटम नहीं मिल रहा?',
      requestSubtitle: 'बताएं कौन सा आइटम जोड़ना है, हम उसे कैटलॉग में जोड़ देंगे।',
      requestName: 'आइटम का नाम',
      requestUnit: 'यूनिट (जैसे किलो, पैकेट, लीटर)',
      requestSubmit: 'आइटम अनुरोध करें',
      requestSuccess: 'धन्यवाद! आपका आइटम अनुरोध प्राप्त हो गया है।',
      requestNameError: 'कृपया आइटम का नाम लिखें।',
      requestError: 'अभी यह सहेजा नहीं जा सका। कृपया दोबारा कोशिश करें, या हमें ईमेल करें।',
      requestEmailLink: 'अनुरोध ईमेल करें',
      unitColumn: 'यूनिट',
      itemColumn: 'आइटम',
    },
    pricing: {
      retry: 'फिर से कोशिश करें',
      loading: 'प्लान लोड हो रहे हैं…',
      loadError: 'अभी प्लान लोड नहीं हो पाए। कृपया बाद में फिर कोशिश करें।',
      empty: 'इस बिलिंग साइकिल के लिए अभी कोई प्लान उपलब्ध नहीं है।',
      heading: 'सप्लायर्स के लिए आसान प्लान',
      subtitle: 'मासिक या वार्षिक बिलिंग चुनें। सिर्फ सप्लायर्स ही सप्लाई मार्ग का भुगतान करते हैं।',
      customerFreeNote: 'ग्राहकों को सप्लाई मार्ग के लिए कभी भुगतान नहीं करना पड़ता। जुड़ना, डिलीवरी देखना और बिल जांचना बिल्कुल मुफ़्त है।',
      monthlyLabel: 'मासिक',
      yearlyLabel: 'वार्षिक',
      saveBadge: 'ज़्यादा बचत',
      trialBadge: '14 दिन मुफ़्त ट्रायल',
      recommendedBadge: 'लोकप्रिय',
      perMonth: '/ माह',
      perYear: '/ वर्ष',
      freeLabel: 'मुफ़्त',
      unlimitedLabel: 'असीमित',
      customersLabel: 'ग्राहक',
      staffLabel: 'स्टाफ',
      trialCta: 'मुफ़्त ट्रायल शुरू करें',
      choosePlanCta: 'प्लान चुनें',
      apiNote: 'यहाँ प्रीव्यू के लिए सैंपल प्लान दिखाए गए हैं। अंतिम कीमतें API से लोड होंगी।',
    },
    trust: {
      heading: 'साफ़ रिकॉर्ड और भरोसे पर आधारित',
      subtitle: 'आपके आसपास के वास्तविक व्यवसायों के लिए सरल और पारदर्शी व्यवस्था।',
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
    download: {
      heading: 'सप्लाई मार्ग ऐप डाउनलोड करें',
      subtitle: 'रूट, दैनिक डिलीवरी, मासिक बिल और पेमेंट सीधे अपने फोन से संभालें।',
      googlePlaySub: 'जल्द आ रहा है',
      googlePlay: 'Google Play',
      appStoreSub: 'जल्द आ रहा है',
      appStore: 'App Store',
      qrLabel: 'ऐप डाउनलोड कोड जल्द आ रहा है',
      qrNote: 'आधिकारिक स्टोर लिस्टिंग लाइव होने तक ये लिंक प्लेसहोल्डर हैं।',
    },
    faq: {
      retry: 'फिर से कोशिश करें',
      supplierTab: 'सप्लायर के लिए',
      customerTab: 'ग्राहकों के लिए',
      loading: 'प्रश्न लोड हो रहे हैं…',
      loadError: 'अभी प्रश्न लोड नहीं हो पाए। कृपया बाद में फिर कोशिश करें।',
      empty: 'अभी कोई प्रश्न प्रकाशित नहीं है।',
      heading: 'अक्सर पूछे जाने वाले सवाल',
      subtitle: 'सप्लायर्स, ग्राहकों और डिलीवरी स्टाफ के लिए त्वरित उत्तर।',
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
      heading: 'हमारी टीम से बात करें',
      subtitle: 'रूट सेटअप या रजिस्टर से ऐप पर आने से जुड़ा कोई सवाल हो तो हमें संदेश भेजें।',
      nameLabel: 'पूरा नाम',
      namePlaceholder: 'जैसे राजेश वर्मा',
      phoneLabel: 'मोबाइल नंबर',
      phonePlaceholder: '10-अंकों का मोबाइल नंबर',
      phoneError: 'कृपया सही 10-अंकों का मोबाइल नंबर दर्ज करें।',
      businessLabel: 'व्यवसाय का प्रकार',
      businessOptions: [
        { value: 'dairy', label: 'डेयरी और दूध' },
        { value: 'bakery', label: 'बेकरी और ब्रेड / पाव' },
        { value: 'fruits', label: 'फल और सब्ज़ियाँ' },
        { value: 'flowers', label: 'फूल और पूजा' },
        { value: 'multi', label: 'मल्टी-कैटेगरी दैनिक डिलीवरी' },
        { value: 'customer', label: 'सप्लायर खोज रहे ग्राहक' },
      ],
      cityLabel: 'शहर',
      cityPlaceholder: 'जैसे पुणे',
      messageLabel: 'संदेश',
      messagePlaceholder: 'अपने रूट या सवाल के बारे में बताएँ...',
      submit: 'संदेश भेजें',
      submitting: 'भेजा जा रहा है...',
      successTitle: 'संदेश प्राप्त हुआ!',
      successBody: 'धन्यवाद। हमारी टीम ने आपका अनुरोध सहेज लिया है और जल्द संपर्क करेगी।',
      sendFailed: 'अभी आपका संदेश नहीं भेजा जा सका। कृपया दोबारा कोशिश करें, या हमें ईमेल करें, हम जल्द जवाब देंगे।',
      emailInstead: 'ईमेल से भेजें',
      anotherBtn: 'एक और संदेश भेजें',
      requiredError: 'कृपया अपना नाम और शहर दर्ज करें।',
    },
    footer: {
      tagline: 'Deliver Ease',
      socialSoon: 'जल्द आ रहा है',
      description: 'भारत के व्यवसायों और परिवारों के लिए दैनिक डिलीवरी, बिलिंग और पेमेंट रिकॉर्ड ऐप।',
      productHeading: 'प्रोडक्ट',
      supportHeading: 'सहायता और नियम',
      contactHeading: 'जुड़ें',
      privacy: 'गोपनीयता नीति',
      terms: 'सेवा की शर्तें',
      accountDeletion: 'अकाउंट डिलीट करें',
      support: 'सहायता',
      copyright: '© 2026 Supply Marg. सर्वाधिकार सुरक्षित।',
    },
  },
}

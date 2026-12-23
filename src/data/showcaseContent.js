// Copy for the /app preview page. Screen titles and descriptions come from LANDING_COPY.screens.
export const SHOWCASE_COPY = {
  en: {
    home: 'Home',
    getApp: 'Get early access',
    switchTo: 'हिन्दी',
    lightLabel: 'Switch to light mode',
    darkLabel: 'Switch to dark mode',
    title: 'The whole app, one stop at a time.',
    lead: 'Follow the route from the first launch to the monthly report. These are real screens from the Android app, with demo data.',
    start: 'Start the tour',
    roleLabel: 'Choose a tour',
    roles: { supplier: 'For suppliers', customer: 'For customers' },
    stopsLabel: 'App tour',
    chapters: { setup: 'Getting in', daily: 'Every day', money: 'Money', business: 'Your business', find: 'Find a supplier', follow: 'Every delivery', pay: 'Bills', you: 'Your account' },
    closingTitle: 'Run your delivery round from your phone.',
    closingBody: 'Made by iTechpanel LLP for milk, newspaper, tiffin, water jar and other daily vendors.',
  },
  hi: {
    home: 'होम',
    getApp: 'पहले एक्सेस पाएँ',
    switchTo: 'English',
    lightLabel: 'लाइट मोड चालू करें',
    darkLabel: 'डार्क मोड चालू करें',
    title: 'पूरा ऐप, एक-एक पड़ाव।',
    lead: 'पहली बार खोलने से मासिक रिपोर्ट तक का रास्ता देखें। ये Android ऐप की असली स्क्रीन हैं, डेमो डेटा के साथ।',
    start: 'टूर शुरू करें',
    roleLabel: 'टूर चुनें',
    roles: { supplier: 'सप्लायर के लिए', customer: 'ग्राहक के लिए' },
    stopsLabel: 'ऐप टूर',
    chapters: { setup: 'शुरुआत', daily: 'रोज़ का काम', money: 'पैसा', business: 'आपका व्यवसाय', find: 'सप्लायर खोजें', follow: 'हर डिलीवरी', pay: 'बिल', you: 'आपका अकाउंट' },
    closingTitle: 'अपनी डिलीवरी फ़ोन से चलाएँ।',
    closingBody: 'दूध, अख़बार, टिफ़िन, पानी जार और अन्य रोज़ाना विक्रेताओं के लिए iTechpanel LLP का ऐप।',
  },
}

// Both tours start the same way; after signing in, each role has its own screens.
const SETUP = { id: 'setup', screens: ['language', 'intro-1', 'intro-2', 'intro-3', 'intro-4', 'login', 'role'] }

export const TOURS = {
  supplier: [
    SETUP,
    { id: 'daily', screens: ['home', 'products', 'add-product'] },
    { id: 'money', screens: ['billing', 'payments'] },
    { id: 'business', screens: ['account', 'reports'] },
  ],
  customer: [
    SETUP,
    { id: 'find', screens: ['c-home', 'c-search', 'c-supplier'] },
    { id: 'follow', screens: ['c-deliveries'] },
    { id: 'pay', screens: ['c-billing'] },
    { id: 'you', screens: ['c-profile'] },
  ],
}

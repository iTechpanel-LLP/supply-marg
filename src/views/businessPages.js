// About, Pricing, Contact and Shipping pages (payment gateway review asks for them).
import { BUSINESS } from '@/lib/business'

const EMAIL = 'support@supplymarg.com'
const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

const HELP = {
  en: { heading: 'Have a question?', body: `Email ${EMAIL} or call ${BUSINESS.phone}.` },
  hi: { heading: 'कोई सवाल है?', body: `${EMAIL} पर ईमेल करें या ${BUSINESS.phone} पर कॉल करें।` },
}

const page = (lang, title, subtitle, sections) => ({
  title,
  subtitle,
  cta: HELP[lang],
  sections: sections.map((section, i) => ({ num: String(i + 1).padStart(2, '0'), ...section })),
})

export const BUSINESS_PAGES = {
  '/about': {
    en: page('en', 'About us', 'Supply Marg is a delivery and billing app for daily vendors in India.', [
      { id: 'who', heading: 'Who we are', body: ['Supply Marg is built and run by iTechpanel LLP, Jaipur.'] },
      { id: 'what', heading: 'What the app does', items: [
        'Suppliers of milk, newspapers, tiffin, water jars and other daily items record each delivery.',
        'Monthly bills and UPI payment records are kept in one place.',
        'Customers see their deliveries and bills, and pay their supplier directly.',
      ] },
    ]),
    hi: page('hi', 'हमारे बारे में', 'सप्लाई मार्ग भारत के रोज़ाना विक्रेताओं के लिए डिलीवरी और बिलिंग ऐप है।', [
      { id: 'who', heading: 'हम कौन हैं', body: ['सप्लाई मार्ग को iTechpanel LLP, जयपुर बनाता और चलाता है।'] },
      { id: 'what', heading: 'ऐप क्या करता है', items: [
        'दूध, अख़बार, टिफ़िन, पानी के जार और दूसरे रोज़ाना सामान के सप्लायर हर डिलीवरी दर्ज करते हैं।',
        'मासिक बिल और UPI भुगतान का रिकॉर्ड एक जगह रहता है।',
        'ग्राहक अपनी डिलीवरी और बिल देखते हैं, और सीधे अपने सप्लायर को भुगतान करते हैं।',
      ] },
    ]),
  },
  '/contact': {
    en: page('en', 'Contact us', 'Reach the Supply Marg team by email, phone or post.', [
      { id: 'email-phone', heading: 'Email and phone', items: [`Email: ${EMAIL}`, `Phone: ${BUSINESS.phone}`] },
      { id: 'operating', heading: 'Operating office', body: [`iTechpanel LLP, ${BUSINESS.operatingAddress}`] },
      { id: 'registered', heading: 'Registered office', body: [`iTechpanel LLP, ${BUSINESS.registeredAddress}`] },
    ]),
    hi: page('hi', 'संपर्क करें', 'ईमेल, फ़ोन या डाक से सप्लाई मार्ग टीम से संपर्क करें।', [
      { id: 'email-phone', heading: 'ईमेल और फ़ोन', items: [`ईमेल: ${EMAIL}`, `फ़ोन: ${BUSINESS.phone}`] },
      { id: 'operating', heading: 'संचालन कार्यालय', body: [`iTechpanel LLP, ${BUSINESS.operatingAddress}`] },
      { id: 'registered', heading: 'पंजीकृत कार्यालय', body: [`iTechpanel LLP, ${BUSINESS.registeredAddress}`] },
    ]),
  },
  '/shipping': {
    en: page('en', 'Shipping & Delivery Policy', 'Supply Marg is a software service. We do not ship physical goods.', [
      { id: 'digital', heading: 'Digital delivery', body: ['Supplier plans are delivered online inside the app. There are no shipping charges and no courier delivery.'] },
      { id: 'access', heading: 'When you get access', body: ['Plan access is turned on in the app after the payment is confirmed. A plan scheduled for later starts on its start date.', `If a paid plan does not show within 24 hours, email ${EMAIL}.`] },
      { id: 'goods', heading: 'Goods delivered by suppliers', body: ['Milk, newspapers and other items are sold and delivered by each supplier. Contact your supplier about those deliveries.'] },
    ]),
    hi: page('hi', 'शिपिंग और डिलीवरी नीति', 'सप्लाई मार्ग एक सॉफ़्टवेयर सेवा है। हम कोई भौतिक सामान नहीं भेजते।', [
      { id: 'digital', heading: 'डिजिटल डिलीवरी', body: ['सप्लायर प्लान ऐप के अंदर ऑनलाइन मिलते हैं। कोई शिपिंग शुल्क या कूरियर डिलीवरी नहीं है।'] },
      { id: 'access', heading: 'एक्सेस कब मिलता है', body: ['भुगतान की पुष्टि के बाद ऐप में प्लान चालू हो जाता है। आगे की तारीख वाला प्लान अपनी शुरुआत की तारीख से चलता है।', `पेड प्लान 24 घंटे में न दिखे तो ${EMAIL} पर ईमेल करें।`] },
      { id: 'goods', heading: 'सप्लायर का सामान', body: ['दूध, अख़बार और दूसरा सामान हर सप्लायर खुद बेचता और पहुँचाता है। उन डिलीवरी के लिए अपने सप्लायर से संपर्क करें।'] },
    ]),
  },
}

const TEXT = {
  en: { title: 'Pricing', subtitle: 'Supply Marg plans for suppliers, in Indian rupees. Customers use the app free.', month: 'Monthly', year: 'Yearly', free: 'Free', customers: 'Customers', staff: 'Delivery staff', unlimited: 'Unlimited', loading: 'Loading plans…', error: `We could not load the plans just now. Reload the page, or email ${EMAIL} for current prices.` },
  hi: { title: 'कीमतें', subtitle: 'सप्लायर के लिए सप्लाई मार्ग के प्लान, भारतीय रुपये में। ग्राहकों के लिए ऐप मुफ़्त है।', month: 'मासिक', year: 'वार्षिक', free: 'मुफ़्त', customers: 'ग्राहक', staff: 'डिलीवरी स्टाफ़', unlimited: 'असीमित', loading: 'प्लान लोड हो रहे हैं…', error: `अभी प्लान लोड नहीं हो सके। पेज दोबारा खोलें, या मौजूदा कीमतों के लिए ${EMAIL} पर ईमेल करें।` },
}

// Prices come from the live plans API, so they match what the app charges.
export function pricingPage(lang, status, plans) {
  const t = TEXT[lang] ?? TEXT.en
  const amount = (value) => (value === 0 ? t.free : inr.format(value))
  const cheapest = (plan) => (plan.isTrial ? -1 : (plan.pricing?.monthly?.price ?? plan.salePrice ?? Infinity))
  const sections = [...(plans ?? [])].sort((a, b) => cheapest(a) - cheapest(b)).map((plan) => {
    const monthly = plan.pricing?.monthly?.price ?? (plan.billingCycle !== 'yearly' ? plan.salePrice : null)
    const yearly = plan.pricing?.yearly?.price ?? (plan.billingCycle === 'yearly' ? plan.salePrice : null)
    const prices = plan.isTrial
      ? [t.free]
      : [monthly != null && `${t.month}: ${amount(monthly)}`, yearly != null && `${t.year}: ${amount(yearly)}`].filter(Boolean)
    return {
      id: `plan-${plan.id}`,
      heading: plan.name,
      body: plan.description ? [plan.description] : [],
      items: [
        ...prices,
        `${t.customers}: ${plan.limits?.customers ?? t.unlimited}`,
        `${t.staff}: ${plan.limits?.supplierStaff ?? t.unlimited}`,
        ...(plan.features ?? []),
      ],
    }
  })
  if (!sections.length) {
    sections.push({ id: 'plans', heading: t.title, body: [status === 'loading' ? t.loading : t.error] })
  }
  return page(lang === 'hi' ? 'hi' : 'en', t.title, t.subtitle, sections)
}

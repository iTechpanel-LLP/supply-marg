// Company details for the website. Each one appears only when it has a value.
export const BUSINESS = {
  registeredAddress: 'P-10, Vrindawan Vihar Vistar, Sikar Road, Harmada, Jaipur, Rajasthan 302013, India',
  operatingAddress: 'B-2, First Floor, Kharbas Complex, Sirsi Road, Panchyawala, Jaipur, Rajasthan 302034, India',
  phone: '+91 97823 00124', // not the WhatsApp Business API number
  email: 'info@itechpanel.com', // company email; product support stays on support@supplymarg.com
  grievanceName: 'Omprakash Kumawat', // grievance officer
  grievanceEmail: 'support@supplymarg.com',
  grievanceResponseTime: { en: '', hi: '' }, // e.g. { en: 'within 15 days', hi: '15 दिनों के भीतर' }
}

export const telHref = (phone) => `tel:${phone.replace(/[^+\d]/g, '')}`

export const ADDRESSES = [
  { en: 'Registered office', hi: 'पंजीकृत कार्यालय', value: BUSINESS.registeredAddress },
  { en: 'Operating office', hi: 'संचालन कार्यालय', value: BUSINESS.operatingAddress },
].filter((item) => item.value)

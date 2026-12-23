// Company details for the website. Each one appears only when it has a value.
export const BUSINESS = {
  // Legal pages only.
  registeredAddress: 'P-10, Vrindawan Vihar Vistar, Sikar Road, Harmada, Jaipur, Rajasthan 302013, India',
  // Footer and contact section.
  operatingAddress: 'B-2, First Floor, Kharbas Complex, Sirsi Road, Panchyawala, Jaipur, Rajasthan 302034, India',
  phone: '+91 97823 00124', // not the WhatsApp Business API number
  grievanceName: 'Omprakash Kumawat', // grievance officer
  grievanceEmail: 'support@supplymarg.com',
  grievanceResponseTime: { en: 'within 15 days', hi: '15 दिनों के भीतर' },
}

export const telHref = (phone) => `tel:${phone.replace(/[^+\d]/g, '')}`

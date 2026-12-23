// Company details for the website. Fill these in; each one appears only when it has a value.
export const BUSINESS = {
  address: '', // registered address, with city and state
  phone: '', // support number, e.g. '+91 98765 43210' (not the WhatsApp Business API number)
  grievanceName: '', // grievance officer
  grievanceEmail: '',
  grievanceResponseTime: { en: '', hi: '' }, // e.g. { en: 'within 15 days', hi: '15 दिनों के भीतर' }
}

export const telHref = (phone) => `tel:${phone.replace(/[^+\d]/g, '')}`

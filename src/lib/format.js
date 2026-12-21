const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatInr(amount) {
  return inrFormatter.format(amount)
}

// Indian mobile numbers: exactly 10 digits once spaces and symbols are removed.
export function toMobileDigits(value = '') {
  return value.replace(/\D/g, '')
}

export function isValidMobile(value = '') {
  return toMobileDigits(value).length === 10
}

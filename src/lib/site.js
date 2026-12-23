export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')
).replace(/\/$/, '')

export const ROUTES = ['/', '/app', '/support', '/privacy', '/terms', '/refund', '/about', '/pricing', '/contact', '/shipping', '/account-deletion']

// App screenshots, listed in the sitemap and structured data for image search.
export const SCREENSHOTS = [
  '/images/app/account.jpg',
  '/images/app/add-product.jpg',
  '/images/app/billing.jpg',
  '/images/app/c-billing.jpg',
  '/images/app/c-deliveries.jpg',
  '/images/app/c-home.jpg',
  '/images/app/c-profile.jpg',
  '/images/app/c-search.jpg',
  '/images/app/c-supplier.jpg',
  '/images/app/home.jpg',
  '/images/app/intro-1.jpg',
  '/images/app/intro-2.jpg',
  '/images/app/intro-3.jpg',
  '/images/app/intro-4.jpg',
  '/images/app/language.jpg',
  '/images/app/login.jpg',
  '/images/app/payments.jpg',
  '/images/app/products.jpg',
  '/images/app/reports.jpg',
  '/images/app/role.jpg',
]

// hreflang alternates for the home page.
export const HOME_LANGUAGES = { en: '/', hi: '/?lang=hi', 'x-default': '/' }

export const HOME_TITLE = 'Supply Marg — Daily deliveries, billed and tracked in one app'
export const HOME_DESCRIPTION =
  'Delivery and billing app for milk, newspaper, tiffin, water jar, bread, fruit and flower vendors in India. Record deliveries, send bills, track payments.'

export function pageMetadata(path, title, description) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: 'website', siteName: 'Supply Marg', locale: 'en_IN', images: ['/opengraph-image'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  }
}

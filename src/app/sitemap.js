import { HOME_LANGUAGES, ROUTES, SCREENSHOTS, SITE_URL } from '@/lib/site'

export default function sitemap() {
  const images = SCREENSHOTS.map((file) => `${SITE_URL}${file}`)
  // The home page has its own address per language, and each one lists both.
  const home = { alternates: { languages: { en: `${SITE_URL}/`, hi: `${SITE_URL}${HOME_LANGUAGES.hi}` } } }
  return [...ROUTES, HOME_LANGUAGES.hi].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: 'monthly',
    priority: path === '/' || path === HOME_LANGUAGES.hi ? 1 : 0.6,
    ...((path === '/' || path === '/app') && { images }),
    ...((path === '/' || path === HOME_LANGUAGES.hi) && home),
  }))
}

import { HOME_LANGUAGES, ROUTES, SCREENSHOTS, SITE_URL } from '@/lib/site'

export default function sitemap() {
  const images = SCREENSHOTS.map((file) => `${SITE_URL}${file}`)
  return ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.6,
    ...((path === '/' || path === '/app') && { images }),
    ...(path === '/' && { alternates: { languages: { en: `${SITE_URL}/`, hi: `${SITE_URL}${HOME_LANGUAGES.hi}` } } }),
  }))
}

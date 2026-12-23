import App from '@/App'
import { LANDING_COPY } from '@/data/landingContent'
import { getItems } from '@/lib/serverItems'
import { HOME_LANGUAGES, pageMetadata } from '@/lib/site'

// Served at /?lang=hi (see next.config.mjs), so search engines get Hindi HTML at that address.
const { hero } = LANDING_COPY.hi
const base = pageMetadata('/?lang=hi', `सप्लाई मार्ग — ${hero.title}`, hero.subtitle)

export const metadata = {
  ...base,
  alternates: { ...base.alternates, languages: HOME_LANGUAGES },
}

export default async function HindiHomePage() {
  return <App initialLanguage="hi" items={await getItems('hi')} />
}

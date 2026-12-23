import App from '@/App'
import { getItems } from '@/lib/serverItems'
import { HOME_DESCRIPTION, HOME_LANGUAGES, HOME_TITLE, pageMetadata } from '@/lib/site'

const base = pageMetadata('/', HOME_TITLE, HOME_DESCRIPTION)

export const metadata = { ...base, alternates: { ...base.alternates, languages: HOME_LANGUAGES } }

export default async function HomePage() {
  return <App items={await getItems('en')} />
}

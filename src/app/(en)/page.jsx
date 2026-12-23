import App from '@/App'
import { HOME_DESCRIPTION, HOME_LANGUAGES, HOME_TITLE, pageMetadata } from '@/lib/site'

const base = pageMetadata('/', HOME_TITLE, HOME_DESCRIPTION)

export const metadata = { ...base, alternates: { ...base.alternates, languages: HOME_LANGUAGES } }

export default function HomePage() {
  return <App />
}

import { pageMetadata } from '@/lib/site'
import { LegalRouteClient } from '@/views/LegalRouteClient'

export const metadata = pageMetadata(
  '/privacy',
  'Privacy Policy — Supply Marg',
  'What information Supply Marg collects from suppliers, delivery staff and customers, how iTechpanel LLP uses it, and how you can ask to have it deleted.',
)

export default function PrivacyPage() {
  return <LegalRouteClient path="/privacy" />
}


import { pageMetadata } from '@/lib/site'
import { LegalRouteClient } from '@/views/LegalRouteClient'

export const metadata = pageMetadata(
  '/contact',
  'Contact us — Supply Marg',
  'Email, phone and office address of the Supply Marg team.',
)

export default function ContactPage() {
  return <LegalRouteClient path="/contact" />
}

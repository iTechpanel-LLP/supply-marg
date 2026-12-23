import { pageMetadata } from '@/lib/site'
import { LegalRouteClient } from '@/views/LegalRouteClient'

export const metadata = pageMetadata(
  '/terms',
  'Terms of Use — Supply Marg',
  'Terms for using the Supply Marg delivery and billing app as a supplier, delivery staff member or customer, including plans, payments and accounts.',
)

export default function TermsPage() {
  return <LegalRouteClient path="/terms" />
}


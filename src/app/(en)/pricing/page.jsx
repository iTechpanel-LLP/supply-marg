import { pageMetadata } from '@/lib/site'
import { LegalRouteClient } from '@/views/LegalRouteClient'

export const metadata = pageMetadata(
  '/pricing',
  'Pricing — Supply Marg',
  'Supply Marg supplier plans and prices in Indian rupees.',
)

export default function PricingPage() {
  return <LegalRouteClient path="/pricing" />
}

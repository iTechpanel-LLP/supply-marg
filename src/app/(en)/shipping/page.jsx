import { pageMetadata } from '@/lib/site'
import { LegalRouteClient } from '@/views/LegalRouteClient'

export const metadata = pageMetadata(
  '/shipping',
  'Shipping & Delivery Policy — Supply Marg',
  'How Supply Marg, a software service, delivers access online.',
)

export default function ShippingPage() {
  return <LegalRouteClient path="/shipping" />
}

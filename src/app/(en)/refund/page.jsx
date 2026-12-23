import { pageMetadata } from '@/lib/site'
import { LegalRouteClient } from '@/views/LegalRouteClient'

export const metadata = pageMetadata(
  '/refund',
  'Refund & Cancellation Policy — Supply Marg',
  'How cancellation and refunds work for paid Supply Marg supplier subscriptions.',
)

export default function RefundPage() {
  return <LegalRouteClient path="/refund" />
}

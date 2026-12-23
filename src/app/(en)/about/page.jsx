import { pageMetadata } from '@/lib/site'
import { LegalRouteClient } from '@/views/LegalRouteClient'

export const metadata = pageMetadata(
  '/about',
  'About us — Supply Marg',
  'Who makes Supply Marg, the delivery and billing app for daily vendors in India.',
)

export default function AboutPage() {
  return <LegalRouteClient path="/about" />
}

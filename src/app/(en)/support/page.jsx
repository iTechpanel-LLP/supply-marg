import { pageMetadata } from '@/lib/site'
import { LegalRouteClient } from '@/views/LegalRouteClient'

export const metadata = pageMetadata(
  '/support',
  'Support — Supply Marg',
  'Get help with Supply Marg sign-in, daily deliveries, monthly bills, UPI payments, supplier plans and your account. Email support or raise a ticket in the app.',
)

export default function SupportPage() {
  return <LegalRouteClient path="/support" />
}


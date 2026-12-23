import { LegalRouteClient } from '@/views/LegalRouteClient'

export const metadata = {
  title: 'Terms of Use — Supply Marg',
}

export default function TermsPage() {
  return <LegalRouteClient path="/terms" />
}


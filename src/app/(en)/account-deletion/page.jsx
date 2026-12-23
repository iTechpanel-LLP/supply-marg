import { pageMetadata } from '@/lib/site'
import { LegalRouteClient } from '@/views/LegalRouteClient'

export const metadata = pageMetadata(
  '/account-deletion',
  'Account deletion — Supply Marg',
  'How to delete your Supply Marg account from the app or by request, what data is removed, and what billing records may be kept and why.',
)

export default function AccountDeletionPage() {
  return <LegalRouteClient path="/account-deletion" />
}


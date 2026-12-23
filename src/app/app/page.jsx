import { pageMetadata } from '@/lib/site'
import AppShowcase from '@/views/AppShowcase'

export const metadata = pageMetadata(
  '/app',
  'Supply Marg app preview — see every screen',
  'A screen-by-screen tour of the Supply Marg Android app: sign in, products, shifts, dues, UPI payments and reports.',
)

export default function AppPreviewPage() {
  return <AppShowcase />
}

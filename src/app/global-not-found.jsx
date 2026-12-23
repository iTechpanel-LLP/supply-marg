import { NotFoundContent } from '@/views/NotFoundContent'
import { RootShell } from '@/views/RootShell'

export { viewport } from '@/views/RootShell'
export const metadata = { title: 'Page not found — Supply Marg' }

export default function GlobalNotFound() {
  return (
    <RootShell lang="en">
      <NotFoundContent />
    </RootShell>
  )
}

import { RootShell } from '@/views/RootShell'

export { metadata, viewport } from '@/views/RootShell'

export default function HindiLayout({ children }) {
  return <RootShell lang="hi">{children}</RootShell>
}

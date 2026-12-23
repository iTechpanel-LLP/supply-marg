import { RootShell } from '@/views/RootShell'

export { metadata, viewport } from '@/views/RootShell'

export default function EnglishLayout({ children }) {
  return <RootShell lang="en">{children}</RootShell>
}

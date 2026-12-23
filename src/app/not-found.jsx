import Link from 'next/link'

export const metadata = { title: 'Page not found — Supply Marg' }

export default function NotFound() {
  return (
    <main className="flex min-h-svh items-center justify-center p-6 text-center">
      <div className="glass w-full max-w-md rounded-3xl p-10">
        <h1 className="font-display text-3xl font-bold">Page not found</h1>
        <p className="mt-3 text-muted-foreground">The link may be old or mistyped.</p>
        <Link href="/" className="glass-solid glass-press mt-6 inline-flex min-h-11 items-center rounded-full bg-brand-orange-dark px-6 font-semibold text-white">
          Go to home page
        </Link>
      </div>
    </main>
  )
}

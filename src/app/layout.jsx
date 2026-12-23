import {
  Inter,
  JetBrains_Mono,
  Noto_Sans_Devanagari,
  Plus_Jakarta_Sans,
} from 'next/font/google'
import '@/index.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-noto-sans-devanagari',
  display: 'swap',
})

export const metadata = {
  title: 'Supply Marg — Daily deliveries, billed and tracked in one app',
  description:
    'Supply Marg helps milk, bread, dairy, fruit, flowers and daily-delivery suppliers in India record every delivery, send monthly bills, and track payments without a notebook.',
  icons: {
    icon: [{ url: '/logo.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    title: 'Supply Marg — Daily deliveries, billed and tracked in one app',
    description:
      'Record every daily delivery, share your UPI QR, send monthly bills, and track payments in one simple app. Built for India in English and Hindi.',
    type: 'website',
  },
}

const FONT_VARS = `${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${notoSansDevanagari.variable}`

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={FONT_VARS} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;var t=localStorage.getItem('sm-theme');var dark=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(dark)d.classList.add('dark');var p=new URLSearchParams(location.search).get('lang');var s=localStorage.getItem('sm-lang');var l=(p==='en'||p==='hi')?p:(s==='en'||s==='hi')?s:((navigator.language||'en').toLowerCase().startsWith('hi')?'hi':'en');d.lang=l;}catch(e){}})();`,
          }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}

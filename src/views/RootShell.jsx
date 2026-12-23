import {
  Inter,
  JetBrains_Mono,
  Noto_Sans_Devanagari,
  Plus_Jakarta_Sans,
} from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import '@/index.css'
import '@/glass.css'
import { BUSINESS } from '@/lib/business'
import { GlassRoot } from '@/components/ui/glass'
import { HOME_DESCRIPTION, HOME_TITLE, SCREENSHOTS, SITE_URL, pageMetadata } from '@/lib/site'

export const viewport = {
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
}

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
  preload: false,
  display: 'swap',
})

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-noto-sans-devanagari',
  preload: false,
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'Supply Marg',
  authors: [{ name: 'iTechpanel LLP' }],
  ...pageMetadata('/', HOME_TITLE, HOME_DESCRIPTION),
}

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'iTechpanel LLP', url: SITE_URL, logo: `${SITE_URL}/icon.png`, email: 'support@supplymarg.com',
      telephone: BUSINESS.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'B-2, First Floor, Kharbas Complex, Sirsi Road, Panchyawala',
        addressLocality: 'Jaipur',
        addressRegion: 'Rajasthan',
        postalCode: '302034',
        addressCountry: 'IN',
      },
    },
    { '@type': 'WebSite', name: 'Supply Marg', url: SITE_URL, inLanguage: ['en', 'hi'] },
    {
      '@type': 'SoftwareApplication',
      name: 'Supply Marg',
      operatingSystem: 'Android',
      applicationCategory: 'BusinessApplication',
      description: HOME_DESCRIPTION,
      inLanguage: ['en', 'hi'],
      publisher: { '@type': 'Organization', name: 'iTechpanel LLP' },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      screenshot: SCREENSHOTS.map((file) => `${SITE_URL}${file}`),
    },
  ],
}

const FONT_VARS = `${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${notoSansDevanagari.variable}`

export function RootShell({ lang, children }) {
  return (
    <html lang={lang} className={FONT_VARS} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;var t=localStorage.getItem('sm-theme');var dark=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(dark)d.classList.add('dark');var p=new URLSearchParams(location.search).get('lang');var s=localStorage.getItem('sm-lang');var l=(p==='en'||p==='hi')?p:(s==='en'||s==='hi')?s:((navigator.language||'en').toLowerCase().startsWith('hi')?'hi':'en');d.lang=l;}catch(e){}})();`,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <GlassRoot />
        {children}
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  )
}

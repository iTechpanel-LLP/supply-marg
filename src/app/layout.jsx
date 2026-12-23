import '@/index.css'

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

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;var t=localStorage.getItem('sm-theme');var dark=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(dark)d.classList.add('dark');var p=new URLSearchParams(location.search).get('lang');var s=localStorage.getItem('sm-lang');var l=(p==='en'||p==='hi')?p:(s==='en'||s==='hi')?s:((navigator.language||'en').toLowerCase().startsWith('hi')?'hi':'en');d.lang=l;}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,500;0,600;0,700;0,800;1,600;1,700;1,800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}


const api = new URL(process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://suppliermarg-api.itechpanel.website/api/v1')

// Once NEXT_PUBLIC_SITE_URL names the real domain, send the old Vercel address to it.
const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')
const OLD_HOST = 'supply-marg.vercel.app'
const domainRedirect =
  site && new URL(site).host !== OLD_HOST
    ? [{ source: '/:path*', has: [{ type: 'host', value: OLD_HOST }], destination: `${site}/:path*`, permanent: true }]
    : []

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: { globalNotFound: true },
  async redirects() {
    return [...domainRedirect, { source: '/hi', destination: '/?lang=hi', permanent: true }, { source: '/refund', destination: '/terms', permanent: false }]
  },
  async rewrites() {
    return { beforeFiles: [{ source: '/', has: [{ type: 'query', key: 'lang', value: 'hi' }], destination: '/hi' }] }
  },
  images: {
    remotePatterns: [{ protocol: api.protocol.slice(0, -1), hostname: api.hostname, pathname: '/media-uploads/**' }],
  },
}

export default nextConfig

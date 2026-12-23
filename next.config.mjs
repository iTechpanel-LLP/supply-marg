const api = new URL(process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://suppliermarg-api.itechpanel.website/api/v1')

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: '/hi', destination: '/?lang=hi', permanent: true }]
  },
  async rewrites() {
    return { beforeFiles: [{ source: '/', has: [{ type: 'query', key: 'lang', value: 'hi' }], destination: '/hi' }] }
  },
  images: {
    remotePatterns: [{ protocol: api.protocol.slice(0, -1), hostname: api.hostname, pathname: '/media-uploads/**' }],
  },
}

export default nextConfig

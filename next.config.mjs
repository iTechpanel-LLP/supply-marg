const api = new URL(process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://suppliermarg-api.itechpanel.website/api/v1')

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: api.protocol.slice(0, -1), hostname: api.hostname, pathname: '/media-uploads/**' }],
  },
}

export default nextConfig

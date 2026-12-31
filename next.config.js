/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/portfolio',
        destination: '/projects',
        permanent: false,
      },
    ]
  },
  cacheComponents: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.cosmicjs.com',
      },
    ],
  },
  allowedDevOrigins: ['192.168.50.145'],
  serverExternalPackages: ['@resvg/resvg-js'],
}

module.exports = nextConfig

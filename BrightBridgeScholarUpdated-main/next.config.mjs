/** @type {import('next').NextConfig} */
// Force restart to apply Auth0 removal and new routes
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig

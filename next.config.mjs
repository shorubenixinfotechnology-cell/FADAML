/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    allowedDevOrigins: [],
  },
  // ✅ Correct way to disable dev indicators
  devIndicators: false,
  productionBrowserSourceMaps: false,
}

export default nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Apply basePath only in production (GitHub Pages). Keep dev at '/'.
  basePath: process.env.NODE_ENV === 'production' ? '/Terminal-Like-Portfolio' : '',
  output: 'export',
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  distDir: 'dist',
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig

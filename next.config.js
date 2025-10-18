/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true, // ✅ skip ESLint on Vercel
  },
  typescript: {
    ignoreBuildErrors: true, // ✅ skip TS errors during build
  },
};

module.exports = nextConfig;

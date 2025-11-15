/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // <-- Esta línea es la clave para permitir exportar
  reactStrictMode: true,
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

module.exports = nextConfig;

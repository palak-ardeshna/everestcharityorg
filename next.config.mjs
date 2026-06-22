/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export: generates plain HTML/CSS/JS into out/ for shared hosting (Hostinger).
  output: 'export',
  // Apache/shared hosting serves clean URLs best with a trailing-slash folder per route.
  trailingSlash: true,
  images: {
    // No Next.js image optimization server on static hosting.
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;

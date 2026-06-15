import path from 'node:path';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for Vercel hosting (no backend needed)
  output: 'export',
  images: {
    // Static export requires unoptimized images
    unoptimized: true,
  },
  // Ensure the "@/*" -> "./src/*" path alias resolves reliably under webpack.
  // (Next.js auto-reads tsconfig paths, but we set it explicitly to be safe.)
  webpack: (config) => {
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      '@': path.resolve('./src'),
    };
    return config;
  },
};

export default withNextIntl(nextConfig);

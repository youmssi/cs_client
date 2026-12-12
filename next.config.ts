import { withPayload } from '@payloadcms/next/withPayload';
import type { NextConfig } from 'next';

const SECURITY_HEADERS = [
  // Prevent MIME-type sniffing
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Disallow embedding in iframes on foreign origins (clickjacking protection)
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  // Strict referrer — passes full URL on same-origin, only origin cross-origin
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Disable unused browser features
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  // Do not write or rewrite AGENTS.md on `next dev`: the repository keeps its own.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  // Packages with code specific to the Workers runtime (workerd).
  serverExternalPackages: ['jose', 'pg-cloudflare'],
  webpack: (webpackConfig) => {
    // Payload's sources import `.js` paths that are `.ts` files on disk.
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    };
    return webpackConfig;
  },
  images: {
    localPatterns: [{ pathname: '/api/media/file/**' }],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '1337',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        // Production Strapi host — add if CMS is on its own domain
        protocol: 'https',
        hostname: 'cs-cms.onrender.com',
        pathname: '/uploads/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: SECURITY_HEADERS,
      },
    ];
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });

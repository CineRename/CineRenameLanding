import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'inline',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'i.vimeocdn.com',
      },
      {
        protocol: 'https',
        hostname: 'player.vimeo.com',
      },
    ],
  },
  // Emit <title>/<meta>/canonical/hreflang/OG in <head> for every crawler. Without this, Next 15
  // streams metadata at the end of <body> in static HTML, which non-JS crawlers and link-preview
  // scrapers (Slack, Discord, LinkedIn...) may ignore.
  htmlLimitedBots: /.*/,
  skipTrailingSlashRedirect: true,
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  outputFileTracingRoot: process.cwd(),
  productionBrowserSourceMaps: false,
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  webpack: (config, { dev, isServer }) => {
    // Next.js 15.5.x can still pull dev-only next-devtools (~800 KB raw) into the
    // production client chunk graph via conditional require() guards in app-router/layout-router.
    // Strip them in production client builds so First Load JS stays lean.
    if (!dev && !isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        'next/dist/compiled/next-devtools': false,
        'next/dist/client/dev/hot-reloader/app/hot-reloader-app': false,
        'next/dist/next-devtools/userspace/app/segment-explorer-node': false,
        'next/dist/next-devtools/userspace/app/app-dev-overlay-error-boundary': false,
        'next/dist/next-devtools/userspace/use-app-dev-rendering-indicator': false,
      };
    }
    return config;
  },
  async headers() {
    return [
      {
        source: '/:path*.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
        ],
      },
      {
        source: '/((?!api|cr-stats).*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          }
        ]
      }
    ];
  },
  async redirects() {
    const docSlugs = '(audit|auto-mode|changelog|checksums|cli|duplicates|export|getting-started|history|installation|media-servers|pro|providers|studio|subtitles|templates|troubleshooting|watch-folders)';
    return [
      {
        source: '/en',
        destination: '/',
        permanent: true,
      },
      {
        source: '/en/:path*',
        destination: '/:path*',
        permanent: true,
      },
      // Docs download redirects to landing download page
      {
        source: '/docs/:locale(fr|es|zh)/download',
        destination: '/:locale/download',
        permanent: true,
      },
      {
        source: '/docs/download',
        destination: '/download',
        permanent: true,
      },
      // Locale prefix protection: ensure /fr/docs/* cleanly 301 redirects to /docs/fr/*
      {
        source: '/:locale(fr|es|zh)/docs',
        destination: '/docs/:locale/',
        permanent: true,
      },
      {
        source: '/:locale(fr|es|zh)/docs/:path*',
        destination: '/docs/:locale/:path*',
        permanent: true,
      },
      // Legacy landing URLs to documentation paths (with locale)
      {
        source: `/:locale(fr|es|zh)/:slug${docSlugs}`,
        destination: '/docs/:locale/:slug',
        permanent: true,
      },
      // Legacy landing URLs to documentation paths (default English)
      {
        source: `/:slug${docSlugs}`,
        destination: '/docs/:slug',
        permanent: true,
      },
      // Specific legacy redirects
      {
        source: '/duplicates',
        destination: '/docs/duplicates',
        permanent: true,
      },
      {
        source: '/pro',
        destination: '/docs/pro',
        permanent: true,
      },
      {
        source: '/fr/watch-folders',
        destination: '/docs/fr/watch-folders',
        permanent: true,
      },
      {
        source: '/es/duplicates',
        destination: '/docs/es/duplicates',
        permanent: true,
      },
      {
        source: '/es/templates',
        destination: '/docs/es/templates',
        permanent: true,
      },
      {
        source: '/es/changelog',
        destination: '/docs/es/changelog',
        permanent: true,
      },
      {
        source: '/fr/history',
        destination: '/docs/fr/history',
        permanent: true,
      },
      {
        source: '/zh/templates',
        destination: '/docs/zh/templates',
        permanent: true,
      },
      {
        source: '/es/subtitles',
        destination: '/docs/es/subtitles',
        permanent: true,
      },
      {
        source: '/zh/media-servers',
        destination: '/docs/zh/media-servers',
        permanent: true,
      },
      // HTML extensions cleanup
      {
        source: '/docs/index.html',
        destination: '/docs/',
        permanent: true,
      },
      {
        source: '/docs/:path*/index.html',
        destination: '/docs/:path*/',
        permanent: true,
      },
      {
        source: '/docs/:path*.html',
        destination: '/docs/:path*',
        permanent: true,
      },
      {
        source: `/:locale(fr|es|zh)/:slug${docSlugs}.html`,
        destination: '/docs/:locale/:slug',
        permanent: true,
      },
      {
        source: `/:slug${docSlugs}.html`,
        destination: '/docs/:slug',
        permanent: true,
      },
      {
        source: '/:path*.html',
        destination: '/:path*',
        permanent: true,
      },
    ];
  },
};

if (process.argv.includes("dev")) {
  initOpenNextCloudflareForDev();
}

export default withNextIntl(nextConfig);

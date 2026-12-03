import type { NextConfig } from "next";

/**
 * Old WordPress site (physiotherapy.plus) paths -> pages on this site.
 * Each Hebrew path is registered as written and percent-encoded
 * (upper- and lower-case hex), so the redirect matches however the
 * visitor's browser or Google sends it.
 */
const legacySitePaths: Array<[string, string]> = [
  ['/פיזיותרפיסט-פרטי-באשדוד', '/'],
  ['/פיזיותרפיסט', '/'],
  ['/פיזיותרפיסט-מומלץ-ירוק', '/'],
  ['/פיזיותרפיסט-מומלץ-בהרצליה', '/'],
  ['/פיזיוטרפיסט-מומחה', '/about'],
  ['/פיזיותרפיסט/uncategorized', '/blog'],
  ['/צור-קשר-עם-פיזיותרפיסט', '/contact'],
  ['/צור-קשר-עם-פיזיותרפיסט/פיזיותרפיסט-באשדוד', '/contact'],
  ['/צור-קשר-עם-פיזיותרפיסט/פיזיותרפיסט-בהרצליה', '/contact'],
  ['/צור-קשר-עם-פיזיותרפיסט/מכון-פיזיותרפיסט-באשדוד', '/'],
  ['/טיפולי-פיזיותרפיה', '/services'],
  ['/טיפולי-פיזיותרפיה/פיזיותרפיה-לכתף', '/services/shoulder-pain-ashdod'],
  ['/טיפולי-פיזיותרפיה/פיזיותרפיה-לברך', '/services/knee-pain-ashdod'],
  ['/פיזיותרפיה-וסטיבולרית', '/vertigo-ashdod'],
  ['/טיפול-בורטיגו-להפסקת-הסחרחורות', '/vertigo-ashdod'],
  ['/כאבים-בכתף-שמאל', '/blog/left-shoulder-pain'],
  ['/ייעוץ-עם-פיזיותרפיסט-לפני-ניתוח', '/blog/pre-surgery-physiotherapy-consultation'],
  ['/תרגילי-פיזיותרפיה', '/blog/physiotherapy-exercises-home-guide'],
  ['/תרגילי-פיזיותרפיה/תרגילי-פיזיותרפיה-לגב-2', '/blog/back-exercises-physiotherapy'],
  ['/תרגילי-פיזיותרפיה/תרגילי-פיזיותרפיה-לכתף', '/blog/shoulder-exercises-physiotherapy'],
  ['/תרגילי-פיזיותרפיה/פיזיותרפיה-לברך-תרגילים', '/blog/knee-exercises-physiotherapy'],
  ['/תרגילי-פיזיותרפיה/תרגילי-פיזיותרפיה-אחרי-שבר-בקרסול', '/blog/ankle-fracture-exercises'],
  ['/הצהרת-נגישות', '/accessibility'],
  ['/ru/физиотерапевт', '/ru'],
  ['/physiotherapist', '/en'],
]

function legacySiteRedirects() {
  const seen = new Set<string>()
  const out: Array<{ source: string; destination: string; permanent: true }> = []
  for (const [path, destination] of legacySitePaths) {
    const encoded = encodeURI(path)
    for (const source of [path, encoded, encoded.toLowerCase()]) {
      if (seen.has(source) || source === destination) continue
      seen.add(source)
      out.push({ source, destination, permanent: true })
    }
  }
  return out
}

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      {
        source: '/appointment',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/services/vestibular-ashdod',
        destination: '/vertigo-ashdod',
        permanent: true,
      },
      {
        source: '/ai.txt',
        destination: '/llms.txt',
        permanent: false,
      },
      {
        source: '/blog/barefoot-minimalist-shoes-minimalist-shoes-running-walking-guide',
        destination: '/blog/barefoot-minimalist-shoes-running-walking-guide',
        permanent: true,
      },
      {
        source: '/services/lower-back-pain-ashdod',
        destination: '/services/back-pain-ashdod',
        permanent: true,
      },
      // Leftover WordPress paths from the old physiotherapy.plus site
      ...['/wp-content/:path*', '/wp-includes/:path*', '/wp-admin/:path*', '/wp-login.php', '/xmlrpc.php',
        '/category/:path*', '/tag/:path*', '/author/:path*', '/feed', '/comments/feed', '/:slug/feed'].map(
        (source) => ({ source, destination: '/', permanent: true as const })
      ),
      ...legacySiteRedirects(),
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/vi/**',
      },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Keep optimizer cache bounded so replaced /public images get fresh variants sooner.
    minimumCacheTTL: 604800, // 7 days (was 1y; paired with blog static headers)
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn'],
    } : false,
  },
  experimental: {
    optimizePackageImports: ['@/components'],
  },
  async headers() {
    const isProd = process.env.NODE_ENV === 'production'
    const baseHeaders = [
      {
        key: 'X-Frame-Options',
        value: 'DENY',
      },
      {
        key: 'X-Content-Type-Options',
        value: 'nosniff',
      },
      {
        key: 'Referrer-Policy',
        value: 'strict-origin-when-cross-origin',
      },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=()',
      },
    ]
    if (isProd) {
      baseHeaders.push({
        key: 'Strict-Transport-Security',
        value: 'max-age=31536000; includeSubDomains',
      })
    }
    return [
      {
        source: '/:path*',
        headers: [
          ...baseHeaders,
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://ssl.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com https://pagead2.googlesyndication.com https://tagassistant.google.com https://connect.facebook.net https://*.googletagmanager.com https://*.googleadservices.com https://*.google-analytics.com",
              "script-src-elem 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://ssl.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com https://pagead2.googlesyndication.com https://tagassistant.google.com https://connect.facebook.net https://*.googletagmanager.com https://*.googleadservices.com https://*.google-analytics.com",
              "style-src 'self' 'unsafe-inline'",
              "style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com https://tagassistant.google.com",
              "img-src 'self' data: blob: https://www.googletagmanager.com https://www.google-analytics.com https://ssl.google-analytics.com https://www.google.com https://www.google.co.il https://www.googleadservices.com https://googleads.g.doubleclick.net https://stats.g.doubleclick.net https://td.doubleclick.net https://pagead2.googlesyndication.com https://google.com https://*.google.com https://*.googleusercontent.com https://img.youtube.com https://www.facebook.com https://*.facebook.com https://*.fbcdn.net https: https://*.googletagmanager.com https://*.google-analytics.com https://*.googleadservices.com https://*.g.doubleclick.net",
              "font-src 'self' data: https://fonts.gstatic.com",
              "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://www.googletagmanager.com https://www.google.com https://www.google.co.il https://googleads.g.doubleclick.net https://td.doubleclick.net https://www.googleadservices.com https://pagead2.googlesyndication.com https://maps.googleapis.com https://www.googleapis.com https://api.web3forms.com https://*.google-analytics.com https://*.analytics.google.com https://www.facebook.com https://*.facebook.com https://connect.facebook.net https://*.googletagmanager.com https://*.googleadservices.com https://*.google.com https://*.g.doubleclick.net",
              "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://td.doubleclick.net https://www.googletagmanager.com https://bid.g.doubleclick.net https://tagassistant.google.com https://www.facebook.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
              "upgrade-insecure-requests",
            ].join('; '),
          },
        ],
      },
      {
        // Blog images are replaced in place; avoid immutable 1y cache so updates propagate.
        source: '/images/blog/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value:
              'public, max-age=3600, s-maxage=7200, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;

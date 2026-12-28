const nextConfig = {
  poweredByHeader: false,
  // Running as a dynamic Next.js server (not static export)
  images: {
    qualities: [75, 85],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Enable standalone output for optimized Docker builds
  output: 'standalone',
  experimental: {
    optimizePackageImports: ['react-icons', 'react-icons/fa', 'react-icons/fi', 'react-icons/ai', 'react-icons/bs', 'react-icons/md', 'react-icons/ri'],
  },
  async redirects() {
    return [
      {
        source: '/admission',
        destination: '/contact',
        statusCode: 301,
      },
      {
        source: '/admission/',
        destination: '/contact',
        statusCode: 301,
      },
      // Permanent redirects for removed legacy blog URLs (avoid 308 -> 404 dead ends)
      {
        source: '/blog/best-ai-institute-in-surat-checklist',
        destination: '/programs',
        statusCode: 301,
      },
      {
        source: '/blog/tark-ai-edtech-signs-mou-with-vnsgu-department-of-statistics-to-advance-ai-data-science-machine-learning-education',
        destination: '/events',
        statusCode: 301,
      },
      {
        source: '/blog/the-tech-reality-check-career-current-market-ai-future',
        destination: '/blog/ai-ml-roadmap-2027-for-beginners',
        statusCode: 301,
      },
      {
        source: '/blog/how-to-become-ai-engineer-surat',
        destination: '/programs/ai-ml-architect-program',
        statusCode: 301,
      },
      {
        source: '/blog/how-ai-ml-engineers-will-be-hired-in-the-next-3-years',
        destination: '/programs/ai-ml-architect-program',
        statusCode: 301,
      },
      {
        source: '/blog/ai-course-fees-duration-surat-gujarat',
        destination: '/programs',
        statusCode: 301,
      },
      {
        source: '/blog/green-data-revolution-ai-statistics-carbon-markets',
        destination: '/programs/green-intelligence-climate-analytics',
        statusCode: 301,
      },
      {
        source: '/blog/ai-career-after-bca-bsc-btech-12th',
        destination: '/blog/ai-ml-roadmap-2027-for-beginners',
        statusCode: 301,
      },
    ];
  },
  async headers() {
    const scriptSrc =
      process.env.NODE_ENV === 'production'
        ? "script-src 'self' 'unsafe-inline' https://connect.facebook.net"
        : "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://connect.facebook.net";

    const cspHeader = [
      "default-src 'self'",
      scriptSrc,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data: https:",
      "connect-src 'self' https:",
      "media-src 'self' https: blob:",
      "frame-src 'self' https:",
      "frame-ancestors 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ');

    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader,
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
          {
            key: 'X-Permitted-Cross-Domain-Policies',
            value: 'none',
          },
        ],
      },
      {
        source: '/manifest.json',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/:path*.jfif',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/:path*.crdownload',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/search',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ];
  },
};

export default nextConfig;

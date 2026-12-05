import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        // Serve Bing's downloaded filename at the root using the Vercel key.
        source: "/:indexNowKey([A-Za-z0-9-]{8,128}).txt",
        destination: "/indexnow/:indexNowKey",
      },
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/array/:path*",
        destination: "https://us-assets.i.posthog.com/array/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
    ];
  },
  async redirects() {
    return [
      {
        // Bare apex -> canonical www host in one permanent (308) hop. Path and
        // query string carry over unchanged. Repeated slashes ("//about") are
        // already collapsed by Next with its own 308.
        source: "/:path*",
        has: [{ type: "host", value: "scrubai.app" }],
        destination: "https://www.scrubai.app/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Apply security headers to all routes
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.clerk.accounts.dev https://clerk.scrubai.app https://challenges.cloudflare.com https://*.paypal.com https://*.paypalobjects.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: blob: https://*.clerk.com https://img.clerk.com https://*.paypal.com https://*.paypalobjects.com",
              "connect-src 'self' https://*.clerk.accounts.dev https://*.clerk.com https://clerk.scrubai.app https://us.i.posthog.com https://us-assets.i.posthog.com https://*.paypal.com https://*.paypalobjects.com",
              "frame-src https://*.clerk.accounts.dev https://clerk.scrubai.app https://challenges.cloudflare.com https://*.paypal.com https://*.paypalobjects.com",
              "worker-src 'self' blob:",
            ].join("; "),
          },
        ],
      },
    ];
  },
  trailingSlash: false,
};

export default nextConfig;

// SPDX-FileCopyrightText: 2026 Progmasoft <support@progmasoft.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  // Pages keep the trailing slash they are linked with, as license pages are;
  // host-aware proxy routing owns normalization.
  skipTrailingSlashRedirect: true,
  typedRoutes: true,
  // Inline CSS into <style> tags so older or restricted smartboard browsers
  // never fall back to unstyled HTML if external chunk stylesheets are dropped.
  experimental: {
    inlineCss: true,
  },
  async rewrites() {
    const apiOrigin =
      process.env.PROGMAWEB_API_ORIGIN ?? "http://127.0.0.1:5085";
    return [{ source: "/api/:path*", destination: `${apiOrigin}/api/:path*` }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

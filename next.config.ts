import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Alleen updreef.nl mag de site in een kader tonen (cases).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self' https://www.updreef.nl https://updreef.nl" },
        ],
      },
    ];
  },
  // De aanmeldpagina voor 12 december: oude links en QR-codes gaan naar de terugblik.
  async redirects() {
    return [{ source: "/kuil", destination: "/optredens/feest-de-kuil", permanent: false }];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;

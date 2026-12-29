import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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

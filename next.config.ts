import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `next dev` and `next build` both write to .next by default, so running a
  // build while the dev server is up wipes its cache and forces a full
  // recompile on the next request. Verification builds set NEXT_DIST_DIR to
  // keep out of the dev server's way; Vercel leaves it unset and gets .next.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/vi/**',
      },
    ],
  },
  outputFileTracingExcludes: {
    '*': [
      'public/albums/**/*',
      './public/albums/**/*',
    ],
  },
  async redirects() {
    return [
      {
        source: '/software',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/photos',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/photos/:slug',
        destination: '/services/photography',
        permanent: true,
      },
      {
        source: '/services/event-photography',
        destination: '/services/photography',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

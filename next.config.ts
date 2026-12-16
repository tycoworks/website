import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old Substack links on www.tycoworks.com moved to the blog on 11 Dec 2026.
  async redirects() {
    return [
      {
        source: "/p/:slug",
        destination: "https://blog.tycoworks.com/p/:slug",
        permanent: true,
      },
      {
        source: "/feed",
        destination: "https://blog.tycoworks.com/feed",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The idea blob toy is one static page in public/.
  async rewrites()
  {
    return [{ source: "/play", destination: "/play.html" }];
  },
  // Old pages from the previous site, so links out there keep landing somewhere useful.
  async redirects()
  {
    return [
      ["/services", "/"],
      ["/services/:path*", "/"],
      ["/pricing", "/start"],
      ["/free-tools", "/start"],
      ["/free-tools/:path*", "/start"],
      ["/melbourne", "/"],
      ["/melbourne/:path*", "/"],
      ["/industries", "/"],
      ["/industries/:path*", "/"],
      ["/compare", "/"],
      ["/compare/:path*", "/"],
      ["/writing", "/"],
      ["/writing/:path*", "/"],
      ["/apps", "/products"],
      ["/apps/:path*", "/products"],
      // Retired products keep their story under /work.
      ["/products/nomnom", "/work/nomnom"],
      ["/products/glow-up", "/work/glow-up"],
      // Slowsky came off the site in Dec 2026, with its case study and blog post.
      ["/products/slowsky", "/products"],
      ["/work/slowsky", "/work"],
      ["/blog/every-claim-needs-a-source", "/blog"],
      ["/work/dsec", "/work"],
      ["/work/cuts-and-shavez", "/work"],
      ["/work/thurman", "/work"],
      ["/work/farmers-intuition", "/work"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;

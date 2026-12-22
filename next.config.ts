import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old links to /home go to the homepage instead
  async redirects() {
    return [{ source: "/home", destination: "/", permanent: true }];
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Di komputer pengembang, folder ini ada di dalam folder aplikasi Latara.
  turbopack: { root: __dirname },
};

export default nextConfig;

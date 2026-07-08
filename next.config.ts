import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Pin tracing to this app so Vercel/CI builds don't pick up a parent lockfile.
  outputFileTracingRoot: path.join(process.cwd()),
  // App uses native <img> + /public assets; no next/image optimizer required.
  images: { unoptimized: true },
};

export default nextConfig;

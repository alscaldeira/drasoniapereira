import type { NextConfig } from "next";

// Em produção (GitHub Pages) o site fica em alscaldeira.github.io/drasoniapereira
const basePath = process.env.NODE_ENV === "production" ? "/drasoniapereira" : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;

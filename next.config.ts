import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

if (basePath && !/^(?:\/[A-Za-z0-9_-]+)+$/.test(basePath)) {
  throw new Error("NEXT_PUBLIC_BASE_PATH 应形如 /pclip-platform，末尾不带斜杠。");
}

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;

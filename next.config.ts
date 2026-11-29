import type { NextConfig } from "next";

// Xuất tĩnh: không backend, deploy được trên Vercel hoặc bất kỳ static host nào.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
};

export default nextConfig;

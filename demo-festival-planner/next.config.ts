import type { NextConfig } from "next";

// Set when several demos share one address, such as /hotel. Empty on your computer.
const basePath = process.env.BASE_PATH ?? "";

const config: NextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  transpilePackages: ["@dome-demos/kit"],
  turbopack: { root: import.meta.dirname },
};

export default config;

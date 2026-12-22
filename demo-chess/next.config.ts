import path from "node:path";
import type { NextConfig } from "next";

// Set when several demos share one address, such as /chess. Empty on your computer.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Stockfish.js WASM is loaded via createRequire on the server
  serverExternalPackages: ["stockfish"],
  // The repo sits inside a larger monorepo-ish folder; pin tracing to this app
  outputFileTracingRoot: path.join(process.cwd()),
  turbopack: { root: path.join(process.cwd()) },
  transpilePackages: ["@dome-demos/kit"],
  // Engine JS + WASM must ship with the serverless functions
  outputFileTracingIncludes: {
    "/api/**": [
      "./node_modules/stockfish/bin/**",
      "./node_modules/stockfish/index.js",
      "./node_modules/stockfish/package.json",
    ],
    "/mcp": [
      "./node_modules/stockfish/bin/**",
      "./node_modules/stockfish/index.js",
      "./node_modules/stockfish/package.json",
    ],
  },
};

export default nextConfig;

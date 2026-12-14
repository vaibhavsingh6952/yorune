import type { NextConfig } from "next";

// `output: "standalone"` is needed for the Docker image (the runtime copies
// `.next/standalone`), but it breaks Vercel deployments on Next.js 16.3: the
// Vercel build adapter expects `.next/next-server.js.nft.json`, which standalone
// builds no longer emit, causing `ENOENT ... next-server.js.nft.json` during
// `onBuildComplete` (vercel/next.js#96646).
//
// Vercel injects VERCEL=1 during its build, so only enable standalone off-Vercel.
// Docker / self-hosted builds (no VERCEL env) keep standalone.
const nextConfig: NextConfig = {
  output: process.env.VERCEL ? undefined : "standalone",
};

export default nextConfig;

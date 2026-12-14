import type { NextConfig } from "next";

// `output: "standalone"` is needed for the Docker image (the runtime copies
// `.next/standalone`), but it breaks Vercel deployments on Next.js 16.3: the
// Vercel build adapter expects `.next/next-server.js.nft.json`, which standalone
// builds no longer emit, causing `ENOENT ... next-server.js.nft.json` during
// `onBuildComplete` (vercel/next.js#96646).
//
// Vercel injects VERCEL=1 during its build, so only enable standalone off-Vercel.
// Docker / self-hosted builds (no VERCEL env) keep standalone.
//
// Same-origin API proxy: the browser calls https://yorune.space/api/*, and this
// rewrite forwards it to the Spring backend on Render. Same-origin means the
// auth + CSRF cookies are first-party (the Vercel middleware can read them) and
// no CORS/cross-site-cookie problems arise. Override BACKEND_URL to point at a
// different backend (e.g. http://backend:8080 for a self-hosted Docker setup).
const backendUrl = process.env.BACKEND_URL ?? "https://yorune.onrender.com";

const nextConfig: NextConfig = {
  output: process.env.VERCEL ? undefined : "standalone",
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;

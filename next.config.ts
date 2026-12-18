import { realpathSync } from "node:fs";
import type { NextConfig } from "next";

// D:\ is a `subst` of C:\Dev on Tawan's machine. Turbopack resolves files to the
// real drive and then rejects them as outside the project root, so stop early.
const realDir = realpathSync.native(process.cwd());
if (process.platform === "win32" && realDir[0].toLowerCase() !== process.cwd()[0].toLowerCase()) {
  throw new Error(`Run this project from its real path: cd "${realDir}"`);
}

// Retired resume/CV files whose links may have been sent to companies.
const retiredPdfs = [
  "resume.pdf",
  "Resume_Thanatpat_Promthong.pdf",
  "Resume_Thanatpat_Promthong_Bluebik_2Page.pdf",
  "CV_Thanatpat_LINE_Strategy_2Page.pdf",
  "CV_Thanatpat_LINE_Strategy_WithPhoto.pdf",
];

// OWASP A05. No page embeds itself or uses camera, microphone or location.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  experimental: {
    scrollRestoration: false,
  },
  images: {
    // Vercel Hobby allows 5,000 transformations a month and every cache expiry counts again (default 4 hours).
    // A picture replaced under the same name stays old for up to 31 days, so give a new picture a new name.
    minimumCacheTTL: 2678400,
    // Default list without 750 and 3840: no picture on the site is shown wider than 2048 device pixels.
    deviceSizes: [640, 828, 1080, 1200, 1920, 2048],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      ...retiredPdfs.map((file) => ({ source: `/${file}`, destination: "/resume", permanent: true })),
      { source: "/projects/polygon-mesh", destination: "/projects", permanent: true },
      { source: "/projects/hybricareer-ai", destination: "/projects", permanent: true },
    ];
  },
};

export default nextConfig;

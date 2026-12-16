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

const nextConfig: NextConfig = {
  experimental: {
    scrollRestoration: false,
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

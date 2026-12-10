/**
 * The 8-System Audit is its own app (Vercel project tcs-audit). It is served
 * here at /audit through a rewrite, so visitors never leave the site.
 * AUDIT_ORIGIN can point at a local copy while developing.
 */
const AUDIT_ORIGIN = process.env.AUDIT_ORIGIN || "https://tcs-audit.vercel.app";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // Short links for the Skool community page, for slides, posts and QR codes.
    return [
      { source: "/community", destination: "/education", permanent: false },
      { source: "/skool", destination: "/education", permanent: false },
    ];
  },
  async rewrites() {
    return [
      { source: "/audit", destination: `${AUDIT_ORIGIN}/audit` },
      { source: "/audit/:path*", destination: `${AUDIT_ORIGIN}/audit/:path*` },
    ];
  },
};

module.exports = nextConfig;

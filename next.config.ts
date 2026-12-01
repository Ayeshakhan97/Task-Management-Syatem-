import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PGlite ships a WebAssembly build of PostgreSQL and must not be bundled.
  serverExternalPackages: ["@electric-sql/pglite", "pg", "nodemailer"],
  poweredByHeader: false,
  experimental: {
    // Task attachments go through server actions. The per-file limit is enforced
    // in the application (Settings > Maximum upload size, capped at 25 MB).
    serverActions: { bodySizeLimit: "27mb" },
    proxyClientMaxBodySize: "27mb",
  },
};

export default nextConfig;

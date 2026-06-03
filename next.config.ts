import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  /** Keep heavy native packages out of the dev bundler (reduces memory / HMR churn) */
  serverExternalPackages: ["mongoose", "mongodb", "nodemailer", "twilio"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  },
  /**
   * Projects in OneDrive/Dropbox often crash the dev server because native file
   * watchers fire continuously. Polling + ignore lists stabilize local dev.
   */
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        poll: Number(process.env.WATCHPACK_POLLING_INTERVAL ?? 1000),
        aggregateTimeout: 500,
        ignored: [
          "**/node_modules/**",
          "**/.git/**",
          "**/.next/**",
          "**/.cursor/**",
          "**/Thumbs.db",
          "**/*.tmp",
          "**/~$*"
        ]
      };
    }
    return config;
  },
  /** Limit how long inactive dev pages stay in memory */
  onDemandEntries: {
    maxInactiveAge: 60 * 1000,
    pagesBufferLength: 5
  }
};

export default nextConfig;

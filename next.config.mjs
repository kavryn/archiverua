// Plain JS on purpose: `next start` needs TypeScript to load next.config.ts, and
// the Toolforge image has no devDependencies, so it would run npm install on boot.
import { withSentryConfig } from "@sentry/nextjs";

/** @type {import("next").NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ["wikiarchiver.toolforge.org"],
      bodySizeLimit: "50mb",
    },
  },
};

export default withSentryConfig(nextConfig, {
  sourcemaps: {
    disable: true,
  },
  silent: true,
  tunnelRoute: "/monitoring",
});

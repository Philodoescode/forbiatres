import type { NextConfig } from "next";

const nextConfig = {
      eslint: {
        // Warning: This allows production builds to successfully complete even if
        // your project has ESLint errors. This is not recommended unless you
        // have ESLint configured to run in a separate part of your workflow (for example, in CI or a pre-commit hook).
        ignoreDuringBuilds: true,
      },
      // Other Next.js configurations can go here
    };

    module.exports = nextConfig;
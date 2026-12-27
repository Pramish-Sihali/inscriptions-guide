// Adapted from the Next.js example of AI Connect (Apache-2.0, see NOTICE).
// Naming this folder as the root keeps the build from picking up a lockfile in a parent folder.

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  turbopack: { root: import.meta.dirname },
  outputFileTracingRoot: import.meta.dirname,
};

export default nextConfig;

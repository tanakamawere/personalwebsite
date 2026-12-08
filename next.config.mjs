import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));

/** @type {import("next").NextConfig} */
const config = {
  outputFileTracingRoot: root,
  turbopack: { root },
  images: { qualities: [75, 85] },
  async redirects() {
    return [
      { source: "/admin", destination: "/admin/index.html", permanent: false },
    ];
  },
};

export default config;

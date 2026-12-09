import type { NextConfig } from "next";

const CANONICAL_HOST = "https://casaliber.com.ar";

// Dominios anteriores → canónico. www.casaliber.com.ar lo maneja Vercel
// (si también redirige acá hay loop con el redirect del panel).
const LEGACY_HOSTS = [
  "casalibertad.org.ar",
  "www.casalibertad.org.ar",
];

const nextConfig: NextConfig = {
  async redirects() {
    return LEGACY_HOSTS.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `${CANONICAL_HOST}/:path*`,
      permanent: true,
    }));
  },
};

export default nextConfig;

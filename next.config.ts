import type { NextConfig } from "next";

const CANONICAL_HOST = "https://casaliber.com.ar";

// Dominios anteriores que deben redirigir (301) al dominio final.
const LEGACY_HOSTS = [
  "casalibertad.org.ar",
  "www.casalibertad.org.ar",
  "www.casaliber.com.ar",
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

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/practica/asesoramiento-estrategico",
        destination: "/practica",
        permanent: true,
      },
      {
        source: "/equipo/camila-restrepo",
        destination: "/equipo",
        permanent: true,
      },
      {
        source: "/equipo/andres-mejia",
        destination: "/equipo",
        permanent: true,
      },
      {
        source: "/ccpa",
        destination: "/privacidad",
        permanent: true,
      },
      {
        source: "/sectores/tecnologia-y-software",
        destination: "/sectores/asuntos-corporativos",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

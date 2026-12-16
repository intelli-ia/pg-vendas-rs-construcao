import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // endereço antigo da versão em espanhol, hoje a principal
  redirects: async () => [{ source: "/py", destination: "/", permanent: false }],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
};

export default nextConfig;

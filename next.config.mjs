/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Immagini fittizie da Unsplash per la demo.
    // TODO: sostituire con foto reali in /public/images e rimuovere questo blocco.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;

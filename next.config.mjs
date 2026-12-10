/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "elitehomeav.com" }],
        destination: "https://www.elitehomeav.com/:path*",
        permanent: true,
      },
      {
        source: "/john",
        destination: "/card",
        permanent: true,
      },
    ]
  },
}

export default nextConfig

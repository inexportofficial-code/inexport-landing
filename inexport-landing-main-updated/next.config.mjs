/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [{ source: "/:path*", has: [{ type: "host", value: "inexport.id" }], destination: "https://www.inexport.id/:path*", permanent: true }]
  },
}

export default nextConfig

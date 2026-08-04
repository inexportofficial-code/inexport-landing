/** @type {import('next').NextConfig} */
const remotePatterns = []

if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
  try {
    const supabaseUrl = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL)
    remotePatterns.push({ protocol: supabaseUrl.protocol.replace(":", ""), hostname: supabaseUrl.hostname, pathname: "/storage/v1/object/public/**" })
  } catch {
    // Invalid URL is handled by the application environment validation.
  }
}

const nextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], remotePatterns },
  async redirects() {
    return [{ source: "/:path*", has: [{ type: "host", value: "inexport.id" }], destination: "https://www.inexport.id/:path*", permanent: true }]
  },
}

export default nextConfig

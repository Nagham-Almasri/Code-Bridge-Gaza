/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  // Server actions accept 1MB by default, so a 1-2MB photo failed with a
  // generic error. The backend allows 2MB images; Vercel caps bodies at 4.5MB.
  experimental: {
    serverActions: {
      bodySizeLimit: "4mb",
    },
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
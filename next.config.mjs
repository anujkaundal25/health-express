
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Generate static files in the out folder
  output: "export",

  // Add trailing slashes to URLs
  trailingSlash: true,

  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: true,
  },
};

export default nextConfig;

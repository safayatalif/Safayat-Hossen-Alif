/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // `STATIC_EXPORT=1 npm run build` writes a fully static site to ./out (for any static host)
  ...(process.env.STATIC_EXPORT ? { output: "export", images: { unoptimized: true } } : {}),
};

export default nextConfig;

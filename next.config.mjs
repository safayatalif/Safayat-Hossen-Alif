const isStatic = !!process.env.STATIC_EXPORT;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Server routes are named `route.api.ts`. A static export can't run them, so it leaves that ending out
  // and the robot answers from its prepared answers instead.
  pageExtensions: [...(isStatic ? [] : ["api.ts"]), "tsx", "ts", "jsx", "js"],
  // `STATIC_EXPORT=1 npm run build` writes a fully static site to ./out (for any static host)
  ...(isStatic ? { output: "export", images: { unoptimized: true } } : {}),
};

export default nextConfig;

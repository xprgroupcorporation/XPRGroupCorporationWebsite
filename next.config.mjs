/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `next build` writes plain HTML/JS/CSS to ./out
  // Stop `npm run dev` before building: both use the .next folder.
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
  trailingSlash: false,
};

export default nextConfig;

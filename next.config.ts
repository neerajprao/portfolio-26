import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first, WebP as the fallback; next/image picks what the browser accepts.
    formats: ["image/avif", "image/webp"],
    // Fewer, closer widths for a page whose largest image shows at about 540 CSS px.
    deviceSizes: [384, 640, 828, 1080, 1280],
    imageSizes: [256, 320, 440, 536],
  },
};

export default nextConfig;

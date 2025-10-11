/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // 🚫 تعطيل lightningcss تمامًا
    optimizeCss: false,
  },
  webpack: (config) => {
    // ✅ تجنب أخطاء وحدات Node غير المتاحة في بيئة المتصفح
    config.resolve.fallback = { fs: false };
    return config;
  },
};

export default nextConfig;

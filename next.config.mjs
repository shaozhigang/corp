/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true, // 严格模式，防止在开发环境中出现警告
    images: {
        domains: ['images.unsplash.com'],
    },
};

export default nextConfig;

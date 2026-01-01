/** @type {import('next').NextConfig} */
const nextConfig = {
    // Removed 'output: export' to enable API routes for Vercel
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: '**' },
        ],
    },
}

module.exports = nextConfig

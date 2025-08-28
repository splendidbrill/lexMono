/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['koescwnjtbdzbfmjvvqt.supabase.co'],
  },
  async redirects() {
    return [
      // Redirect any requests to lexlaunchcrew.com to localhost:3000 in development
      process.env.NODE_ENV === 'development' ? {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'lexlaunchcrew.com',
          },
        ],
        destination: 'http://localhost:3000/:path*',
        permanent: false,
      } : null,
    ].filter(Boolean); // Filter out null values
  },
  // Add any other Next.js config options here
};

module.exports = nextConfig;
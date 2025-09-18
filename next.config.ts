import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Note: Removed rewrites to use proper Next.js API routes with authentication
  // The API routes in /api/* handle authentication and proxy to backend services
  
  // Explicitly disable experimental features
  experimental: {
    // No experimental features enabled
  },
  
  // Image optimization settings
  images: {
    domains: ['localhost'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
  
  // Enable CORS for development
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, DELETE, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
        ],
      },
    ];
  },
};

export default nextConfig;

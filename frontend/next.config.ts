import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "openweathermap.org",
        pathname: "/img/wn/**",
      },
      {
        protocol: "https",
        hostname: "cdn.auth0.com",
        pathname: "/avatars/**",
      },
      {
        protocol: "https",
        hostname: "s.gravatar.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;

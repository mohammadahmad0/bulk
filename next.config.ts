import type { NextConfig } from "next";

const replitDomain = process.env.REPLIT_DOMAINS?.split(",")[0];

const nextConfig: NextConfig = {
  allowedDevOrigins: replitDomain 
    ? [`https://${replitDomain}`, `http://${replitDomain}`]
    : ["http://localhost:5000", "http://127.0.0.1:5000"],
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["mongoose", "nodemailer", "bcryptjs", "jsonwebtoken", "@google/genai", "node-cron"],
};

export default nextConfig;

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Required for GitHub Pages
  images: {
    unoptimized: true, // GitHub Pages doesn't support Next.js default Image Optimization
  },
  // If your repo name is 'my-assignment', add:
  // basePath: '/my-assignment',
};

export default eslintConfig;

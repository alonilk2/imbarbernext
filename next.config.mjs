const isProd = process.env.NODE_ENV === 'production';

/** @type {import('next').NextConfig} */
const BASE_URL = 'https://imbarber.com';
const preview = process.env.NEXT_PUBLIC_SITE_PREVIEW === 'true';
const previewPath = '/imbarber-preview';

const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath: preview ? previewPath : '',
  trailingSlash: true,
  assetPrefix: isProd && !preview ? `${BASE_URL}/` : '',
  env: {
    NEXT_PUBLIC_BASE_PATH: preview ? previewPath : '',
    NEXT_PUBLIC_BASE_URL: BASE_URL,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

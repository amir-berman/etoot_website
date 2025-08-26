/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ['he', 'en'],
    defaultLocale: 'he',
    localeDetection: false, // שים לב: בוליאני
  },
  // הסר את experimental.appDir לגמרי
};

module.exports = nextConfig;

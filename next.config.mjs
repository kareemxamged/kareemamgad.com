/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // A second output folder lets a new version be built and tested while the last one is still being served.
  distDir: process.env.NEXT_DIST || ".next",
  // https only, no address details to other sites, and no page here ever asks for a camera, a microphone or a location.
  headers: async () => [{ source: "/:path*", headers: [
    { key: "Strict-Transport-Security", value: "max-age=31536000" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ] }],
  redirects: async () => [
    // One address for every page. Search engines were showing the www copy.
    { source: "/:path*", has: [{ type: "host", value: "www.kareemamgad.com" }], destination: "https://kareemamgad.com/:path*", permanent: true },
    // There is no list page: the home page is the list.
    { source: "/work", destination: "/#work", permanent: false },
    { source: "/ar/work", destination: "/ar#work", permanent: false },
  ],
};

export default nextConfig;

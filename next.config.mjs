/** @type {import('next').NextConfig} */
// NEXT_DIST_DIR lets a second dev/test server use its own build folder, so two servers never corrupt each other's .next.
export default { reactStrictMode: true, distDir: process.env.NEXT_DIST_DIR || ".next" };

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: { ignoreBuildErrors: true },
  // Point AI agents to the site summary and sitemap (RFC 8288 Link headers).
  async headers() {
    return [
      {
        source: '/',
        headers: [{ key: 'Link', value: '</llms.txt>; rel="describedby"; type="text/markdown", </sitemap.xml>; rel="sitemap"; type="application/xml"' }],
      },
      {
        source: '/es',
        headers: [{ key: 'Link', value: '</llms.txt>; rel="describedby"; type="text/markdown", </sitemap.xml>; rel="sitemap"; type="application/xml"' }],
      },
    ]
  },
  async redirects() {
    return [
      { source: '/index', destination: '/', permanent: true },
      { source: '/es/index', destination: '/es', permanent: true },
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
      { source: '/user-agreement', destination: '/terms', permanent: true },
      { source: '/foreclosure-consulting', destination: '/services/foreclosure-surplus', permanent: true },
      { source: '/services/probate-time-extensions', destination: '/services/probate-assistance', permanent: true },
      { source: '/services/surplus-funds', destination: '/services/foreclosure-surplus', permanent: true },
      { source: '/services/excess-proceeds', destination: '/services/foreclosure-surplus', permanent: true },
      { source: '/resources/state-laws', destination: '/states', permanent: true },
    ];
  },
}
export default nextConfig
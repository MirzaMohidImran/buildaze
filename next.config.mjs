/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    }];
  },
  // Old template URLs (about.html, work.html …) redirect to the new clean routes.
  async redirects() {
    return [
      // Template demo pages were deleted; old and template URLs point to the closest real page.
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/home-:n(\\d+)', destination: '/', permanent: true },
      { source: '/home-:n(\\d+).html', destination: '/', permanent: true },
      { source: '/landing', destination: '/', permanent: true },
      { source: '/landing.html', destination: '/', permanent: true },
      { source: '/coming-soon', destination: '/', permanent: true },
      { source: '/coming-soon.html', destination: '/', permanent: true },
      { source: '/about-me', destination: '/about', permanent: true },
      { source: '/about-me.html', destination: '/about', permanent: true },
      { source: '/about.html', destination: '/about', permanent: true },
      { source: '/project', destination: '/work', permanent: true },
      { source: '/project.html', destination: '/work', permanent: true },
      { source: '/post', destination: '/blog', permanent: true },
      { source: '/post.html', destination: '/blog', permanent: true },
      { source: '/blog.html', destination: '/blog', permanent: true },
      { source: '/contact.html', destination: '/contact', permanent: true },
      { source: '/services.html', destination: '/services', permanent: true },
      { source: '/work.html', destination: '/work', permanent: true },
      // URLs of the current live site (buildaze.com, Dec 2026) that moved, so rankings and links carry over.
      { source: '/terms-of-use', destination: '/terms', permanent: true },
      { source: '/voice-agent', destination: '/ai-voice-agent', permanent: true },
      { source: '/services/saas-development', destination: '/services/development/saas-development', permanent: true },
      { source: '/services/web-development', destination: '/services/development/web-development', permanent: true },
      { source: '/services/ecommerce-development', destination: '/services/development/ecommerce-development', permanent: true },
      { source: '/services/ai-development/ai-applications', destination: '/services/ai-development/ai-integration', permanent: true },
      { source: '/services/ai-development/custom-ai-solutions', destination: '/services/ai-development/custom-ai-development', permanent: true },
      { source: '/services/ai-development/business-automation', destination: '/services/ai-development/ai-workflow-automation', permanent: true },
      { source: '/work/:slug', destination: '/work', permanent: true },
      { source: '/resources/shopify-traffic-not-converting', destination: '/shopify-growth-agency/conversion-rate-optimization', permanent: true },
      { source: '/resources', destination: '/blog', permanent: true },
      { source: '/resources/:slug', destination: '/blog', permanent: true },
      { source: '/shopify-growth-development-agency', destination: '/shopify-growth-agency', permanent: true },
      { source: '/services/shopify', destination: '/shopify-growth-agency', permanent: true },
      { source: '/blog/shopify-traffic-not-converting', destination: '/shopify-growth-agency/conversion-rate-optimization', permanent: true },
      { source: '/blog/:slug', destination: '/blog', permanent: true },
      // Old Shopify sub-page slugs, merged into the new 19-page Shopify cluster.
      { source: '/shopify-growth-agency/checkout-optimization', destination: '/shopify-growth-agency/conversion-rate-optimization', permanent: true },
      { source: '/shopify-growth-agency/headless-b2b', destination: '/shopify-growth-agency/headless', permanent: true },
      { source: '/shopify-growth-agency/ongoing-support', destination: '/shopify-growth-agency/maintenance-support', permanent: true },
    ];
  },
};

export default nextConfig;

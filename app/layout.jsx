import '../styles/vespra.css';
import GoogleTag from '@/components/GoogleTag';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.buildaze.com'),
  title: 'Buildaze | Web Design, Development, Shopify & AI Agency',
  openGraph: { type: 'website', siteName: 'Buildaze', images: ['/brand/og-image.png'] },
  icons: {
    icon: [
      { url: '/brand/favicon.ico?v=2', sizes: 'any' },
      { url: '/brand/buildaze-favicon.svg?v=2', type: 'image/svg+xml' },
    ],
    apple: '/brand/apple-touch-icon.png?v=2',
  },
};

// Site-wide entity data for Google and AI answer engines. Service pages point to
// this Organization by @id. Only real, public facts here (no address until confirmed).
const ORG_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.buildaze.com/#organization',
      name: 'Buildaze',
      alternateName: 'BUILDAZE',
      url: 'https://www.buildaze.com',
      logo: 'https://www.buildaze.com/brand/buildaze-logo.png',
      email: 'team@buildaze.com',
      telephone: '+1-415-294-6773',
      foundingDate: '2019',
      contactPoint: { '@type': 'ContactPoint', telephone: '+1-415-294-6773', email: 'team@buildaze.com', contactType: 'sales', availableLanguage: ['English'] },
      description: 'Buildaze is a design, development, AI and Shopify agency. It builds websites, apps, Shopify stores, AI agents, chatbots and automation, and runs SEO and digital marketing.',
      knowsAbout: ['UI/UX design', 'Graphic design', 'Digital marketing', 'Mobile app development', 'Custom software development', 'AI development', 'AI agents', 'AI chatbots', 'Workflow automation', 'Document processing', 'Shopify development', 'Web development', 'SEO'],
      sameAs: [
        'https://www.linkedin.com/company/buildaze',
        'https://www.instagram.com/buildaze',
        'https://www.facebook.com/people/Buildaze/61590512365408/',
        'https://clutch.co/profile/buildaze',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.buildaze.com/#website',
      url: 'https://www.buildaze.com',
      name: 'Buildaze',
      publisher: { '@id': 'https://www.buildaze.com/#organization' },
      inLanguage: 'en',
    },
  ],
};

// The Web3Forms key is public by design (every visitor's browser sees it). The fallback keeps the
// forms working when the host has no variable set, as on the previous site.
const W3F_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '2ac61a41-d28a-4059-8eb5-9f25bfd8ba2f';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0E0F0C',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" }} />
        <GoogleTag />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&family=JetBrains+Mono:wght@400;500;700&family=Anton&family=Lora:ital,wght@0,400..700;1,400..700&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_LD) }} />
        {/* Web3Forms access key (public by design; value lives in .env.local, never in git). */}
        {W3F_KEY && <meta name="w3f-key" content={W3F_KEY} />}
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

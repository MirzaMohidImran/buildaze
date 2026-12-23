// Shared SEO / AEO / GEO blocks for service categories (Development, and later
// Design and Marketing). Same model as the AI and Shopify pages:
// Service + WebPage + BreadcrumbList + FAQPage JSON-LD, a quick answer strip and
// a long-form guide with internal links. Content lives in each category's *Seo.jsx.
import '@/styles/seo-blocks.css';
import { DvHead } from '@/components/svc/dev/DevKit';

export const SITE = 'https://www.buildaze.com';
const ORG = { '@id': `${SITE}/#organization` };

/** Next.js metadata from an SEO entry ({ path, title, desc, ogTitle }). */
export function seoMeta(s) {
  return {
    title: s.title,
    description: s.desc,
    alternates: { canonical: s.path },
    openGraph: { type: 'website', url: s.path, siteName: 'Buildaze', title: s.ogTitle, description: s.desc, images: ['/brand/og-image.png'] },
    twitter: { card: 'summary_large_image', title: s.ogTitle, description: s.desc, images: ['/brand/og-image.png'] },
  };
}

/**
 * JSON-LD graph. crumbs = [[name, path], …] after Home; catalog = [{ name, short, path }] for hubs.
 */
export function SeoLd({ s, crumbs = [], faq = [], catalog }) {
  const url = `${SITE}${s.path}`;
  const service = {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: s.name,
    serviceType: s.name,
    description: s.desc,
    url,
    provider: ORG,
    brand: ORG,
    areaServed: ['US', 'GB', 'CA', 'AU', 'AE', 'SG', 'MY', 'EU'].map((c) => ({ '@type': 'Country', name: c })),
  };
  if (catalog) {
    service.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: s.name,
      itemListElement: catalog.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.name, description: x.short, url: `${SITE}${x.path}` } })),
    };
  }
  const graph = [
    service,
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: s.title,
      description: s.desc,
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${url}#service` },
      publisher: ORG,
      inLanguage: 'en',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.seo-answer__q h2', '.seo-answer__a'] },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', '/'], ...crumbs].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${p}` })),
    },
  ];
  if (faq.length) graph.push({ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />;
}

/** Quick answer strip (AEO): a direct 40–60 word answer. */
export function SeoAnswer({ s }) {
  const { q, a, facts = [] } = s.answer;
  return (
    <section className="seo-answer wrap" aria-label="Quick answer">
      <div className="seo-answer__in" data-reveal="">
        <div className="seo-answer__q"><span className="mono">Quick answer</span><h2>{q}</h2></div>
        <p className="seo-answer__a">{a}</p>
        {facts.length > 0 && <ul className="seo-answer__f">{facts.map(([k, v]) => <li key={v}><b>{k}</b><span className="mono">{v}</span></li>)}</ul>}
      </div>
    </section>
  );
}

/** "[text](/url)" → internal link. */
export function linkify(text) {
  const out = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0; let m; let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<a key={i++} className="ulink" href={m[2]}>{m[1]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Long-form guide (depth for Google and AI answers). */
export function SeoGuide({ s, n, total }) {
  const g = s.guide;
  return (
    <section className="section wrap" id="guide">
      <DvHead n={n} total={total} label="Guide" title={g.title} lead={g.lead} />
      <div className="seo-guide">
        {g.items.map(([h, p], i) => (
          <article key={h} className="seo-guide__c dv-card" data-reveal="" style={{ '--d': `${(i % 2) * 0.06}s` }}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <h3>{h}</h3>
            <p>{linkify(p)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

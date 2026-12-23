// Shared pieces for the AI category. Reuses the Development kit's header,
// card, proof, FAQ, brief and sticky CTA so every service page reads as one
// connected system; adds the AI service list, switcher, safety and models.
import '@/styles/ai-svc.css';
import { DvHead } from '@/components/svc/dev/DevKit';
import { AI_SEO, SITE, AI_BASE } from '@/components/svc/ai/aiSeo';

export const AI_SERVICES = [
  { slug: 'ai-agents', name: 'AI agents', short: 'Agents that plan, use your tools and finish tasks — with approval steps.', icon: '◎', want: 'Hand a whole task to AI, not just a question' },
  { slug: 'ai-chatbots', name: 'AI chatbots', short: 'Answers from your own content on web, WhatsApp and Slack.', icon: '❝', want: 'Answer customer and staff questions 24/7' },
  { slug: 'voice', href: '/ai-voice-agent', name: 'Voice agents (Aiva)', short: 'Pick up calls, qualify leads and book appointments.', icon: '◖', want: 'Stop missing phone calls and bookings' },
  { slug: 'ai-integration', name: 'AI integration', short: 'Copilots and AI features inside the app you already have.', icon: '⊕', want: 'Add AI features to my existing app or website' },
  { slug: 'custom-ai-development', name: 'Custom AI development', short: 'AI built on your data and documents, with sources.', icon: '◇', want: 'Turn our documents and data into answers' },
  { slug: 'ai-workflow-automation', name: 'AI & workflow automation', short: 'Remove copy-paste between your tools, with checks.', icon: '⇄', want: 'Stop re-typing data between tools' },
  { slug: 'ai-document-processing', name: 'AI document processing', short: 'Read invoices, claims and forms into clean data.', icon: '▤', want: 'Pull data out of invoices, forms and PDFs' },
  { slug: 'ai-for-ecommerce', name: 'AI for ecommerce', short: 'AI search, recommendations and shopping assistants.', icon: '◍', want: 'Help shoppers find and buy more' },
  { slug: 'ai-consulting', name: 'AI consulting', short: 'Find where AI pays off, then a roadmap to build it.', icon: '◫', want: 'Know where AI is worth it before spending' },
];
export const aiHref = (s) => s.href || `/services/ai-development/${s.slug}`;

export function AiCrumb({ current }) {
  return (
    <nav className="dv-crumb mono" aria-label="Breadcrumb">
      <a href="/">Home</a><span>/</span><a href="/services">Services</a><span>/</span>
      {current ? <><a href="/services/ai-development">AI</a><span>/</span><span aria-current="page">{current}</span></> : <span aria-current="page">AI</span>}
    </nav>
  );
}

export function AiNav({ current }) {
  return (
    <nav className="dv-nav wrap mono" aria-label="AI services">
      <a href="/services/ai-development" className={!current ? 'is-on' : undefined}>All AI</a>
      {AI_SERVICES.map((s) => (
        <a key={s.slug} href={aiHref(s)} className={s.slug === current ? 'is-on' : undefined} aria-current={s.slug === current ? 'page' : undefined}>{s.name}</a>
      ))}
    </nav>
  );
}

export function AiSiblings({ current }) {
  const list = AI_SERVICES.filter((s) => s.slug !== current).slice(0, 6);
  return (
    <section className="section wrap">
      <DvHead label="More AI services" title={<>{'Often paired '}<span className="it">with this</span></>} lead="Most AI projects combine two or three of these. One team, one plan, one point of contact." />
      <div className="dv-sibs">
        {list.map((s, i) => (
          <a key={s.slug} className="dv-sib" href={aiHref(s)} data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
            <span className="dv-sib__i" aria-hidden="true">{s.icon}</span>
            <b>{s.name}</b><p>{s.short}</p><span className="dv-sib__go" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

const SAFE = [
  ['Your data stays yours', 'Enterprise model APIs that don’t train on your data. Hosted in your cloud account when needed.', 'no training on your data'],
  ['A person where it matters', 'Refunds, payments and anything sensitive go to a human, with the full context.', 'human-in-the-loop'],
  ['Tested before launch', 'We build a test set from your real questions and measure accuracy before anyone sees it.', 'evaluation set · pass rate'],
  ['Watched after launch', 'Every answer and action is logged, reviewed and improved week by week.', 'logs · feedback · alerts'],
];

/** Safety / trust section: the #1 objection for AI buyers. */
export function AiSafe({ n, total, title, lead, items = SAFE }) {
  return (
    <section className="section wrap">
      <DvHead n={n} total={total} label="Safe by design" title={title || <>{'Useful, and '}<span className="it">under control</span></>} lead={lead || 'AI only goes live when it’s accurate, private and easy to override. These four come with every build.'} />
      <div className="ai-safe">
        {items.map(([t, p, c], i) => (
          <div key={t} className="ai-safe__c dv-card" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
            <span className="ai-safe__lock" aria-hidden="true"><i></i></span>
            <b>{t}</b><p>{p}</p><code className="mono">{c}</code>
          </div>
        ))}
      </div>
    </section>
  );
}

const MODELS = [
  ['01', 'AI assessment', 'We review your processes and data, pick the use cases that pay off and estimate the return.', ['Use-case shortlist', 'Data readiness check', 'Written roadmap'], 'Typical · 1–2 weeks'],
  ['02', 'Pilot on your data', 'A working version on real data, tested against your own questions or documents.', ['Working prototype', 'Accuracy report', 'Go / no-go decision'], 'Typical · 3–6 weeks', true],
  ['03', 'Production build', 'Connected to your systems, secured, monitored and handed over to your team.', ['Integrations & roles', 'Monitoring & alerts', 'Training & handover'], 'Typical · 6–12 weeks'],
];

/** Engagement models (no prices). */
export function AiModels({ n, total, title, lead }) {
  return (
    <section className="section wrap">
      <DvHead n={n} total={total} label="How to start" title={title || <>{'Start small, '}<span className="it">prove it</span></>} lead={lead || 'Every step ends with a clear decision, so you never pay for a big build before the AI has proved itself.'} />
      <div className="dv-models">
        {MODELS.map(([k, t, p, li, chip, feat], i) => (
          <div key={t} className={`dv-model dv-card${feat ? ' dv-model--feat' : ''}`} data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
            {feat ? <span className="dv-model__flag mono">Most teams start here</span> : <span className="mono">Step {k}</span>}
            <h3>{t}</h3><p>{p}</p>
            <ul>{li.map((x) => <li key={x}>{x}</li>)}</ul>
            <span className="mono">{chip}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ==========================================================================
   SEO / AEO / GEO — structured data, quick answer and guide blocks.
   Content lives in aiSeo.jsx so every AI page follows one pattern.
   ========================================================================== */

export const aiSeo = (key) => AI_SEO[key];
const pathOf = (key) => (key === 'hub' ? AI_BASE : `${AI_BASE}/${key}`);

/** Next.js metadata for an AI page, from aiSeo.jsx. */
export function aiMeta(key) {
  const s = AI_SEO[key];
  return {
    title: s.title,
    description: s.desc,
    alternates: { canonical: pathOf(key) },
    openGraph: { type: 'website', url: pathOf(key), siteName: 'Buildaze', title: s.ogTitle, description: s.desc, images: ['/brand/og-image.png'] },
    twitter: { card: 'summary_large_image', title: s.ogTitle, description: s.desc, images: ['/brand/og-image.png'] },
  };
}

/** All FAQs a page shows (page's own + SEO extras), used by both the accordion and the schema. */
export const aiFaq = (key, own = []) => [...own, ...(AI_SEO[key].faq || [])];

/** Service + WebPage + BreadcrumbList + FAQPage JSON-LD (same model as the Shopify pages). */
export function AiLd({ page, faq = [] }) {
  const s = AI_SEO[page];
  const url = `${SITE}${pathOf(page)}`;
  const org = { '@id': `${SITE}/#organization` };
  const service = {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: s.name,
    serviceType: s.name,
    description: s.desc,
    url,
    provider: org,
    brand: org,
    areaServed: ['US', 'GB', 'CA', 'AU', 'AE', 'SG', 'MY', 'EU'].map((c) => ({ '@type': 'Country', name: c })),
    audience: { '@type': 'BusinessAudience', audienceType: 'Small, mid-size and enterprise businesses' },
  };
  if (page === 'hub') {
    service.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: 'AI development services',
      itemListElement: AI_SERVICES.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.name, description: x.short, url: `${SITE}${aiHref(x)}` } })),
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
      publisher: org,
      inLanguage: 'en',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.ai-answer__q h2', '.ai-answer__a'] },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services` },
        { '@type': 'ListItem', position: 3, name: 'AI development', item: `${SITE}${AI_BASE}` },
        ...(page === 'hub' ? [] : [{ '@type': 'ListItem', position: 4, name: s.name, item: url }]),
      ],
    },
  ];
  if (faq.length) graph.push({ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />;
}

/** Quick answer strip (AEO): a 40–60 word direct answer AI tools and snippets can lift. */
export function AiAnswer({ page }) {
  const { q, a, facts = [] } = AI_SEO[page].answer;
  return (
    <section className="ai-answer wrap" aria-label="Quick answer">
      <div className="ai-answer__in" data-reveal="">
        <div className="ai-answer__q"><span className="mono">Quick answer</span><h2>{q}</h2></div>
        <p className="ai-answer__a">{a}</p>
        {facts.length > 0 && <ul className="ai-answer__f">{facts.map(([k, v]) => <li key={v}><b>{k}</b><span className="mono">{v}</span></li>)}</ul>}
      </div>
    </section>
  );
}

/** Turns "[text](/url)" in guide copy into internal links. */
function linkify(text) {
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

/** Long-form guide: the depth Google and AI answers need (what, cost, time, how to choose). */
export function AiGuide({ page, n, total }) {
  const g = AI_SEO[page].guide;
  return (
    <section className="section wrap" id="guide">
      <DvHead n={n} total={total} label="Guide" title={g.title} lead={g.lead} />
      <div className="ai-guide">
        {g.items.map(([h, p], i) => (
          <article key={h} className="ai-guide__c dv-card" data-reveal="" style={{ '--d': `${(i % 2) * 0.06}s` }}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <h3>{h}</h3>
            <p>{linkify(p)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

// Shared pieces for the Digital Marketing category. Reuses the Development
// kit (header, cards, proof, FAQ, brief, sticky CTA) so marketing reads as
// part of the same system; adds the service list, switcher, honest
// measurement and ways of working.
import '@/styles/mkt-svc.css';
import { DvHead } from '@/components/svc/dev/DevKit';

export const MK_SERVICES = [
  { slug: 'seo', name: 'SEO', short: 'Technical fixes, page mapping and content that brings buyers.', icon: '⌕', want: 'Get found on Google for what we sell', group: 'Get found' },
  { slug: 'local-seo', name: 'Local SEO', short: 'Show up in the map pack and “near me” searches.', icon: '⌖', want: 'Win customers in our city or area', group: 'Get found' },
  { slug: 'ai-search-optimization', name: 'AI search optimization', short: 'Be the brand ChatGPT, Gemini and AI Overviews mention.', icon: '✦', want: 'Show up in ChatGPT and AI answers', group: 'Get found' },
  { slug: 'content-strategy', name: 'Content strategy', short: 'Content that answers what your buyers search and ask.', icon: '✎', want: 'Publish content that actually brings leads', group: 'Get found' },
  { slug: 'google-ads', name: 'Google Ads (PPC)', short: 'Search, Shopping and Performance Max for ready buyers.', icon: 'G', want: 'Reach buyers who are searching right now', group: 'Paid growth' },
  { slug: 'meta-ads', name: 'Meta Ads', short: 'Facebook and Instagram ads with steady creative testing.', icon: '◐', want: 'Make Facebook and Instagram ads profitable', group: 'Paid growth' },
  { slug: 'linkedin-ads', name: 'LinkedIn Ads', short: 'Reach decision-makers by job title, company and industry.', icon: 'in', want: 'Reach B2B decision-makers', group: 'Paid growth' },
  { slug: 'tiktok-ads', name: 'TikTok Ads', short: 'Short-form video ads built to stop the scroll.', icon: '♪', want: 'Sell to younger buyers with video', group: 'Paid growth' },
  { slug: 'social-media-marketing', name: 'Social media marketing', short: 'A steady, on-brand presence on the right channels.', icon: '◎', want: 'Post consistently without the stress', group: 'Keep them' },
  { slug: 'email-sms-marketing', name: 'Email, SMS & automation', short: 'Lifecycle flows that bring buyers back on autopilot.', icon: '✉', want: 'Bring past customers back', group: 'Keep them' },
  { slug: 'conversion-rate-optimization', name: 'Conversion rate optimization', short: 'Test and fix pages so more visitors become leads.', icon: '⇅', want: 'Turn more visitors into leads or sales', group: 'Convert & measure' },
  { slug: 'ecommerce-growth-marketing', name: 'Ecommerce growth marketing', short: 'Acquisition, conversion and retention planned together.', icon: '↗', want: 'Grow our online store, not just traffic', group: 'Convert & measure' },
  { slug: 'web-analytics-data-tracking', name: 'Analytics & tracking', short: 'GA4, pixels and conversions you can trust.', icon: '▤', want: 'Know which marketing actually works', group: 'Convert & measure' },
];
export const mkHref = (s) => `/services/digital-marketing/${s.slug}`;

export function MkCrumb({ current }) {
  return (
    <nav className="dv-crumb mono" aria-label="Breadcrumb">
      <a href="/">Home</a><span>/</span><a href="/services">Services</a><span>/</span>
      {current ? <><a href="/services/digital-marketing">Marketing</a><span>/</span><span aria-current="page">{current}</span></> : <span aria-current="page">Digital marketing</span>}
    </nav>
  );
}

export function MkNav({ current }) {
  return (
    <nav className="dv-nav wrap mono" aria-label="Marketing services">
      <a href="/services/digital-marketing" className={!current ? 'is-on' : undefined}>All marketing</a>
      {MK_SERVICES.map((s) => (
        <a key={s.slug} href={mkHref(s)} className={s.slug === current ? 'is-on' : undefined} aria-current={s.slug === current ? 'page' : undefined}>{s.name}</a>
      ))}
    </nav>
  );
}

/** Related marketing services. `pick` lets a page choose its natural pairs. */
export function MkSiblings({ current, pick }) {
  const list = (pick ? pick.map((p) => MK_SERVICES.find((s) => s.slug === p)).filter(Boolean) : MK_SERVICES.filter((s) => s.slug !== current)).slice(0, 6);
  return (
    <section className="section wrap">
      <DvHead label="More marketing services" title={<>{'Works best '}<span className="it">together</span></>} lead="Channels feed each other. One team plans them as one budget, with one report." />
      <div className="dv-sibs">
        {list.map((s, i) => (
          <a key={s.slug} className="dv-sib" href={mkHref(s)} data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
            <span className="dv-sib__i" aria-hidden="true">{s.icon}</span>
            <b>{s.name}</b><p>{s.short}</p><span className="dv-sib__go" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

const HONEST = [
  ['No fake guarantees', 'Nobody can promise rankings, ROAS or lead counts. We promise the work, the tracking and straight answers.'],
  ['Your accounts, your data', 'Ad accounts, analytics and content stay in your name. Leave any time and keep everything.'],
  ['Media spend kept separate', 'You pay Google, Meta and others directly. Our fee never hides inside your ad budget.'],
  ['Reports in plain words', 'What we did, what changed, what it earned and what’s next. Tied to leads and sales, not likes.'],
];

/** Honest measurement promises: the main objection for marketing buyers. */
export function MkHonest({ n, total, title, lead, items = HONEST }) {
  return (
    <section className="section wrap">
      <DvHead n={n} total={total} label="How we work" title={title || <>{'Honest by '}<span className="it">default</span></>} lead={lead || 'Most people have been burned by an agency before. These four rules come with every engagement.'} />
      <div className="mk-honest">
        {items.map(([t, p], i) => (
          <div key={t} className="mk-honest__c" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
            <span className="mk-honest__n mono">{String(i + 1).padStart(2, '0')}</span>
            <b>{t}</b><p>{p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** "How we prove it" — used where there is no fitting case-study number yet. */
export function MkProve({ n, total, title, lead, kpis }) {
  return (
    <section className="section wrap">
      <div className="mk-prove">
        <DvHead n={n} total={total} label="How we prove it" title={title || <>{'Baseline first, '}<span className="it">then results</span></>} lead={lead || 'Before we change anything we record where you are today. Every month we compare against it, in numbers you can check yourself.'} />
        <div className="mk-prove__grid">
          <ol className="mk-prove__steps">
            <li><span className="mono">Week 1</span><b>Tracking checked</b><p>Conversions, consent and attribution fixed first, so the numbers can be trusted.</p></li>
            <li><span className="mono">Week 2</span><b>Baseline recorded</b><p>Your current numbers, written down and agreed before any change.</p></li>
            <li><span className="mono">Monthly</span><b>Report and call</b><p>Same numbers, compared with the baseline, plus what we’ll do next.</p></li>
          </ol>
          <div className="mk-prove__rep" data-reveal="" aria-label="What your monthly report tracks">
            <span className="mk-prove__hd mono"><span>Your monthly report tracks</span><em>Your numbers</em></span>
            {kpis.map((k, i) => (
              <div key={k} className="mk-prove__k" style={{ '--i': i }}><span>{k}</span><i aria-hidden="true"><b></b></i></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const MODELS = [
  ['01', 'Audit & plan', 'We check your channels, site and tracking, then write a 90-day plan you can run yourself or with us.', ['Channel & tracking audit', 'Quick wins list', '90-day plan'], 'One-off · 1–2 weeks'],
  ['02', 'Monthly growth', 'We run the channels every month, test, improve and report in plain language.', ['Channel management', 'Monthly tests & content', 'Monthly report & call'], 'Monthly · cancel with notice', true],
  ['03', 'Full funnel', 'Ads, SEO, landing pages and tracking handled together by one team, with design and dev on hand.', ['Multi-channel plan', 'Landing pages & CRO', 'Weekly planning'], 'Custom scope'],
];

/** Ways to work (no prices; media spend always separate). */
export function MkModels({ n, total, title, lead }) {
  return (
    <section className="section wrap">
      <DvHead n={n} total={total} label="Ways to work" title={title || <>{'Plan first, '}<span className="it">then spend</span></>} lead={lead || 'Every engagement starts with a fixed quote. Media spend is always separate and paid straight to the platforms.'} />
      <div className="dv-models">
        {MODELS.map(([k, t, p, li, chip, feat], i) => (
          <div key={t} className={`dv-model dv-card${feat ? ' dv-model--feat' : ''}`} data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
            {feat ? <span className="dv-model__flag mono">Most clients start here</span> : <span className="mono">Option {k}</span>}
            <h3>{t}</h3><p>{p}</p>
            <ul>{li.map((x) => <li key={x}>{x}</li>)}</ul>
            <span className="mono">{chip}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Real proof that fits marketing: only these two figures exist today. */
export const MK_PROOF = [
  { v: '+12%', label: 'Add-to-cart rate', where: 'Catalogue intelligence · product discovery' },
  { v: '28→91', label: 'Mobile Lighthouse score', where: 'Shopify store rebuild · mobile' },
];

/** "Is this you?" — problems in the buyer's words, each with what we change. */
export function MkIsYou({ n, total, title, lead, items, label = 'Sound familiar?' }) {
  return (
    <section className="section wrap">
      <DvHead n={n} total={total} label={label} title={title} lead={lead} />
      <div className="mk-isyou">
        {items.map(([p, f], i) => (
          <div key={p} className="mk-isyou__r" data-reveal="" style={{ '--d': `${(i % 2) * 0.06}s` }}>
            <span className="mk-isyou__n mono">{String(i + 1).padStart(2, '0')}</span>
            <p className="mk-isyou__p">“{p}”</p>
            <span className="mk-isyou__ar" aria-hidden="true">→</span>
            <p className="mk-isyou__f">{f}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

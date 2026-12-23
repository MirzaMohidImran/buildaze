// Shopify category kit — the "store as stage" model.
// Every Shopify page reads like a shopping journey: hero stage → answer strip →
// symptom picker → before/after → checkout-bar process → proof receipts →
// cart of deliverables → fit check → FAQ → checkout-style brief.
// Prefix: sp- (unique across all stylesheets).
import BtnIcon from '@/components/BtnIcon';
import '@/styles/shop-svc.css';
import { SHOPIFY_WORK } from '@/lib/shopifyWork';

export const SP_BASE = '/shopify-growth-agency';

export const SP_GROUPS = [
  ['build', 'Build', 'Launch or rebuild the store'],
  ['scale', 'Scale', 'Grow past the basics'],
  ['grow', 'Grow', 'More traffic and more sales'],
  ['care', 'Care', 'Keep it running well'],
];

export const SP_PAGES = [
  { slug: 'store-design-development', name: 'Store design & development', short: 'A custom store built around your brand and buyers.', icon: '◰', group: 'build' },
  { slug: 'store-setup', name: 'Store setup', short: 'A new store configured, stocked and ready to sell.', icon: '⏻', group: 'build' },
  { slug: 'redesign', name: 'Store redesign', short: 'A fresh store without losing rankings or data.', icon: '◑', group: 'build' },
  { slug: 'theme-development', name: 'Theme development', short: 'Custom Online Store 2.0 themes and sections.', icon: '{ }', group: 'build' },
  { slug: 'dropshipping-store', name: 'Dropshipping store', short: 'A supplier-connected store that looks like a brand.', icon: '⇢', group: 'build' },
  { slug: 'shopify-plus', name: 'Shopify Plus', short: 'Plus builds, checkout extensions and automation.', icon: '+', group: 'scale' },
  { slug: 'headless', name: 'Headless & Hydrogen', short: 'A custom front end on Shopify’s back end.', icon: '⌁', group: 'scale' },
  { slug: 'b2b', name: 'B2B & wholesale', short: 'Price lists, company accounts and net terms.', icon: '▦', group: 'scale' },
  { slug: 'apps-integrations', name: 'Apps & integrations', short: 'Custom apps and ERP, CRM or 3PL connections.', icon: '⧉', group: 'scale' },
  { slug: 'migrations', name: 'Migrations', short: 'Move to Shopify with data, SEO and orders intact.', icon: '⇄', group: 'scale' },
  { slug: 'international-markets', name: 'International markets', short: 'Currencies, languages and Arabic RTL with Markets.', icon: '◍', group: 'scale' },
  { slug: 'conversion-rate-optimization', name: 'Conversion rate optimization', short: 'Fix the leaks between visit and checkout.', icon: '⇅', group: 'grow' },
  { slug: 'ab-testing', name: 'A/B testing', short: 'Test changes on real traffic before you commit.', icon: 'A|B', group: 'grow' },
  { slug: 'audit', name: 'Store audit', short: 'A clear list of what to fix first, and why.', icon: '⌕', group: 'grow' },
  { slug: 'seo', name: 'Shopify SEO', short: 'Technical, collection and product SEO that ranks.', icon: '↑', group: 'grow' },
  { slug: 'performance', name: 'Speed & performance', short: 'Faster themes, lighter apps, better Core Web Vitals.', icon: '↯', group: 'grow' },
  { slug: 'maintenance-support', name: 'Maintenance & support', short: 'A team on call for fixes, updates and changes.', icon: '✓', group: 'care' },
  { slug: 'hire-shopify-developer', name: 'Hire a Shopify developer', short: 'A dedicated developer working in your hours.', icon: '☺', group: 'care' },
  { slug: 'consulting', name: 'Shopify consulting', short: 'A senior second opinion and a 90-day plan.', icon: '◇', group: 'care' },
];
export const spHref = (slug) => (slug ? `${SP_BASE}/${slug}` : SP_BASE);
export const spPage = (slug) => SP_PAGES.find((p) => p.slug === slug);

/* ---------- structured data ---------- */
export function SpLd({ slug, name, desc, faq = [], type = 'Service', area }) {
  const url = `https://www.buildaze.com${spHref(slug)}`;
  const graph = [
    {
      '@type': type,
      '@id': `${url}#service`,
      name,
      serviceType: name,
      description: desc,
      url,
      provider: { '@type': 'Organization', name: 'BUILDAZE', url: 'https://www.buildaze.com' },
      areaServed: area || ['US', 'GB', 'AU', 'AE', 'SG', 'MY', 'EU'].map((c) => ({ '@type': 'Country', name: c })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.buildaze.com/' },
        { '@type': 'ListItem', position: 2, name: 'Shopify', item: `https://www.buildaze.com${SP_BASE}` },
        ...(slug ? [{ '@type': 'ListItem', position: 3, name, item: url }] : []),
      ],
    },
  ];
  if (faq.length) graph.push({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />;
}

/* ---------- breadcrumb ---------- */
export function SpCrumb({ name }) {
  return (
    <nav className="sp-crumb mono" aria-label="Breadcrumb">
      <a href="/">Home</a><i>/</i>
      {name ? <><a href={SP_BASE}>Shopify</a><i>/</i><span aria-current="page">{name}</span></> : <span aria-current="page">Shopify</span>}
    </nav>
  );
}

/* ---------- heading block ---------- */
export function SpHead({ n, label, title, lead, center, light }) {
  return (
    <div className={`sp-head${center ? ' sp-head--c' : ''}${light ? ' sp-head--l' : ''}`}>
      <div>
        <span className="sp-kick mono" data-reveal="">{n && <b>{n}</b>}{label}</span>
        <h2 className="sp-h2" data-split="">{title}</h2>
      </div>
      {lead && <p className="sp-lead" data-reveal="">{lead}</p>}
    </div>
  );
}

/* ---------- hero: copy left, live store stage right ---------- */
export function SpHero({ name, kicker, title, lead, stage, chips = [], primary = 'Get 3 free fixes', primaryHref = '#brief', secondary = 'See Shopify work', secondaryHref = '#work', tone }) {
  return (
    <section className={`sp-hero${tone ? ` sp-hero--${tone}` : ''}`}>
      <div className="sp-hero__grid wrap">
        <div className="sp-hero__copy">
          <SpCrumb name={name} />
          <span className="sp-hero__kick mono" data-reveal=""><i className="sp-dot" aria-hidden="true"></i>{kicker}</span>
          <h1 className="sp-hero__h" data-split="">{title}</h1>
          <p className="sp-hero__lead" data-reveal="">{lead}</p>
          <div className="sp-hero__cta" data-reveal="">
            <a className="btn btn--sun" href={primaryHref}>{primary}{' '}<BtnIcon /></a>
            <a className="sp-ghost mono" href={secondaryHref}>{secondary}{secondaryHref.startsWith('#') ? ' ↓' : ' ↗'}</a>
          </div>
          {chips.length > 0 && (
            <ul className="sp-hero__chips mono" data-reveal="">{chips.map((c) => <li key={c}>{c}</li>)}</ul>
          )}
        </div>
        <div className="sp-hero__stage" aria-hidden="true">{stage}</div>
      </div>
    </section>
  );
}

/** Browser-window frame used by the hero stages. */
export function SpWindow({ url = 'yourstore.com', children, className = '' }) {
  return (
    <div className={`sp-win ${className}`}>
      <div className="sp-win__bar"><i></i><i></i><i></i><span className="mono">{url}</span></div>
      <div className="sp-win__body">{children}</div>
    </div>
  );
}

/* ---------- answer strip (AEO) ---------- */
export function SpAnswer({ q, a, facts = [] }) {
  return (
    <section className="sp-answer wrap" aria-label="Quick answer">
      <div className="sp-answer__in" data-reveal="">
        <div className="sp-answer__q">
          <span className="mono">Quick answer</span>
          <h2>{q}</h2>
        </div>
        <p className="sp-answer__a">{a}</p>
        {facts.length > 0 && (
          <ul className="sp-answer__f">{facts.map(([k, v]) => <li key={v}><b>{k}</b><span className="mono">{v}</span></li>)}</ul>
        )}
      </div>
    </section>
  );
}

/* ---------- process as checkout progress ---------- */
export function SpCheckout({ n, title, lead, steps }) {
  return (
    <section className="section wrap">
      <SpHead n={n} label="How it works" title={title} lead={lead} />
      <ol className="sp-co" data-reveal="" style={{ '--steps': steps.length }}>
        <span className="sp-co__track" aria-hidden="true"><span></span></span>
        {steps.map(([t, time, p], i) => (
          <li key={t} className="sp-co__s" style={{ '--i': i }}>
            <span className="sp-co__dot mono">{i + 1}</span>
            <span className="sp-co__time mono">{time}</span>
            <b>{t}</b>
            <p>{p}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- proof receipts ---------- */
export const SP_RECEIPTS = {
  speed: { ref: 'BZ-PERF', title: 'Shopify store rebuild', where: 'Mobile storefront', big: '28 → 91', unit: 'Lighthouse performance', lines: [['Theme', 'Rebuilt lean'], ['Apps', 'Audited, trimmed'], ['Media', 'Resized, lazy-loaded']], note: 'Lab score on mobile. Not a revenue claim.', href: '/work#shopify' },
  cart: { ref: 'BZ-DISC', title: 'Catalogue intelligence', where: 'Product discovery', big: '+12%', unit: 'Add-to-cart rate', lines: [['Search', 'Smarter matching'], ['Filters', 'Cleaned attributes'], ['Recs', 'Related products']], note: 'Measured on the client’s own analytics.' },
  stores: { ref: 'BZ-PORT', title: 'Shopify portfolio', where: 'US · UK · AU · UAE · CA', big: String(SHOPIFY_WORK.length), unit: 'Stores in our Shopify portfolio', lines: [['Health & beauty', String(SHOPIFY_WORK.filter((p) => p.cat === 'health').length)], ['Fashion', String(SHOPIFY_WORK.filter((p) => p.cat === 'fashion').length)], ['Food & home', String(SHOPIFY_WORK.filter((p) => p.cat === 'food' || p.cat === 'home').length)]], note: 'Screenshots on our Work page.', href: '/work#shopify' },
};
export function SpReceipts({ n, title, lead, pick = ['speed', 'cart', 'stores'] }) {
  return (
    <section className="section wrap" id="proof">
      <SpHead n={n} label="Proof, not promises" title={title} lead={lead} />
      <div className="sp-rc">
        {pick.map((k, i) => {
          const r = SP_RECEIPTS[k];
          const Tag = r.href ? 'a' : 'div';
          return (
            <Tag key={k} className="sp-rc__card" href={r.href} data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <div className="sp-rc__top mono"><span>{r.ref}</span><span>Receipt</span></div>
              <b className="sp-rc__t">{r.title}</b>
              <span className="sp-rc__w mono">{r.where}</span>
              <div className="sp-rc__lines mono">{r.lines.map(([a, b]) => <div key={a}><span>{a}</span><i></i><span>{b}</span></div>)}</div>
              <div className="sp-rc__total"><span className="mono">{r.unit}</span><strong>{r.big}</strong></div>
              <span className="sp-rc__note">{r.note}{r.href ? ' ↗' : ''}</span>
            </Tag>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- deliverables as a cart ---------- */
export function SpCart({ n, title, lead, items, name }) {
  return (
    <section className="section wrap">
      <div className="sp-cart">
        <div className="sp-cart__l">
          <SpHead n={n} label="What you get" title={title} lead={lead} />
        </div>
        <div className="sp-cart__box" data-reveal="">
          <div className="sp-cart__hd mono"><span>Your cart — {name}</span><span>{String(items.length).padStart(2, '0')} items</span></div>
          <ul>
            {items.map(([t, p], i) => (
              <li key={t} style={{ '--i': i }}>
                <span className="sp-cart__q mono">1×</span>
                <div><b>{t}</b><p>{p}</p></div>
                <span className="sp-cart__ok" aria-hidden="true">✓</span>
              </li>
            ))}
          </ul>
          <div className="sp-cart__ft">
            <div><span className="mono">Price</span><b>Quoted to your scope</b></div>
            <p>Based on store size, complexity and timeline. Fixed scope preferred, hourly available. Terms apply.</p>
            <a className="btn btn--sun" href="#brief">Get my quote{' '}<BtnIcon /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- fit check ---------- */
export function SpFit({ n, yes, no }) {
  return (
    <section className="section wrap">
      <SpHead n={n} label="Fit check" title={<>{'Is this '}<span className="it">right for you?</span></>} center />
      <div className="sp-fit">
        <div className="sp-fit__c sp-fit__c--y" data-reveal=""><span className="mono">Good fit</span><ul>{yes.map((t) => <li key={t}>{t}</li>)}</ul></div>
        <div className="sp-fit__c sp-fit__c--n" data-reveal="" style={{ '--d': '.08s' }}><span className="mono">Not the best fit</span><ul>{no.map((t) => <li key={t}>{t}</li>)}</ul></div>
      </div>
    </section>
  );
}

/* ---------- real Shopify work strip ---------- */
export function SpWork({ n, title, lead, ids }) {
  const list = ids ? ids.map((id) => SHOPIFY_WORK.find((p) => p.img === id)).filter(Boolean) : SHOPIFY_WORK;
  return (
    <section className="section" id="work">
      <div className="wrap"><SpHead n={n} label="Real Shopify stores" title={title} lead={lead} /></div>
      <div className="sp-work" data-reveal="">
        <div className="sp-work__track" style={{ '--n': list.length }}>
          {[...list, ...list].map((p, i) => (
            <figure key={`${p.img}-${i}`} className="sp-work__card" aria-hidden={i >= list.length ? 'true' : undefined}>
              <div className="sp-work__img"><img src={`/assets/img/shopify/${p.img}-desktop.jpg`} alt={i < list.length ? `${p.title} Shopify store built by BUILDAZE` : ''} loading="eager" fetchPriority="low" decoding="async" width="1440" height="900" /></div>
              <figcaption><b>{p.title}</b><span className="mono">{p.sector}{p.region ? ` · ${p.region}` : ''}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="wrap sp-work__more"><a className="sp-ghost mono" href="/work#shopify">See all {SHOPIFY_WORK.length} stores ↗</a></div>
    </section>
  );
}

/* ---------- FAQ ---------- */
export function SpFaq({ n, title, items }) {
  return (
    <section className="section wrap" id="faq">
      <div className="sp-faq">
        <div className="sp-faq__l">
          <SpHead n={n} label="Questions" title={title} />
          <p className="sp-lead" data-reveal="">{'Not covered here? Email '}<a className="ulink c-paper" href="mailto:team@buildaze.com">team@buildaze.com</a>{'. A Shopify developer replies within 2 working hours.'}</p>
        </div>
        <div className="acc acc--faq sp-faq__acc" data-single="">
          {items.map(([q, a], i) => (
            <div key={q} className={`acc__item${i === 0 ? ' is-open' : ''}`} data-reveal="">
              <button className="acc__head" type="button"><span className="mono">{String(i + 1).padStart(2, '0')}</span><span className="acc__t">{q}</span><span className="acc__pm"></span></button>
              <div className="acc__body"><div><div className="acc__inner"><p>{a}</p></div></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- checkout-style brief ---------- */
export function SpBrief({ service, n, title, lead, goals = [], platform = false }) {
  const id = 'brief';
  return (
    <section className="section wrap" id={id}>
      <div className="sp-brief">
        <div className="sp-brief__l">
          <SpHead n={n} label="Checkout — 2 minutes" title={title} lead={lead} />
          <div className="sp-brief__free" data-reveal="">
            <b>Free: 3 quick fixes for your store</b>
            <p>Send your store URL. A Shopify developer reviews it and replies with the 3 changes we would make first. A full audit is free during our seasonal offers, such as Cyber Monday.</p>
          </div>
        </div>
        <div className="form form--bordered sp-brief__f">
          <form data-form="" action="#" method="post" className="form__body">
            <input type="hidden" name="service" value={service} />
            <ol className="sp-brief__prog mono" aria-hidden="true"><li className="is-on">Contact</li><li>Store</li><li>Goal</li></ol>
            <fieldset className="sp-brief__step">
              <legend className="mono">1 · Contact</legend>
              <div className="field"><input id={`${id}-name`} name="name" type="text" placeholder=" " required autoComplete="name" /><label htmlFor={`${id}-name`}>Your name</label><span className="field__err">Please tell us your name</span></div>
              <div className="field"><input id={`${id}-email`} name="email" type="email" placeholder=" " required autoComplete="email" /><label htmlFor={`${id}-email`}>Work email</label><span className="field__err">A valid email, please</span></div>
            </fieldset>
            <fieldset className="sp-brief__step">
              <legend className="mono">2 · Store</legend>
              <div className="field"><input id={`${id}-url`} name="store" type="text" placeholder=" " autoComplete="url" /><label htmlFor={`${id}-url`}>{platform ? 'Current store URL (any platform)' : 'Store URL (if live)'}</label></div>
            </fieldset>
            {goals.length > 0 && (
              <fieldset className="sp-brief__step">
                <legend className="mono">3 · Goal</legend>
                <div className="chips mono">{goals.map((g, i) => <label key={g} className="chip"><input type="radio" name="goal" value={g} defaultChecked={i === 0} />{g}</label>)}</div>
              </fieldset>
            )}
            <div className="field"><textarea id={`${id}-msg`} name="message" placeholder=" " rows="2" /><label htmlFor={`${id}-msg`}>Anything we should know?</label></div>
            <div className="form__send"><span className="mono muted">No spam. NDA on request.</span><button className="btn btn--sun" type="submit">Place my request{' '}<BtnIcon /></button></div>
          </form>
          <div className="form__ok" role="status"><div className="form__ok-orb"></div><b>Request received.</b><p className="muted">Someone from our team will contact you within about 2 hours during working hours. Urgent? Call <a className="ulink" href="tel:+14152946773">+1 (415) 294-6773</a>.</p></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- related Shopify services ---------- */
export function SpRelated({ current, pick, n }) {
  const list = (pick ? pick.map(spPage).filter(Boolean) : SP_PAGES.filter((p) => p.slug !== current)).slice(0, 4);
  return (
    <section className="section wrap">
      <SpHead n={n} label="Often paired with" title={<>{'Next in '}<span className="it">your cart</span></>} />
      <div className="sp-rel">
        {list.map((p, i) => (
          <a key={p.slug} href={spHref(p.slug)} className="sp-rel__c" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
            <span className="sp-rel__i mono" aria-hidden="true">{p.icon}</span>
            <b>{p.name}</b><p>{p.short}</p>
            <span className="sp-rel__add mono">Add to plan +</span>
          </a>
        ))}
      </div>
      <div className="sp-rel__all"><a className="sp-ghost mono" href={SP_BASE}>All Shopify services ↗</a></div>
    </section>
  );
}

/* ---------- mobile sticky ---------- */
export function SpSticky() {
  return (
    <div className="sp-sticky" role="complementary" aria-label="Quick contact">
      <span className="mono">3 free fixes · reply in 1 day</span>
      <a className="btn btn--sun" href="#brief">Get a quote{' '}<BtnIcon /></a>
    </div>
  );
}

/* ---------- closing band ---------- */
export function SpClose({ title, line }) {
  return (
    <section className="section wrap">
      <div className="sp-close" data-reveal="">
        <span className="sp-close__ticker mono" aria-hidden="true">{'Shopify ✺ Shopify Plus ✺ Hydrogen ✺ Markets ✺ Checkout ✺ Liquid ✺ '.repeat(3)}</span>
        <h2 className="sp-h2" data-split="">{title}</h2>
        <p className="sp-lead">{line}</p>
        <div className="sp-close__cta"><a className="btn btn--sun" href="#brief">Get 3 free fixes{' '}<BtnIcon /></a><a className="sp-ghost mono" href="/contact">Book a call ↗</a></div>
      </div>
    </section>
  );
}

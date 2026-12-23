import BtnIcon from '@/components/BtnIcon';
// Shared building blocks for the Services hub and the five service pages.
// Each page composes these with its own signature sections, so the pages
// share CRO patterns (CTA pairs, trust line, FAQ, final CTA, cross-links)
// without being clones.

export const PHONE = '+1 (415) 294-6773';
export const PHONE_HREF = 'tel:+14152946773';
export const EMAIL = 'team@buildaze.com';

export const SERVICES = [
  { slug: 'design', href: '/services/design', n: '01', a: 'Design', b: 'studio', cat: 'UI/UX · Brand · App design', img: '/assets/img/photo/paper-moon.jpg' },
  { slug: 'development', href: '/services/development', n: '02', a: 'Web & app', b: 'development', cat: 'Websites · Apps · Software', img: '/assets/img/photo/primitives.jpg' },
  { slug: 'shopify', href: '/shopify-growth-agency', n: '03', a: 'Shopify', b: 'growth', cat: 'Stores · CRO · SEO · Speed', img: '/assets/img/photo/northbound.jpg' },
  { slug: 'ai', href: '/services/ai-development', n: '04', a: 'AI &', b: 'chatbots', cat: 'Chatbots · Voice agents · Automation', img: '/assets/img/photo/glass-orb.jpg' },
  { slug: 'marketing', href: '/services/digital-marketing', n: '05', a: 'Digital', b: 'marketing', cat: 'SEO · Ads · Analytics', img: '/assets/img/photo/second-sun.jpg' },
];

export function Btn({ href, children, variant = 'btn--sun' }) {
  return <a className={`btn ${variant}`} href={href} data-magnetic="">{children}{' '}<BtnIcon /></a>;
}

/** Page hero: breadcrumb, big title, value line, CTA pair and a trust line. */
export function SvcHero({ crumb, parent = ['Services', '/services'], title, kicker, lead, primary = 'Book a free call', primaryHref = '/contact', secondary, secondaryHref, chips = [], liquid = false }) {
  return (
    <section className={`phero svc-hero${liquid ? ' svc-hero--liquid' : ''}`}>
      {liquid && (
        <div className="lq" aria-hidden="true">
          <div className="lq__blobs"><i></i><i></i><i></i><i></i><i></i></div>
          <div className="lq__scrim"></div>
          <div className="lq__grain"></div>
        </div>
      )}
      <nav className="phero__crumb mono" aria-label="Breadcrumb">
        <a href="/">Home</a><span>/</span>
        {crumb ? <><a href={parent[1]}>{parent[0]}</a><span>/</span><span>{crumb}</span></> : <span>Services</span>}
      </nav>
      <h1 className="phero__title" data-split="">{title}</h1>
      <div className="phero__foot">
        <span className="mono muted" data-reveal="">{kicker}</span>
        <div className="svc-hero__r" data-reveal="" style={{ '--d': '.15s' }}>
          <p className="lead">{lead}</p>
          <div className="svc-hero__ctas">
            <Btn href={primaryHref}>{primary}</Btn>
            {secondary && <a className="ulink svc-hero__alt" href={secondaryHref}>{secondary}</a>}
          </div>
          <ul className="svc-trust mono">
            <li><a className="ulink" href="https://clutch.co/profile/buildaze" target="_blank" rel="noopener">Find us on Clutch ↗</a></li>
            <li>500+ projects since 2019</li>
            <li>Fixed quote after a free call</li>
          </ul>
        </div>
      </div>
      {chips.length > 0 && (
        <div className="chips mono svc-hero__chips" data-reveal="">
          {chips.map(([label, href]) => <a key={label} className="chip" href={href}>{label}</a>)}
        </div>
      )}
    </section>
  );
}

/** Section heading row in the template's shead style. */
export function SHead({ title, meta, b, rule = false }) {
  return (
    <div className={`shead${rule ? ' shead--rule' : ''}`}>
      <h2 data-split="">{title}</h2>
      <div className="shead__meta mono" data-reveal=""><span>{meta}</span>{b && <b>{b}</b>}</div>
    </div>
  );
}

/** Process phases. Accepts 4 or 5 steps: [label, title(jsx), text, chip]. */
export function Process({ title, lead, steps }) {
  return (
    <section className="section wrap" id="process">
      <div className="method__top">
        <h2 data-split="">{title}</h2>
        <p className="lead" data-reveal="">{lead}</p>
      </div>
      <div className={`phases${steps.length === 5 ? ' phases--5' : ''}`}>
        {steps.map(([label, h, p, chip], i) => (
          <div key={label} className={`phase${i === steps.length - 1 ? ' is-active' : ''}`} data-reveal="" style={{ '--d': `${i * 0.1}s` }}>
            <svg data-art="phase" data-phase={String(Math.round((i / (steps.length - 1)) * 100) / 100)} {...(i === steps.length - 1 ? { 'data-active': 'true' } : {})}></svg>
            <span className="mono c-sun">{String(i + 1).padStart(2, '0')} — {label}</span>
            <h4>{h}</h4>
            <p>{p}</p>
            {chip && <span className="chip mono">{chip}</span>}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Mid-page CTA strip: a short nudge right after the problem/solution part. */
export function MidCta({ text, cta = 'Get a free quote', href = '/contact' }) {
  return (
    <div className="svc-mid wrap" data-reveal="">
      <p>{text}</p>
      <div className="svc-mid__a"><Btn href={href}>{cta}</Btn><a className="ulink mono" href={PHONE_HREF}>or call {PHONE}</a></div>
    </div>
  );
}

/** FAQ: objections answered before the final CTA. items = [q, a]. */
export function Faq({ items, title = <>{'Before you '}<span className="it c-sun">ask</span></> }) {
  return (
    <section className="section wrap split-2" id="faq">
      <div>
        <h2 className="display fs-d3" data-split="">{title}</h2>
        <p className="lead" style={{ marginTop: '30px', maxWidth: '420px' }} data-reveal="">
          {'Still unsure? Email '}<a className="ulink c-paper" href={`mailto:${EMAIL}`}>{EMAIL}</a>{' or call '}<a className="ulink c-paper" href={PHONE_HREF}>{PHONE}</a>{'. A real person replies within 2 working hours.'}
        </p>
      </div>
      <div className="acc acc--faq" data-single="">
        {items.map(([q, a], i) => (
          <div key={q} className={`acc__item${i === 0 ? ' is-open' : ''}`} data-reveal="">
            <button className="acc__head" type="button"><span className="mono">{String(i + 1).padStart(2, '0')}</span><span className="acc__t">{q}</span><span className="acc__pm"></span></button>
            <div className="acc__body"><div><div className="acc__inner"><p>{a}</p></div></div></div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Other services, as big hover rows: keeps visitors moving instead of leaving. */
export function Related({ current, title = <>{'Pairs well '}<span className="it c-sun">with</span></> }) {
  const list = SERVICES.filter((s) => s.slug !== current);
  return (
    <section className="section">
      <div className="wrap"><SHead title={title} meta="(More services) — One team, one plan" rule /></div>
      <div className="lqlist wrap">
        {list.map((s) => (
          <a key={s.slug} className="lqrow" href={s.href} data-reveal="">
            <span className="mono">{s.n}</span>
            <span className="lqrow__t">{`${s.a} `}<span className="it">{s.b}</span></span>
            <span className="mono lqrow__c">{s.cat}</span>
            <span className="mono lqrow__x">Explore</span>
            <img src={s.img} alt="" loading="lazy" />
            <span className="lqrow__ar">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

/** Final CTA band with a low-friction alternative (email). */
export function CtaBand({ title, text, cta = 'Book a free call' }) {
  return (
    <section className="cta-band" data-reveal="scale">
      <div className="cta-band__orb" aria-hidden="true"></div>
      <h2 data-split="">{title}</h2>
      <div>
        <p>{text}</p>
        <div className="cta-band__actions">
          <a className="btn btn--ink" href="/contact" data-magnetic="">{cta}{' '}<BtnIcon /></a>
          <a className="cta-band__alt mono" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
    </section>
  );
}

/** Pricing plans, shared with the homepage figures. `note` sets the per-service context line. */
export function Plans({ title, meta = '(Pricing) — Fixed quotes, no surprises', plans }) {
  const icons = [
    <svg key="a" className="plan__icon" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="none" stroke="#F5F6F0" strokeDasharray="3 4"></circle><circle cx="32" cy="32" r="10" fill="#F5F6F0"></circle></svg>,
    <svg key="b" className="plan__icon" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0E0F0C"></circle><circle cx="40" cy="28" r="24" fill="#c8f542"></circle></svg>,
    <svg key="c" className="plan__icon" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="none" stroke="#FF4F1F"></circle><circle cx="32" cy="32" r="18" fill="none" stroke="#FF4F1F"></circle><circle cx="32" cy="32" r="6" fill="#FF4F1F"></circle></svg>,
  ];
  return (
    <section className="section wrap" id="pricing">
      <div style={{ textAlign: 'center', marginBottom: '60px' }}><span className="mono muted" style={{ display: 'block', marginBottom: '24px' }}>{meta}</span><h2 className="display fs-d3" data-split="">{title}</h2></div>
      <div className="plans">
        {plans.map((p, i) => (
          <div key={p.name} className={`plan${i === 1 ? ' plan--feat' : ''}`} data-reveal="" style={{ '--d': `${i * 0.1}s` }}>
            {i === 1 && <span className="plan__flag mono">Most popular</span>}
            <div className="plan__head">{icons[i]}<span className={`mono${i === 1 ? '' : ' muted'}`}>{p.tag}</span></div>
            <h3>{p.name}{' '}<span className="it">{p.it}</span></h3>
            <p>{p.text}</p>
            <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="plan__price"><b>{p.price}<small>{p.small}</small></b><a className="circle-btn" href="/contact" aria-label={`Ask about ${p.name} ${p.it}`}>→</a></div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Shared pieces for the Development category (hub + development service pages).
// Every page builds its own hero and signature sections; this file only holds
// what must look and behave the same across the category so the pages feel
// connected: section headers, the service switcher, trust row, brief form,
// sibling links, proof data and the mobile sticky CTA.
import BtnIcon from '@/components/BtnIcon';
import '@/styles/dev-svc.css';

export const DEV_SERVICES = [
  { slug: 'web-development', name: 'Web development', short: 'Fast, SEO-ready websites your team can edit.', need: 'People find you, trust you and get in touch', icon: '</>', time: '4–8 wks' },
  { slug: 'saas-development', name: 'SaaS development', short: 'Multi-tenant products with billing, roles and analytics.', need: 'Customers pay monthly to use your software', icon: '∞', time: '3–6 mo' },
  { slug: 'mvp-development', name: 'MVP development', short: 'The smallest useful version, launched and measured.', need: 'You need to test an idea with real users, fast', icon: '▲', time: '6–12 wks' },
  { slug: 'web-applications', name: 'Web apps & dashboards', short: 'Portals, booking systems and dashboards in the browser.', need: 'People log in to book, manage or track something', icon: '▦', time: '6–16 wks' },
  { slug: 'app-development', name: 'App development', short: 'iOS and Android apps, built, tested and shipped.', need: 'Customers use you daily, on their phone', icon: '▯', time: '3–6 mo' },
  { slug: 'ecommerce-development', name: 'Ecommerce development', short: 'Custom catalogues, carts and checkouts that convert.', need: 'You sell products online beyond a standard theme', icon: '◍', time: '6–14 wks' },
  { slug: 'custom-software', name: 'Custom software', short: 'Internal tools and systems shaped around your workflow.', need: 'Your team runs on spreadsheets and copy-paste', icon: '⚙', time: '8–20 wks' },
];
export const dvHref = (slug) => `/services/development/${slug}`;

// Real figures from the case studies in the Work section (keep in sync with /work).
export const PROOF = [
  { v: '−38%', label: 'First-response time', where: 'Support copilot · SaaS support product' },
  { v: '+12%', label: 'Add-to-cart rate', where: 'Catalogue intelligence · product discovery' },
  { v: '−42%', label: 'Manual review time', where: 'Underwriting risk copilot · claims tooling' },
];

/** Section header used on every development section: keeps the page one story. */
export function DvHead({ n, total, label, title, lead, center = false }) {
  return (
    <div className={`dv-head${center ? ' dv-head--c' : ''}`}>
      <div>
        <span className="dv-kick mono" data-reveal="">{n && <b>{n}{total ? ` / ${total}` : ''}</b>}{label}</span>
        <h2 className="dv-h2" data-split="">{title}</h2>
      </div>
      {lead && <p className="dv-lead" data-reveal="" style={{ '--d': '.1s' }}>{lead}</p>}
    </div>
  );
}

export function DvBtn({ href, children, ghost = false }) {
  return ghost
    ? <a className="dv-ghost" href={href}>{children}</a>
    : <a className="btn btn--sun" href={href} data-magnetic="">{children}{' '}<BtnIcon /></a>;
}

/** Breadcrumb for development pages. */
export function DvCrumb({ current }) {
  return (
    <nav className="dv-crumb mono" aria-label="Breadcrumb">
      <a href="/">Home</a><span>/</span><a href="/services">Services</a><span>/</span>
      {current ? <><a href="/services/development">Development</a><span>/</span><span aria-current="page">{current}</span></> : <span aria-current="page">Development</span>}
    </nav>
  );
}

/** Short trust row under each hero; wraps cleanly, never overflows. */
export function DvTrust({ items = ['Find us on Clutch', 'Weekly working releases', 'Fixed quote after a free call', 'You own the code'] }) {
  return (
    <ul className="dv-trust mono">
      {items.map((t) => <li key={t}>{t === 'Find us on Clutch' ? <a href="https://clutch.co/profile/buildaze" target="_blank" rel="noopener">{t} ↗</a> : t}</li>)}
    </ul>
  );
}

/** Switcher across the development services (sits under each hero). */
export function DvNav({ current }) {
  return (
    <nav className="dv-nav wrap mono" aria-label="Development services">
      <a href="/services/development" className={!current ? 'is-on' : undefined}>All development</a>
      {DEV_SERVICES.map((s) => (
        <a key={s.slug} href={dvHref(s.slug)} className={s.slug === current ? 'is-on' : undefined} aria-current={s.slug === current ? 'page' : undefined}>{s.name}</a>
      ))}
    </nav>
  );
}

/** Proof strip using measured project figures. */
export function DvProof({ n, total, title, lead, items = PROOF }) {
  return (
    <section className="section wrap">
      <div className="dv-proof">
        <DvHead n={n} total={total} label="Proof — measured against a stated baseline" title={title} lead={lead} />
        <div className="dv-proof__grid">
          {items.map((p, i) => (
            <a key={p.label} className="dv-proof__c" href="/work#results" data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <b>{p.v}</b><span className="dv-proof__l">{p.label}</span><span className="mono">{p.where}</span><span className="dv-proof__go mono">See our results →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * On-page brief form (the primary conversion point of every page).
 * groups = [[label, name, 'radio'|'checkbox', [[value, text, checked?], …]], …]
 */
export function DvBrief({ id = 'brief', service, n, total, title, lead, groups = [], extra, cta = 'Send my brief', ask = 'What should it do?' }) {
  return (
    <section className="section wrap" id={id}>
      <div className="dv-brief">
        <div className="dv-brief__l">
          <span className="dv-kick mono" data-reveal="">{n && <b>{n}{total ? ` / ${total}` : ''}</b>}Start here — 2 minutes</span>
          <h2 className="dv-h2" data-split="">{title}</h2>
          <p className="dv-lead" data-reveal="">{lead}</p>
          <ol className="dv-brief__steps">
            <li><b>1</b><span>We read your brief and reply within 2 working hours</span></li>
            <li><b>2</b><span>Free 30-minute call to agree the goal and the first version</span></li>
            <li><b>3</b><span>Written scope with a fixed quote and milestones</span></li>
          </ol>
        </div>
        <div className="form form--bordered dv-brief__f">
          <form data-form="" action="#" method="post" className="form__body">
            <input type="hidden" name="service" value={service} />
            <span className="form__label mono">{service} — project brief</span>
            <div className="field"><input id={`${id}-name`} name="name" type="text" placeholder=" " required autoComplete="name" /><label htmlFor={`${id}-name`}>Your name</label><span className="field__n mono">01</span><span className="field__err">Please tell us your name</span></div>
            <div className="field"><input id={`${id}-email`} name="email" type="email" placeholder=" " required autoComplete="email" /><label htmlFor={`${id}-email`}>Work email</label><span className="field__n mono">02</span><span className="field__err">A valid email, please</span></div>
            {extra && <div className="field"><input id={`${id}-${extra[0]}`} name={extra[0]} type="text" placeholder=" " /><label htmlFor={`${id}-${extra[0]}`}>{extra[1]}</label><span className="field__n mono">03</span></div>}
            {groups.map(([label, name, type, opts]) => (
              <fieldset key={name} className="dv-brief__g">
                <legend className="mono">{label}</legend>
                <div className="chips mono">{opts.map(([v, t, on]) => <label key={v} className="chip"><input type={type} name={name} value={v} defaultChecked={!!on} />{t}</label>)}</div>
              </fieldset>
            ))}
            <div className="field"><textarea id={`${id}-msg`} name="message" placeholder=" " rows="2" required /><label htmlFor={`${id}-msg`}>{ask}</label><span className="field__n mono">{extra ? '04' : '03'}</span><span className="field__err">A few words, please</span></div>
            <div className="form__send"><span className="mono muted">No spam. NDA on request.</span><button className="btn btn--sun" type="submit">{cta}{' '}<BtnIcon /></button></div>
          </form>
          <div className="form__ok" role="status"><div className="form__ok-orb"></div><b>Brief received.</b><p className="muted">Someone from our team will contact you within about 2 hours during working hours. Urgent? Call <a className="ulink" href="tel:+14152946773">+1 (415) 294-6773</a>.</p></div>
        </div>
      </div>
    </section>
  );
}

/** Other development services. */
export function DvSiblings({ current, n, total }) {
  const list = DEV_SERVICES.filter((s) => s.slug !== current);
  return (
    <section className="section wrap">
      <DvHead n={n} total={total} label="More development services" title={<>{'Built by the '}<span className="it">same team</span></>} lead="Most projects combine two or more of these. One team, one plan, one point of contact." />
      <div className="dv-sibs">
        {list.map((s, i) => (
          <a key={s.slug} className="dv-sib" href={dvHref(s.slug)} data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
            <span className="dv-sib__i" aria-hidden="true">{s.icon}</span>
            <b>{s.name}</b>
            <p>{s.short}</p>
            <span className="dv-sib__go" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

/** Mobile-only sticky CTA bar. */
export function DvSticky({ label = 'Get a fixed quote', href = '#brief', note = 'Free call · reply in 1 day' }) {
  return (
    <div className="dv-sticky" role="complementary" aria-label="Quick contact">
      <span className="mono">{note}</span>
      <a className="btn btn--sun" href={href}>{label}{' '}<BtnIcon /></a>
    </div>
  );
}

/** FAQ in the development header style (same accordion behaviour as the site). */
export function DvFaq({ n, total, title, items }) {
  return (
    <section className="section wrap" id="faq">
      <div className="dv-faq">
        <div className="dv-faq__l">
          <span className="dv-kick mono" data-reveal="">{n && <b>{n}{total ? ` / ${total}` : ''}</b>}Questions</span>
          <h2 className="dv-h2" data-split="">{title}</h2>
          <p className="dv-lead" data-reveal="">{'Still unsure? Email '}<a className="ulink c-paper" href="mailto:team@buildaze.com">team@buildaze.com</a>{' — a real developer replies within 2 working hours.'}</p>
        </div>
        <div className="acc acc--faq" data-single="">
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

const OTHER = [
  ['Design', '/services/design', 'Websites, UI/UX, apps, branding'],
  ['Development', '/services/development', 'Web, SaaS, apps, custom software'],
  ['Shopify growth', '/shopify-growth-agency', 'Stores, CRO, SEO, speed'],
  ['AI & automation', '/services/ai-development', 'Agents, chatbots, automation'],
  ['Digital marketing', '/services/digital-marketing', 'SEO, ads, analytics'],
];

/** Compact links to the other service categories. */
export function DvOther({ exclude } = {}) {
  return (
    <section className="section--tight wrap">
      <div className="dv-other">
        <span className="dv-kick mono">Also from Buildaze</span>
        <div className="dv-other__row">
          {OTHER.filter(([, h]) => h !== exclude).map(([t, h, s]) => <a key={t} href={h}><b>{t}</b><span>{s}</span><i aria-hidden="true">↗</i></a>)}
        </div>
      </div>
    </section>
  );
}

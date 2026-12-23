// Shared pieces for the Design category (hub + six design service pages).
// Each page builds its own signature sections; these only carry what must stay
// consistent across the category: the service switcher, the officewerk.studio
// collaboration note, the quick brief form and the sibling links.
import BtnIcon from '@/components/BtnIcon';
import '@/styles/design-svc.css';

export const COLLAB = { name: 'WERK.studio', href: 'https://officewerk.studio/' };

export const DESIGN_SERVICES = [
  { slug: 'website-design', name: 'Website design', it: 'that converts', line: 'Marketing sites, landing pages and redesigns built around one clear next step.', art: 'after', tag: 'Sites · Landing pages' },
  { slug: 'ui-ux-design', name: 'UI/UX design', it: 'that flows', line: 'Research, journeys, wireframes and prototypes that remove friction before you build.', art: 'before', tag: 'Research · Flows · Prototypes' },
  { slug: 'app-design', name: 'App design', it: 'that sticks', line: 'iOS, Android and cross-platform screens designed around the journeys that matter.', art: 'afterMobile', tag: 'iOS · Android' },
  { slug: 'branding', name: 'Branding', it: 'that fits', line: 'Positioning, logo, colour, type and voice — with rules that keep it consistent.', art: 'specimen', tag: 'Strategy · Identity' },
  { slug: 'graphic-design', name: 'Graphic design', it: 'on brand', line: 'Social, ads, decks and print, sized and ready for every channel.', art: 'grid', tag: 'Social · Ads · Print' },
  { slug: 'illustration', name: 'Illustration', it: 'all yours', line: 'Original artwork, icon sets and characters that nobody else can use.', art: 'dither', tag: 'Artwork · Icons' },
];

export const href = (slug) => `/services/design/${slug}`;

/** Category switcher shown under each design hero: one click to any sibling. */
export function DesignSwitch({ current }) {
  return (
    <nav className="ds-switch wrap mono" aria-label="Design services" data-reveal="">
      <a href="/services/design" className={!current ? 'is-on' : undefined}>All design</a>
      {DESIGN_SERVICES.map((s) => (
        <a key={s.slug} href={href(s.slug)} aria-current={s.slug === current ? 'page' : undefined} className={s.slug === current ? 'is-on' : undefined}>{s.name}</a>
      ))}
    </nav>
  );
}

/** Compact collaboration credit for the service pages. */
export function CollabNote() {
  return (
    <aside className="ds-collab-note wrap" data-reveal="">
      <span className="ds-collab-note__dots" aria-hidden="true"><i></i><i></i></span>
      <p>
        {'Design at Buildaze is crafted in collaboration with '}
        <a className="ulink c-paper" href={COLLAB.href} target="_blank" rel="noopener">{COLLAB.name} ↗</a>
        {'. Buildaze leads your project end to end: scope, timeline, feedback, quality and handover to build.'}
      </p>
      <a className="mono ulink c-sun" href="/services/design#collab">How we work together</a>
    </aside>
  );
}

/**
 * Short enquiry form placed on the page itself (no extra click to /contact).
 * `groups` = [[label, name, type('checkbox'|'radio'), [[value, text, checked?], …]], …]
 * `extra` = optional extra text field: [name, label]
 */
export function QuickBrief({ id = 'brief', service, title, lead, groups = [], extra, cta = 'Send my brief' }) {
  return (
    <section className="section wrap ds-brief" id={id}>
      <div className="ds-brief__l">
        <span className="mono muted" data-reveal="">(Quick brief) — 2 minutes · Reply within 2 working hours</span>
        <h2 className="display fs-d3" data-split="">{title}</h2>
        <p className="lead" data-reveal="">{lead}</p>
        <ul className="ds-brief__next mono" data-reveal="">
          <li><b>01</b>We read your brief and look at what you have now</li>
          <li><b>02</b>A free 30-minute call to agree the goal</li>
          <li><b>03</b>A fixed quote with scope and timeline</li>
        </ul>
      </div>
      <div className="form form--bordered" data-reveal="scale">
        <form data-form="" action="#" method="post" className="form__body">
          <input type="hidden" name="service" value={service} />
          <span className="form__label mono">{service} enquiry</span>
          <div className="field"><input id={`${id}-name`} name="name" type="text" placeholder=" " required autoComplete="name" /><label htmlFor={`${id}-name`}>Your name</label><span className="field__n mono">01</span><span className="field__err">Please tell us your name</span></div>
          <div className="field"><input id={`${id}-email`} name="email" type="email" placeholder=" " required autoComplete="email" /><label htmlFor={`${id}-email`}>Work email</label><span className="field__n mono">02</span><span className="field__err">A valid email, please</span></div>
          {extra && <div className="field"><input id={`${id}-${extra[0]}`} name={extra[0]} type="text" placeholder=" " /><label htmlFor={`${id}-${extra[0]}`}>{extra[1]}</label><span className="field__n mono">03</span></div>}
          {groups.map(([label, name, type, opts]) => (
            <div key={name}>
              <span className="mono muted ds-brief__glabel">{label}</span>
              <div className="chips mono">
                {opts.map(([v, t, on]) => <label key={v} className="chip"><input type={type} name={name} value={v} defaultChecked={!!on} />{t}</label>)}
              </div>
            </div>
          ))}
          <div className="field"><textarea id={`${id}-msg`} name="message" placeholder=" " rows="2" required /><label htmlFor={`${id}-msg`}>What should change?</label><span className="field__n mono">{extra ? '04' : '03'}</span><span className="field__err">A few words, please</span></div>
          <div className="form__send"><span className="mono muted">No spam. We never share your details.</span><button className="btn btn--sun" type="submit">{cta}{' '}<BtnIcon /></button></div>
        </form>
        <div className="form__ok" role="status"><div className="form__ok-orb"></div><b>Brief received.</b><p className="muted">Someone from our team will contact you within about 2 hours during working hours. Urgent? Call <a className="ulink" href="tel:+14152946773">+1 (415) 294-6773</a>.</p></div>
      </div>
    </section>
  );
}

/** Other design services, with their artwork: keeps visitors inside the category. */
export function DesignSiblings({ current, title = <>{'More ways we '}<span className="it c-sun">design</span></> }) {
  const list = DESIGN_SERVICES.filter((s) => s.slug !== current);
  return (
    <section className="section wrap">
      <div className="shead shead--rule">
        <h2 data-split="">{title}</h2>
        <div className="shead__meta mono" data-reveal=""><span>(Design) — One team, every format</span><b><a className="ulink" href="/services/design">All design services →</a></b></div>
      </div>
      <div className="ds-sibs">
        {list.map((s, i) => (
          <a key={s.slug} className="ds-sib" href={href(s.slug)} data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
            <div className="art"><svg data-art={s.art}></svg></div>
            <span className="mono muted">{s.tag}</span>
            <b>{s.name}</b>
            <span className="ds-sib__ar" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

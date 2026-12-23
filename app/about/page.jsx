import BtnIcon from '@/components/BtnIcon';
import BodyClass from '@/components/BodyClass';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Menu from '@/components/Menu';
import SiteChrome from '@/components/SiteChrome';
import ToTop from '@/components/ToTop';
import VespraScripts from '@/components/VespraScripts';

// About page. Design is the original template; copy from the company facts the
// owner supplied (Dec 2026). No invented clients, reviews, awards, countries or stats.

const SITE = 'https://www.buildaze.com';
const TITLE = 'About BUILDAZE | Design, Development, Shopify & AI';
const DESC = 'Since 2019, BUILDAZE has grown from a solo design studio into a team for web and app development, Shopify, AI solutions and digital marketing.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: '/about' },
  openGraph: { type: 'website', url: '/about', siteName: 'Buildaze', title: TITLE, description: DESC, images: ['/brand/og-image.png'] },
};

const STORY = [
  ['2019', 'It started with ', 'design', 'BUILDAZE began as a solo design studio offering UI/UX design, graphic design, illustration and video editing. Clients kept asking: “Can you build it too?”', '0', 'Design'],
  ['2020–21', 'We learned to ', 'build', 'We added web development, app development, custom software and custom solutions, so one team could take a business from idea to launch.', '.3', 'Development'],
  ['2022–23', 'We added ', 'Shopify', 'Online stores needed a partner who understands design and code. We added Shopify services and became a Shopify Partner. Today we are a Gold partner.', '.5', 'Shopify'],
  ['2023–24', 'We brought in ', 'AI', 'AI chatbots, AI agents and automation, to help businesses save time and grow with artificial intelligence.', '.75', 'AI'],
  ['Today', 'A full digital ', 'partner', 'Digital marketing completes the picture. 500+ projects later, we design, build, automate and grow, across five core service pillars.', '1', 'Marketing'],
];

const PILLARS = [
  ['DES', 'var(--sun)', 'Design', 'UI/UX, websites, branding, graphics, illustration and video', '/services/design'],
  ['DEV', 'var(--lime)', 'Development', 'Web development, app development and custom software', '/services/development'],
  ['SHOP', 'var(--paper)', 'Shopify', 'Stores designed, built and improved to sell more', '/shopify-growth-agency'],
  ['AI', 'var(--paper)', 'AI solutions', 'Chatbots, AI agents and automation that save time', '/services/ai-development'],
  ['MKT', null, 'Digital marketing', 'SEO, AI search, ads and CRO that bring customers', '/services/digital-marketing'],
];

const VALUES = [
  ['Solve the real problem', 'We start with what is costing you time or money, not with what is trendy.'],
  ['Honest from day one', 'A clear scope, a clear quote and no promises we cannot keep.'],
  ['One team, no handoffs', 'The people who plan your project are the people who build it.'],
  ['Built to last', 'We hand over work that is documented and yours to own.'],
];

const TEAM = [['MI', 'Mohid Imran'], ['AN', 'Ahsan Naeem'], ['SK', 'Saalik Khan']];

const LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': `${SITE}/about#webpage`,
      url: `${SITE}/about`,
      name: TITLE,
      description: DESC,
      isPartOf: { '@id': `${SITE}/#website` },
      mainEntity: { '@id': `${SITE}/#organization` },
      inLanguage: 'en',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE}/about` },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <BodyClass name="page-about" />
      <SiteChrome />
      <Header current="Studio" />
      <Menu />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      <main id="main">
        {" "}
        <section className="phero">
          {" "}
          <svg className="about-hero__art float" data-art="eclipse" aria-hidden="true"></svg>
          {" "}
          <nav className="phero__crumb mono" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>About</span></nav>
          {" "}
          <h1 className="phero__title phero__title--md" data-split="">From one designer<br />{"to a full "}<span className="it">digital team.</span></h1>
          {" "}
          <div className="phero__foot">
            {" "}
            <span className="mono muted" data-reveal="">(About BUILDAZE) — Since 2019 · 500+ projects</span>
            {" "}
            <p className="lead" data-reveal="" style={{ "--d": ".15s" }}>BUILDAZE helps small, growing and established businesses design, build and grow online: websites, apps, Shopify stores, AI solutions and digital marketing, planned by one team. <a className="ulink c-paper" href="/contact">Book a free call →</a></p>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="section wrap manifesto">
          {" "}
          <div className="manifesto__label mono muted" data-reveal="">(01) — Our story<b>Grown one skill at a time.</b></div>
          {" "}
          <div>
            {" "}
            <p className="manifesto__text" data-fill="">{"We didn’t start as an "}<span className="dim">agency.</span>{" We started with one "}<span className="pill pill--1"></span>{" designer and one rule: only add what we can do "}<span className="pill pill--2"></span>{" "}<span className="it c-sun">well.</span></p>
            {" "}
            <div className="manifesto__foot">
              {" "}
              <p data-reveal="">Every service we offer today was added because our clients needed it. Design came first, then development, then Shopify, then AI, and now digital marketing completes the picture.</p>
              {" "}
              <p data-reveal="" style={{ "--d": ".1s" }}>500+ projects later, we are a full digital partner: we design, build, automate and grow businesses across five core service pillars.</p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="section wrap" id="story">
          {" "}
          <div className="method__top">
            {" "}
            <h2 data-split="">{"How a solo studio "}<b>became a full team.</b></h2>
            {" "}
            <p className="lead" data-reveal="">Every step was added because our clients needed it, and only once we could do it well. <a className="ulink c-paper" href="/contact">Be part of the next chapter →</a></p>
            {" "}
          </div>
          {" "}
          <div className="phases phases--5">
            {STORY.map(([yr, a, b, p, ph, tag], i) => (
              <div key={yr} className={`phase${i === STORY.length - 1 ? ' is-active' : ''}`} data-reveal="" style={i ? { "--d": `${i * 0.1}s` } : undefined}><svg data-art="phase" data-phase={ph} data-active={i === STORY.length - 1 ? 'true' : undefined}></svg><span className="mono c-sun">{yr}</span><h4>{a}<span className="it">{b}</span></h4><p>{p}</p><span className="chip mono">{tag}</span></div>
            ))}
          </div>
          {" "}
        </section>
        {" "}
        <section className="section wrap">
          {" "}
          <div className="stats">
            {" "}
            <div className="stat" data-reveal=""><div className="stat__v"><span data-count="500">500</span><sup>+</sup></div><span className="mono">Projects delivered since 2019</span></div>
            {" "}
            <div className="stat" data-reveal="" style={{ "--d": ".1s" }}><div className="stat__v"><span>2019</span><sup>✺</sup></div><span className="mono">In business since</span></div>
            {" "}
            <div className="stat" data-reveal="" style={{ "--d": ".2s" }}><div className="stat__v"><span data-count="5">5</span><sup>◐</sup></div><span className="mono">Core service pillars</span></div>
            {" "}
            <div className="stat" data-reveal="" style={{ "--d": ".3s" }}><div className="stat__v"><span>Gold</span><sup>✓</sup></div><span className="mono">Shopify Partner</span></div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="section wrap aw-split" id="what-we-do">
          {" "}
          <div>
            {" "}
            <h2 className="serif-head" style={{ marginBottom: "16px" }} data-split="">{"Five "}<b>pillars,</b>{" one team"}</h2>
            {" "}
            <p className="lead" style={{ marginBottom: "30px" }} data-reveal="">Pick one service or combine them. You get one plan, one quote and one point of contact. Not sure which you need? <a className="ulink c-paper" href="/contact">Tell us about your project →</a></p>
            {" "}
            {PILLARS.map(([code, bg, name, line, href]) => (
              <a key={code} className="aw" href={href} data-reveal="" style={{ color: 'inherit' }}><span className={`medal${bg ? '' : ' medal--o'}`} style={bg ? { background: bg } : undefined}>{code}</span><b>{name}</b><span className="mono">{line}</span><span className="aw__y" aria-hidden="true">↗</span></a>
            ))}
            {" "}
          </div>
          {" "}
          <div className="arch" data-reveal="scale" style={{ maxWidth: "520px", justifySelf: "end", width: "100%" }}><img className="ph" src="/assets/img/photo/ridgeline.jpg" alt="" loading="lazy" decoding="async" /><div className="arch__cap mono"><span>Design · Development · Shopify</span><span>AI · Marketing</span></div></div>
          {" "}
        </section>
        {" "}
        <section className="section" id="who-we-help">
          {" "}
          <div className="shead wrap">
            {" "}
            <h2 data-split="">{"Built for businesses at "}<span className="it c-sun">every</span>{" stage"}</h2>
            {" "}
            <div className="shead__meta mono" data-reveal=""><span>(Who we help) — Small to enterprise</span><b>Easier to run, more profitable</b></div>
            {" "}
          </div>
          {" "}
          <div className="wrap"><div className="caps">
            <div className="cap" data-reveal=""><span className="cap__n">i.</span><div><h4>Small businesses</h4><p className="why__p">You need a professional website, store or system without agency complexity. We keep it simple, clear and quoted to scope.</p></div></div>
            <div className="cap" data-reveal="" style={{ "--d": ".1s" }}><span className="cap__n">ii.</span><div><h4>Growing businesses</h4><p className="why__p">You are ready for the next level. We help you scale with better systems, automation and marketing, so growth does not break what already works.</p></div></div>
            <div className="cap" data-reveal="" style={{ "--d": ".2s" }}><span className="cap__n">iii.</span><div><h4>Established &amp; enterprise</h4><p className="why__p">You have built something successful. We help you keep it running smoothly, improve your services and add new features without disrupting your team.</p></div></div>
          </div></div>
          {" "}
        </section>
        {" "}
        <section className="section wrap" id="mission">
          {" "}
          <div className="quote">
            {" "}
            <span className="quote__mark" aria-hidden="true">“</span>
            {" "}
            <div className="quote__slides">
              <figure className="quote__slide is-active"><blockquote>{"We exist to make our clients’ businesses "}<span className="it">easier, smoother</span>{" and more "}<span className="hi">profitable,</span>{" by solving the real problems that slow them down."}</blockquote><figcaption className="quote__who"><span className="avatars"><i style={{ background: "radial-gradient(circle,var(--ink) 40%,var(--primary) 41%)" }}></i></span><span><b>Our mission</b><span className="mono">BUILDAZE</span></span></figcaption></figure>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="section wrap split-2" id="values">
          {" "}
          <div>
            {" "}
            <h2 className="display fs-d3" data-split="">{"What we "}<span className="it c-sun">value</span></h2>
            {" "}
            <p className="lead" style={{ marginTop: "30px", maxWidth: "420px" }} data-reveal="">Four rules behind every project, from a one-page fix to a full platform.</p>
            {" "}
          </div>
          {" "}
          <div className="acc acc--faq" data-single="">
            {VALUES.map(([t, p], i) => (
              <div key={t} className={`acc__item${i === 0 ? ' is-open' : ''}`} data-reveal=""><button className="acc__head" type="button"><span className="mono">{String(i + 1).padStart(2, '0')}</span><span className="acc__t">{t}</span><span className="acc__pm"></span></button><div className="acc__body"><div><div className="acc__inner"><p>{p}</p></div></div></div></div>
            ))}
          </div>
          {" "}
        </section>
        {" "}
        <section className="section wrap" id="team">
          {" "}
          <div className="svc-head">
            {" "}
            <h2 data-split="">{"The people "}<span className="it">behind</span><br />BUILDAZE.</h2>
            {" "}
            <p className="lead" data-reveal="">A small core team, so you always talk to the people doing the work.</p>
            {" "}
          </div>
          {" "}
          <div className="people people--4">
            {TEAM.map(([ini, name], i) => (
              <div key={name} className="person person--more" data-reveal="" style={i ? { "--d": `${i * 0.06}s` } : undefined}><div className="person__pic" aria-hidden="true"><div><div style={{ fontSize: "70px", fontWeight: "900", letterSpacing: "-.06em", lineHeight: ".9" }}>{ini}</div></div></div><h4>{name}</h4><span className="mono">BUILDAZE core team</span></div>
            ))}
            {" "}
            <a className="person person--more" href="/contact" data-reveal="" style={{ "--d": ".18s" }}><div className="person__pic"><div><div style={{ fontSize: "56px", fontWeight: "900", letterSpacing: "-.06em", lineHeight: ".9" }}>You?</div><div className="it c-sun" style={{ fontSize: "24px" }}>Your project next</div><div className="mono" style={{ marginTop: "14px" }}>Book a free call ↗</div></div></div><h4>Work with us</h4><span className="mono">Reply within 2 working hours</span></a>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="section wrap" id="design-partner">
          {" "}
          <div className="flex-between" style={{ marginBottom: "30px", alignItems: "baseline", flexWrap: "wrap" }}>
            {" "}
            <h2 className="serif-head" data-split="">{"Design with our "}<b>sister studio</b></h2>
            {" "}
            <span className="mono muted" data-reveal="">(Design partner) — WERK.studio</span>
            {" "}
          </div>
          {" "}
          <p className="lead" style={{ maxWidth: "760px", marginBottom: "30px" }} data-reveal="">Great design deserves full focus. When your project needs design, we work hand in hand with our sister company, WERK.studio. You get specialist designers, and we make sure the design and the build fit together. One plan, one point of contact, no gaps between teams.</p>
          {" "}
          <div className="logos logos--one" data-reveal="">
            {" "}
            <a href="https://officewerk.studio/" target="_blank" rel="noopener" aria-label="Visit WERK.studio (opens in a new tab)"><span className="logos__word">WERK.studio</span></a>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="cta-band" data-reveal="scale">
          {" "}
          <div className="cta-band__orb" aria-hidden="true"></div>
          {" "}
          <h2 data-split="">{"Let’s build "}<span className="it">what’s</span><br />next.</h2>
          {" "}
          <div><p>Tell us what you want to build, fix or grow. We reply within 2 working hours, book a free call and send a clear plan with a quote within three working days.</p><div className="cta-band__actions"><a className="btn btn--ink" href="/contact" data-magnetic="">{"Book a free call "}<BtnIcon /></a><a className="cta-band__alt mono" href="https://wa.me/14152946773" target="_blank" rel="noopener">or WhatsApp +1 (415) 294-6773</a></div></div>
          {" "}
        </section>
        {" "}
      </main>
      <Footer />
      <ToTop />
      <VespraScripts />
    </>
  );
}

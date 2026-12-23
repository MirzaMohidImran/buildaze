import BtnIcon from '@/components/BtnIcon';
import BodyClass from '@/components/BodyClass';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Menu from '@/components/Menu';
import SiteChrome from '@/components/SiteChrome';
import Products from '@/components/Products';
import ShopifyWork from '@/components/ShopifyWork';
import ToTop from '@/components/ToTop';
import VespraScripts from '@/components/VespraScripts';
import '@/styles/seo-blocks.css';

// Homepage. Design is the original template; content rewritten for SEO, AEO, GEO and CRO.
// Rules: no prices, no invented clients, numbers or testimonials. Only real proof
// (same figures as llms.txt and the service pages). Pricing: quoted to scope,
// fixed scope preferred, hourly available.

const SITE = 'https://www.buildaze.com';
const TITLE = 'Buildaze | Web Design, Development, Shopify & AI Agency';
const DESC = 'Buildaze is a web design and development agency for Shopify stores, AI chatbots and agents, apps and digital marketing. One team, fixed-scope quotes.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', siteName: 'Buildaze', title: TITLE, description: DESC, images: ['/brand/og-image.png'] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['/brand/og-image.png'] },
};

const SERVICES = [
  ['Design services', '/services/design', 'UI/UX, website and app design, branding, graphic design, illustration and video editing'],
  ['Software and web development', '/services/development', 'Websites, SaaS, MVPs, web apps, mobile apps and custom software'],
  ['Shopify agency', '/shopify-growth-agency', 'Shopify store design, development, Shopify Plus, SEO and CRO'],
  ['AI solutions', '/services/ai-development', 'AI agents, chatbots, voice agents, automation and AI integration'],
  ['Digital marketing', '/services/digital-marketing', 'SEO, AI search, Google, Meta, LinkedIn and TikTok ads, social media, email and CRO'],
  ['Aiva AI voice agent', '/ai-voice-agent', 'AI voice agent that answers calls and books appointments'],
];

const FAQ = [
  ['What does Buildaze do?', 'Buildaze is a digital agency that designs and builds websites, Shopify stores, web and mobile apps, and AI chatbots, agents and automation, then grows them with SEO and digital marketing. One team handles strategy, design, development and launch.'],
  ['How long does a typical project take?', 'Most websites take 4 to 8 weeks. Shopify stores usually take 4 to 10 weeks, and apps and AI tools 6 to 12 weeks, depending on scope. Your timeline is in the written scope before we start.'],
  ['How do you price your work?', 'Every project is quoted to its scope after a free call. We prefer a fixed-scope quote, so you know the full cost before we start; hourly work is available for smaller jobs and ongoing support. There is no public price list because no two projects are the same.'],
  ['Are you a Shopify agency?', 'Yes. We design, build, migrate and grow Shopify and Shopify Plus stores, with Shopify SEO, CRO and speed work. Every Shopify enquiry can start with 3 free fixes from a Shopify developer.'],
  ['Do you build AI chatbots and AI agents?', 'Yes. We build AI chatbots trained on your own content, AI agents that complete tasks in your tools, workflow automation and voice agents that answer calls and book appointments.'],
  ['Do you offer support after launch?', 'Yes. Every project includes 30 days of support after launch, and monthly or hourly support is available after that.'],
  ['Do you work with clients in other countries?', 'Yes. We are remote-first and work with businesses in the US, UK, Europe, Australia, the UAE, Singapore and Malaysia, with calls arranged in your time zone.'],
  ['How do we get started?', 'Book a free call or send a short brief. We reply within 2 working hours and send a clear plan with a quote within three working days.'],
];

const LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE}/#webpage`,
      url: `${SITE}/`,
      name: TITLE,
      description: DESC,
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#organization` },
      inLanguage: 'en',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.seo-answer__q h2', '.seo-answer__a'] },
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE}/#services`,
      name: 'Buildaze services',
      itemListElement: SERVICES.map(([name, path, description], i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', name, description, url: `${SITE}${path}`, provider: { '@id': `${SITE}/#organization` } } })),
    },
    { '@type': 'FAQPage', '@id': `${SITE}/#faq`, mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
};

const PLATFORMS = [
  ['Shopify', '/shopify-growth-agency', { fontWeight: '900', fontSize: '34px', letterSpacing: '-.05em' }],
  ['Shopify Plus', '/shopify-growth-agency/shopify-plus', { fontFamily: 'var(--f-serif)', fontStyle: 'italic', fontSize: '38px' }],
  ['NEXT.JS', '/services/development/web-development', { fontFamily: 'var(--f-head)', fontSize: '34px', letterSpacing: '.08em' }],
  ['react native', '/services/development/app-development', { fontFamily: 'var(--f-mono)', fontSize: '24px', fontWeight: '700', letterSpacing: '.06em' }],
  ['◐ OpenAI', '/services/ai-development', { fontWeight: '800', fontSize: '30px', letterSpacing: '-.04em' }],
  ['WordPress', '/services/development/web-development', { fontWeight: '300', fontSize: '34px', letterSpacing: '-.03em' }],
  ['Webflow', '/services/design/website-design', { fontFamily: 'var(--f-serif)', fontStyle: 'italic', fontSize: '38px' }],
  ['KLAVIYO', '/services/digital-marketing/email-sms-marketing', { fontFamily: 'var(--f-head)', fontSize: '34px', letterSpacing: '.08em' }],
  ['Google Ads', '/services/digital-marketing/google-ads', { fontWeight: '800', fontSize: '30px', letterSpacing: '-.04em' }],
];

export default function HomePage() {
  return (
    <>
      <BodyClass name="page-home-9" />
      <SiteChrome />
      <Header />
      <Menu />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      <main id="main">
        <section className="gp" data-gl-particles="" data-word="BUILDAZE" aria-label="Introduction">
          <div className="gp__sticky">
            <canvas className="gp__gl" aria-hidden="true"></canvas>
            <div className="gp__fallback" aria-hidden="true"><img src="/assets/img/photo/orrery.jpg" alt="" /></div>
            <div className="gp__chapters">
              <div className="gp__ch is-active" data-chapter="">
                <span className="mono"><b>01</b>{" — Web design, development & AI agency"}</span>
                <h1>{"Websites, Shopify & AI that "}<span className="it c-sun">grow.</span></h1>
                <p>Buildaze designs and builds websites, Shopify stores, apps and AI chatbots, then grows them with SEO and marketing. One team, a written scope and a fixed quote after a free call.</p>
                <div className="gp__cta"><a className="btn btn--sun" href="/contact" data-magnetic="">{"Book a free call "}<BtnIcon /></a><a className="btn" href="#work" data-magnetic="">{"See our work "}<BtnIcon name="down" /></a></div>
              </div>
              <div className="gp__ch" data-chapter="">
                <span className="mono"><b>02</b>{" — Design & build"}</span>
                <h2>{"Websites that "}<span className="it">sell.</span></h2>
                <p>Web design and development on WordPress, Webflow, Next.js and Shopify. Fast, SEO-ready and easy for your team to edit.</p>
              </div>
              <div className="gp__ch" data-chapter="">
                <span className="mono"><b>03</b>{" — Automate"}</span>
                <h2>{"AI that "}<span className="it">answers.</span></h2>
                <p>AI chatbots trained on your content, AI agents that finish tasks, and voice agents that qualify leads and book appointments around the clock.</p>
              </div>
              <div className="gp__ch" data-chapter="">
                <span className="mono"><b>04</b>{" — Grow"}</span>
                <h2>{"Then we help you "}<span className="it c-sun">grow.</span></h2>
                <p>SEO, AI search, ads and CRO that turn traffic into leads and sales, reported in plain words every month.</p>
                <div className="gp__cta"><a className="btn btn--sun" href="/contact" data-magnetic="">{"Book a free call "}<BtnIcon /></a><a className="btn" href="#services" data-magnetic="">{"See services "}<BtnIcon name="down" /></a></div>
              </div>
            </div>
            <div className="gp__dots" aria-hidden="true"><i className="is-active"></i><i></i><i></i><i></i></div>
            <div className="gp__meta mono" aria-hidden="true"><span>(Buildaze — digital agency)</span><span>Design · Development · Shopify · AI · Marketing</span><span className="scroll-cue"><i></i>Scroll to explore</span></div>
          </div>
        </section>
        <section className="logo-band" aria-label="Platforms we build on">
          <div className="logo-slider" data-marquee=""><div className="marquee__track" style={{ "--speed": "45s" }}>
              {[...PLATFORMS, ...PLATFORMS].map(([t, h, st], i) => (
                <a key={i} className="logo-slider__item" href={h} aria-hidden={i >= PLATFORMS.length ? 'true' : undefined} tabIndex={i >= PLATFORMS.length ? -1 : undefined}><span style={st}>{t}</span></a>
              ))}
            </div></div>
          <div className="flex-between wrap" style={{ marginTop: "22px", alignItems: "baseline", flexWrap: "wrap" }}>
            <span className="mono">{"Platforms we design, build and grow on · "}<a className="ulink" href="/work#shopify"><b className="c-sun">300+</b>{" Shopify projects"}</a></span>
            <span className="mono muted">(Clients) — Ecommerce · SaaS · Services</span>
          </div>
        </section>
        <section className="seo-answer wrap" aria-label="Quick answer">
          <div className="seo-answer__in" data-reveal="">
            <div className="seo-answer__q"><span className="mono">Quick answer</span><h2>What is Buildaze?</h2></div>
            <p className="seo-answer__a">Buildaze is a remote-first web design, development, Shopify and AI agency. One team plans, designs, builds and launches websites, Shopify stores, web and mobile apps, AI chatbots and agents, then grows them with SEO and digital marketing. Every project starts with a free call and a written, fixed-scope quote.</p>
            <ul className="seo-answer__f"><li><b>5</b><span className="mono">Service lines, one team</span></li><li><b>500+</b><span className="mono">Projects delivered since 2019</span></li><li><b>2 hours</b><span className="mono">Reply time, working hours</span></li></ul>
          </div>
        </section>
        <section className="section wrap manifesto">
          <div className="manifesto__label mono muted" data-reveal="">(01) — What we believe<b>No handoffs. No surprises.</b></div>
          <div>
            <p className="manifesto__text" data-fill="">{"Most agencies "}<span className="dim">hand you off.</span>{" We keep strategy, design "}<span className="pill pill--1"></span>{" and "}<span className="it">build</span>{" in one team "}<span className="pill pill--2"></span>{" so nothing gets "}<span className="it c-sun">lost.</span></p>
            <div className="manifesto__foot">
              <p data-reveal="">Buildaze is a remote-first digital agency working with businesses in the US, UK, Europe, Australia and the Middle East. The people who plan your project are the people who design it, build it and launch it.</p>
              <p data-reveal="" style={{ "--d": ".1s" }}>Every project starts with a free call and a written scope, quoted as a fixed price wherever possible, so you know the cost before we start. <a className="ulink c-paper" href="/contact">Book your call →</a></p>
            </div>
          </div>
        </section>
        <section className="section wrap" id="services">
          <div className="svc-head">
            <h2 data-split="">{"Our "}<span className="it">services</span></h2>
            <p className="lead" data-reveal="">Web design, development, Shopify, AI and digital marketing from one team. Pick one service or combine them: one plan, one quote and one point of contact.</p>
          </div>
          <div className="acc" data-single="">
            <div className="acc__item is-open" data-reveal="">
              <button className="acc__head" type="button"><span className="mono">01</span><span className="acc__t">{"Design "}<span className="it">services</span></span><span className="mono">UI/UX · Web · Brand · Graphics</span><span className="acc__pm"></span></button>
              <div className="acc__body"><div><div className="acc__inner"><p>UI/UX, website and app design, branding, graphic design, illustration and video editing. Design is where BUILDAZE started in 2019, and today we deliver it with our sister studio WERK.studio.<a className="svc-more" href="/services/design">{"Explore design services →"}</a></p><ul><li><a href="/services/design/website-design">{"Website design "}<span>01</span></a></li><li><a href="/services/design/ui-ux-design">{"UI/UX design "}<span>02</span></a></li><li><a href="/services/design/app-design">{"App design "}<span>03</span></a></li><li><a href="/services/design/branding">{"Branding & identity "}<span>04</span></a></li><li><a href="/services/design/graphic-design">{"Graphic design "}<span>05</span></a></li><li><a href="/services/design/illustration">{"Illustration "}<span>06</span></a></li></ul><div className="acc__vis"><svg data-art="specimen"></svg></div></div></div></div>
            </div>
            <div className="acc__item" data-reveal="">
              <button className="acc__head" type="button"><span className="mono">02</span><span className="acc__t">{"Web & app "}<span className="it">development</span></span><span className="mono">Websites · Apps · Software</span><span className="acc__pm"></span></button>
              <div className="acc__body"><div><div className="acc__inner"><p>Web development, web and mobile apps, SaaS, MVPs and custom software, built so one team can take your business from idea to launch and keep improving it after.<a className="svc-more" href="/services/development">{"Explore development services →"}</a></p><ul><li><a href="/services/development/web-development">{"Web development "}<span>01</span></a></li><li><a href="/services/development/web-applications">{"Web applications "}<span>02</span></a></li><li><a href="/services/development/app-development">{"Mobile app development "}<span>03</span></a></li><li><a href="/services/development/saas-development">{"SaaS development "}<span>04</span></a></li><li><a href="/services/development/mvp-development">{"MVP development "}<span>05</span></a></li><li><a href="/services/development/ecommerce-development">{"Ecommerce development "}<span>06</span></a></li><li><a href="/services/development/custom-software">{"Custom software "}<span>07</span></a></li></ul><div className="acc__vis"><svg data-art="timeline"></svg></div></div></div></div>
            </div>
            <div className="acc__item" data-reveal="">
              <button className="acc__head" type="button"><span className="mono">03</span><span className="acc__t">{"Shopify "}<span className="it">agency</span></span><span className="mono">Partner (Gold) · Stores · Plus · Growth</span><span className="acc__pm"></span></button>
              <div className="acc__body"><div><div className="acc__inner"><p>Shopify store design and development, Shopify Plus, redesigns, migrations, SEO, CRO and speed work from a Shopify Partner (Gold) with 300+ Shopify projects. Every Shopify enquiry can start with 3 free fixes.<a className="svc-more" href="/shopify-growth-agency">{"Explore our Shopify agency →"}</a></p><ul><li><a href="/shopify-growth-agency/store-design-development">{"Store design & development "}<span>01</span></a></li><li><a href="/shopify-growth-agency/shopify-plus">{"Shopify Plus "}<span>02</span></a></li><li><a href="/shopify-growth-agency/redesign">{"Store redesign "}<span>03</span></a></li><li><a href="/shopify-growth-agency/migrations">{"Migrations to Shopify "}<span>04</span></a></li><li><a href="/shopify-growth-agency/seo">{"Shopify SEO "}<span>05</span></a></li><li><a href="/shopify-growth-agency/conversion-rate-optimization">{"Shopify CRO "}<span>06</span></a></li><li><a href="/shopify-growth-agency/performance">{"Speed & performance "}<span>07</span></a></li><li><a href="/shopify-growth-agency/maintenance-support">{"Maintenance & support "}<span>08</span></a></li></ul><div className="acc__vis"><img className="ph" src="/assets/img/shopify/n06-desktop.jpg" alt="Organic skincare Shopify store built by Buildaze" loading="lazy" decoding="async" /></div></div></div></div>
            </div>
            <div className="acc__item" data-reveal="">
              <button className="acc__head" type="button"><span className="mono">04</span><span className="acc__t">{"AI "}<span className="it">solutions</span></span><span className="mono">Agents · Chatbots · Automation</span><span className="acc__pm"></span></button>
              <div className="acc__body"><div><div className="acc__inner"><p>AI chatbots, AI agents, voice agents and automation that answer customers, qualify leads and take repetitive work off your team, so your business saves time and grows with AI.<a className="svc-more" href="/services/ai-development">{"Explore AI solutions →"}</a></p><ul><li><a href="/services/ai-development/ai-agents">{"AI agents "}<span>01</span></a></li><li><a href="/services/ai-development/ai-chatbots">{"AI chatbots "}<span>02</span></a></li><li><a href="/ai-voice-agent">{"AI voice agent (Aiva) "}<span>03</span></a></li><li><a href="/services/ai-development/ai-workflow-automation">{"AI workflow automation "}<span>04</span></a></li><li><a href="/services/ai-development/ai-integration">{"AI integration "}<span>05</span></a></li><li><a href="/services/ai-development/ai-for-ecommerce">{"AI for ecommerce "}<span>06</span></a></li><li><a href="/services/ai-development/ai-document-processing">{"AI document processing "}<span>07</span></a></li><li><a href="/services/ai-development/ai-consulting">{"AI consulting "}<span>08</span></a></li></ul><div className="acc__vis"><svg data-art="mesh"></svg></div></div></div></div>
            </div>
            <div className="acc__item" data-reveal="">
              <button className="acc__head" type="button"><span className="mono">05</span><span className="acc__t">{"Digital "}<span className="it">marketing</span></span><span className="mono">SEO · AI search · Ads · Social</span><span className="acc__pm"></span></button>
              <div className="acc__body"><div><div className="acc__inner"><p>SEO, AI search optimization, Google, Meta, LinkedIn and TikTok ads, social media, email and CRO that bring the right people to your business and turn them into customers.<a className="svc-more" href="/services/digital-marketing">{"Explore digital marketing →"}</a></p><ul><li><a href="/services/digital-marketing/seo">{"SEO services "}<span>01</span></a></li><li><a href="/services/digital-marketing/local-seo">{"Local SEO "}<span>02</span></a></li><li><a href="/services/digital-marketing/ai-search-optimization">{"AI search (GEO & AEO) "}<span>03</span></a></li><li><a href="/services/digital-marketing/google-ads">{"Google Ads & PPC "}<span>04</span></a></li><li><a href="/services/digital-marketing/meta-ads">{"Meta ads "}<span>05</span></a></li><li><a href="/services/digital-marketing/social-media-marketing">{"Social media marketing "}<span>06</span></a></li><li><a href="/services/digital-marketing/email-sms-marketing">{"Email & SMS marketing "}<span>07</span></a></li><li><a href="/services/digital-marketing/conversion-rate-optimization">{"Conversion rate optimization "}<span>08</span></a></li></ul><div className="acc__vis"><svg data-art="wave"></svg></div></div></div></div>
            </div>
          </div>
          <div className="svc-cta" data-reveal=""><span className="mono muted">Not sure which service you need?</span><a className="ulink c-paper mono" href="/services">See all services ↗</a><a className="btn btn--sun" href="/contact" data-magnetic="">{"Get a free quote "}<BtnIcon /></a></div>
        </section>
        <section className="section" id="work">
          <div className="shead shead--rule wrap">
            <h2 data-split="">{"Products "}<span className="it c-sun">we’ve built</span></h2>
            <div className="shead__meta mono" data-reveal=""><span>(Work) — Our own AI, SaaS and Shopify products</span><a className="c-paper ulink" href="/work">View all work ↗</a></div>
          </div>
          <Products />
          <div className="shead shead--rule wrap" style={{ marginTop: "110px" }}>
            <h2 data-split="">{"Shopify stores "}<span className="it c-sun">we’ve shipped</span></h2>
            <div className="shead__meta mono" data-reveal=""><span>(Shopify) — 300+ projects since 2022</span><a className="c-paper ulink" href="/work#shopify">See more stores ↗</a></div>
          </div>
          <div className="wrap"><ShopifyWork limit={2} id="home-shopify" /></div>
          <div className="wrap" style={{ marginTop: "70px" }}>
            <span className="mono muted" style={{ display: "block", marginBottom: "24px" }} data-reveal="">(Results) — Measured against a stated baseline</span>
            <div className="stats">
              <div className="stat" data-reveal=""><div className="stat__v"><span>28→91</span></div><span className="mono">Mobile Lighthouse score · Shopify rebuild</span></div>
              <div className="stat" data-reveal="" style={{ "--d": ".1s" }}><div className="stat__v"><span>+12</span><sup>%</sup></div><span className="mono">Add-to-cart · AI catalogue intelligence</span></div>
              <div className="stat" data-reveal="" style={{ "--d": ".2s" }}><div className="stat__v"><span>−42</span><sup>%</sup></div><span className="mono">Manual review time · underwriting copilot</span></div>
              <div className="stat" data-reveal="" style={{ "--d": ".3s" }}><div className="stat__v"><span>−38</span><sup>%</sup></div><span className="mono">First-response time · support copilot</span></div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="shead wrap">
            <h2 data-split="">{"Why "}<span className="it c-sun">choose</span>{" Buildaze"}</h2>
            <div className="shead__meta mono" data-reveal=""><span>(Why Buildaze) — Small enough to care</span><b>Skilled enough to deliver</b></div>
          </div>
          <div className="wrap"><div className="caps">
              <div className="cap" data-reveal=""><span className="cap__n">i.</span><div><h4>One team, zero handoffs</h4><p className="why__p">Strategy, design, development, AI and marketing sit in one team, so nothing gets lost between agencies and you always talk to the people doing the work.</p><ul><li>One point of contact</li><li>Weekly progress updates</li><li>Direct access to the team</li></ul></div></div>
              <div className="cap" data-reveal="" style={{ "--d": ".1s" }}><span className="cap__n">ii.</span><div><h4>Written scope, no surprises</h4><p className="why__p">After a free call you get a written scope, quoted as a fixed price wherever possible, so you know the cost and timeline before we start. Hourly work is available for smaller jobs.</p><ul><li>Free discovery call</li><li>Plan within 3 working days</li><li>Fixed scope preferred</li></ul></div></div>
              <div className="cap" data-reveal="" style={{ "--d": ".2s" }}><span className="cap__n">iii.</span><div><h4>You own everything</h4><p className="why__p">Code, designs, ad accounts and data stay in your name. Every build includes 30 days of support after launch, and we are here after that if you need us.</p><ul><li>Code and accounts in your name</li><li>30 days of support</li><li>Monthly or hourly care</li></ul></div></div>
            </div></div>
        </section>
        <section className="section wrap" style={{ paddingTop: "0" }}>
          <div className="stats">
            <div className="stat" data-reveal=""><div className="stat__v"><span data-count="500">500</span><sup>+</sup></div><span className="mono">Projects delivered since 2019</span></div>
            <div className="stat" data-reveal="" style={{ "--d": ".1s" }}><div className="stat__v"><span data-count="5">5</span><sup>in 1</sup></div><span className="mono">Service lines, one team</span></div>
            <div className="stat" data-reveal="" style={{ "--d": ".2s" }}><div className="stat__v"><span data-count="3">3</span><sup>free</sup></div><span className="mono">Fixes to start any Shopify enquiry</span></div>
            <div className="stat" data-reveal="" style={{ "--d": ".3s" }}><div className="stat__v"><span data-count="30">30</span><sup>days</sup></div><span className="mono">Support after every launch</span></div>
          </div>
        </section>
        <section className="section wrap" id="process">
          <div className="method__top">
            <h2 data-split="">{"Four steps. "}<b>No surprises.</b></h2>
            <p className="lead" data-reveal="">A clear plan, a written timeline and progress you can click through every week. Most websites go live in 4–8 weeks; apps and AI tools in 6–12.</p>
          </div>
          <div className="phases">
            <div className="phase" data-reveal=""><svg data-art="phase" data-phase="0"></svg><span className="mono c-sun">01 — Discover</span><h4>{"Learn your "}<span className="it">goals</span></h4><p>A free call about your goals, customers and budget. You get a written plan and quote within three working days.</p><span className="chip mono">1 week</span></div>
            <div className="phase" data-reveal="" style={{ "--d": ".1s" }}><svg data-art="phase" data-phase=".3"></svg><span className="mono c-sun">02 — Design</span><h4>{"Shape the "}<span className="it">experience</span></h4><p>Layouts and clickable prototypes, reviewed with you before anything is built.</p><span className="chip mono">2 weeks</span></div>
            <div className="phase" data-reveal="" style={{ "--d": ".2s" }}><svg data-art="phase" data-phase=".5"></svg><span className="mono c-sun">03 — Build</span><h4>{"Build it "}<span className="it">right</span></h4><p>We build, test and optimise for speed and SEO, with a working release every week.</p><span className="chip mono">3–4 weeks</span></div>
            <div className="phase is-active" data-reveal="" style={{ "--d": ".3s" }}><svg data-art="phase" data-phase="1" data-active="true"></svg><span className="mono c-sun">04 — Launch</span><h4><span className="it">Go live</span>{" and grow"}</h4><p>We launch, set up tracking and hand over, with documentation and 30 days of support.</p><span className="chip mono">1 week</span></div>
          </div>
        </section>
        <section className="section wrap" id="pricing">
          <div style={{ textAlign: "center", marginBottom: "60px" }}><span className="mono muted" style={{ display: "block", marginBottom: "24px" }}>(Ways to work) — Quoted to scope, no surprises</span><h2 className="display fs-d3" data-split="">{"Start "}<span className="it">small.</span><br />Scale when ready.</h2></div>
          <div className="plans">
            <div className="plan plan--feat" data-reveal="">
              <span className="plan__flag mono">Most clients start here</span>
              <div className="plan__head"><svg className="plan__icon" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0E0F0C"></circle><circle cx="40" cy="28" r="24" fill="#c8f542"></circle></svg><span className="mono">Fixed scope</span></div>
              <h3>{"Project "}<span className="it">based</span></h3>
              <p>A defined website, Shopify store, app or AI build with a written scope and a fixed price.</p>
              <ul><li>Written scope and milestones</li><li>Weekly working releases</li><li>30 days of support</li></ul>
              <div className="plan__price"><b>Fixed<small>quote</small></b><a className="circle-btn" href="/contact" aria-label="Get a fixed quote">→</a></div>
            </div>
            <div className="plan" data-reveal="" style={{ "--d": ".1s" }}>
              <div className="plan__head"><svg className="plan__icon" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="none" stroke="#F5F6F0" strokeDasharray="3 4"></circle><circle cx="32" cy="32" r="10" fill="#F5F6F0"></circle></svg><span className="mono muted">Ongoing</span></div>
              <h3>{"Monthly "}<span className="it">growth</span></h3>
              <p>A fixed monthly scope for SEO, marketing, CRO, new features and support.</p>
              <ul><li>Agreed monthly scope</li><li>Priority support</li><li>Monthly report and call</li></ul>
              <div className="plan__price"><b>Monthly<small>scope</small></b><a className="circle-btn" href="/contact" aria-label="Talk about monthly growth">→</a></div>
            </div>
            <div className="plan" data-reveal="" style={{ "--d": ".2s" }}>
              <div className="plan__head"><svg className="plan__icon" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="none" stroke="#FF4F1F"></circle><circle cx="32" cy="32" r="18" fill="none" stroke="#FF4F1F"></circle><circle cx="32" cy="32" r="6" fill="#FF4F1F"></circle></svg><span className="mono muted">Flexible</span></div>
              <h3>{"Hourly "}<span className="it">help</span></h3>
              <p>Smaller fixes, changes and expert hours when you need them.</p>
              <ul><li>No minimum project</li><li>Senior team only</li><li>Clear time reports</li></ul>
              <div className="plan__price"><b>Hourly<small>on request</small></b><a className="circle-btn" href="/contact" aria-label="Ask about hourly work">→</a></div>
            </div>
          </div>
        </section>
        <section className="section wrap">
          <div className="flex-between" style={{ marginBottom: "30px", alignItems: "baseline", flexWrap: "wrap" }}>
            <h2 className="serif-head" data-split="">{"Built "}<b>together</b></h2>
            <span className="mono muted" data-reveal="">(Partners) — Our design work is done with our sister studio</span>
          </div>
          <div className="logos logos--partners" data-reveal="">
            <a href="https://officewerk.studio/" target="_blank" rel="noopener" data-role="Design partner · sister studio"><span style={{ fontFamily: "var(--f-serif)", fontStyle: "italic", fontSize: "34px" }}>WERK.studio</span></a>
          </div>
        </section>
        <section className="section wrap">
          <div className="flex-between" style={{ marginBottom: "24px", alignItems: "baseline", flexWrap: "wrap" }}>
            <h2 className="serif-head" data-split="">{"Where to "}<b>start</b></h2>
            <a className="mono muted ulink" href="/services">(Services) — View all services →</a>
          </div>
          <a className="note" href="/shopify-growth-agency" data-reveal=""><span className="mono">Shopify</span><h3>{"Shopify traffic but no sales? Start with "}<span className="it">3 free fixes</span></h3><span className="chip mono">Shopify agency</span><div className="note__th" style={{ background: "radial-gradient(circle at 35% 35%,var(--paper) 0 30%,var(--primary) 31% 55%,var(--ink) 56%)" }}></div></a>
          <a className="note" href="/services/ai-development/ai-chatbots" data-reveal=""><span className="mono">AI</span><h3>{"An AI chatbot that "}<span className="it">really</span>{" knows your business"}</h3><span className="chip mono">AI chatbots</span><div className="note__th" style={{ background: "repeating-radial-gradient(circle at 50% 50%,var(--accent) 0 4px,var(--ink) 4px 9px)" }}></div></a>
          <a className="note" href="/services/digital-marketing/ai-search-optimization" data-reveal=""><span className="mono">Marketing</span><h3>{"Get found on Google "}<span className="it">and</span>{" in ChatGPT"}</h3><span className="chip mono">SEO · AI search</span><div className="note__th" style={{ background: "conic-gradient(from 90deg,var(--primary),var(--paper),var(--ink),var(--primary))" }}></div></a>
        </section>
        <section className="section wrap split-2" id="faq">
          <div>
            <h2 className="display fs-d3" data-split="">{"Before you "}<span className="it c-sun">ask</span></h2>
            <p className="lead" style={{ marginTop: "30px", maxWidth: "420px" }} data-reveal="">{"Still have a question? Email "}<a className="ulink c-paper" href="mailto:team@buildaze.com">team@buildaze.com</a>{", call or text "}<a className="ulink c-paper" href="tel:+14152946773">+1 (415) 294-6773</a>{" or "}<a className="ulink c-paper" href="https://wa.me/14152946773" target="_blank" rel="noopener">WhatsApp us</a>{". We reply within 2 working hours."}</p>
          </div>
          <div className="acc acc--faq" data-single="">
            {FAQ.map(([q, a], i) => (
              <div key={q} className="acc__item" data-reveal=""><button className="acc__head" type="button"><span className="mono">{String(i + 1).padStart(2, '0')}</span><span className="acc__t">{q}</span><span className="acc__pm"></span></button><div className="acc__body"><div><div className="acc__inner"><p>{a}</p></div></div></div></div>
            ))}
          </div>
        </section>
        <section className="cta-band" data-reveal="scale">
          <div className="cta-band__orb" aria-hidden="true"></div>
          <h2 data-split="">{"Let’s build "}<span className="it">yours</span><br />next.</h2>
          <div><p>Tell us about your project and get a clear plan and quote within 3 working days. Free call, no obligation.</p><div className="cta-band__actions"><a className="btn btn--ink" href="/contact" data-magnetic="">{"Get a free quote "}<BtnIcon /></a><a className="cta-band__alt mono" href="mailto:team@buildaze.com">or email team@buildaze.com</a></div></div>
        </section>
      </main>
      <Footer />
      <ToTop />
      <VespraScripts gl />
    </>
  );
}

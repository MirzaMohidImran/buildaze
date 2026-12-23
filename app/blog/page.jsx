import BodyClass from '@/components/BodyClass';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Menu from '@/components/Menu';
import SiteChrome from '@/components/SiteChrome';
import ToTop from '@/components/ToTop';
import VespraScripts from '@/components/VespraScripts';

// Insights hub. The template's sample articles were removed; until real articles are
// published, this page lists the in-depth guides that live on our service pages.
const TITLE = 'Insights & Guides: Web, Shopify, AI & SEO | BUILDAZE';
const DESC = 'Plain-English guides from BUILDAZE on web and app development, Shopify, AI agents and chatbots, SEO and AI search. Written for business owners.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: '/blog' },
  openGraph: { type: 'website', url: '/blog', siteName: 'Buildaze', title: TITLE, description: DESC, images: ['/brand/og-image.png'] },
};

const GUIDES = [
  ['ai', 'AI', '/services/ai-development/ai-agents#guide', '/assets/img/photo/orbit-rings.jpg', ['AI agents, ', 'explained', ''], 'What AI agents do, how they differ from chatbots, and how to choose an AI agent development company.'],
  ['ai', 'AI', '/services/ai-development/ai-chatbots#guide', '/assets/img/photo/glass-orb.jpg', ['AI chatbots that ', 'really', ' know your business'], 'How custom chatbots are trained on your content, what they can handle and how they hand over to people.'],
  ['marketing', 'Marketing', '/services/digital-marketing/ai-search-optimization#guide', '/assets/img/photo/orrery.jpg', ['GEO and AEO: get cited by ', 'ChatGPT', ''], 'Generative and answer engine optimization in plain words, and how brands get mentioned in AI answers.'],
  ['development', 'Development', '/services/development/web-development#guide', '/assets/img/photo/primitives.jpg', ['Choosing a ', 'web development', ' company'], 'WordPress, Webflow or Next.js, what affects cost, and the questions to ask before you hire.'],
  ['development', 'Development', '/services/development/mvp-development#guide', '/assets/img/photo/field-theory.jpg', ['MVP development: launch in ', 'weeks', ''], 'What belongs in a first version, how to scope it and how to learn from real users fast.'],
  ['development', 'Development', '/services/development/app-development#guide', '/assets/img/photo/ascent.jpg', ['Mobile app development, ', 'explained', ''], 'Native or cross-platform, App Store and Google Play, and what drives the timeline.'],
  ['shopify', 'Shopify', '/shopify-growth-agency/seo', '/assets/img/photo/northbound.jpg', ['Shopify SEO that ', 'ranks', ''], 'Technical, collection and product SEO for Shopify stores, from structure to speed.'],
  ['marketing', 'Marketing', '/services/digital-marketing/local-seo#guide', '/assets/img/photo/casa-lumen.jpg', ['Local SEO and the ', 'map pack', ''], 'Google Business Profile, real reviews and location pages, including for service-area businesses.'],
  ['marketing', 'Marketing', '/services/digital-marketing/google-ads#guide', '/assets/img/photo/liquid-chrome.jpg', ['Google Ads and PPC, ', 'explained', ''], 'Search, Shopping and Performance Max, what to expect, and how to stop wasted spend.'],
];
const CATS = [['shopify', 'Shopify'], ['ai', 'AI'], ['development', 'Development'], ['marketing', 'Marketing']];

export default function BlogPage() {
  return (
    <>
      <BodyClass name="page-blog" />
      <SiteChrome />
      <Header current="Journal" />
      <Menu />
      <main id="main">
        {" "}
        {" "}
        <section className="phero">
          {" "}
          <nav className="phero__crumb mono" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Insights</span></nav>
          {" "}
          <h1 className="phero__title" data-split="">Insights<br />{"and "}<span className="it">guides.</span></h1>
          {" "}
          <div className="phero__foot">
            {" "}
            <span className="mono muted" data-reveal="">(Insights) — Shopify · AI · Development · Marketing</span>
            {" "}
            <p className="lead" data-reveal="" style={{ "--d": ".15s" }}>Plain-English guides for business owners on web and app development, Shopify, AI and SEO. Have a question we haven’t answered? <a className="ulink c-paper" href="/contact">Ask us →</a></p>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="section--tight wrap">
          {" "}
          <a className="featured" href="/services/digital-marketing#guide" data-cursor="Read ↗">
            {" "}
            <div className="art" data-reveal="clip"><img className="ph" src="/assets/img/photo/dunes.jpg" alt="" fetchPriority="high" decoding="async" /></div>
            {" "}
            <div data-reveal="">
              {" "}
              <div className="pcard__meta mono"><span className="chip">Featured</span><span>Guide</span></div>
              {" "}
              <h2>{"Get found on Google "}<span className="it">and</span>{" in AI answers"}</h2>
              {" "}
              <p className="lead">Which digital marketing channels to start with, how they are priced, and how to choose an agency you can trust.</p>
              {" "}
            </div>
            {" "}
          </a>
          {" "}
        </section>
        {" "}
        <section className="section wrap">
          {" "}
          <div className="wfilters" style={{ marginBottom: "50px" }}>
            {" "}
            <div className="chips mono" data-filter-group="#post-grid">
              <button className="chip is-active" data-filter="*" aria-pressed="true">{"All "}<sup>{String(GUIDES.length).padStart(2, '0')}</sup></button>
              {CATS.map(([k, t]) => <button key={k} className="chip" data-filter={k} aria-pressed="false">{t}</button>)}
            </div>
            {" "}
          </div>
          {" "}
          <div className="pgrid" id="post-grid">
            {GUIDES.map(([cat, label, href, img, [a, b, c], p], i) => (
              <a key={href} className="pcard" href={href} data-cat={cat} data-reveal="" style={i % 3 ? { "--d": `${(i % 3) * 0.08}s` } : undefined}><div className="art"><img className="ph" src={img} alt="" loading={i < 3 ? undefined : 'lazy'} decoding="async" /></div><div className="pcard__meta mono"><span className="chip">{label}</span><span>Guide</span></div><h3>{a}<span className="it">{b}</span>{c}</h3><p>{p}</p></a>
            ))}
          </div>
          {" "}
        </section>
        {" "}
        <section className="newsletter" data-reveal="scale">
          {" "}
          <h2 data-split="">{"New guides, "}<span className="it">now and then.</span><br />Never spam.</h2>
          {" "}
          <form data-newsletter=""><p className="lead" style={{ marginBottom: "24px" }}>An occasional email when we publish something useful on web, Shopify, AI or SEO. Unsubscribe any time.</p><label className="sr-only" htmlFor="nl-blog">Email</label><div className="input-pill input-pill--dark"><input id="nl-blog" name="email" type="email" placeholder="your@email.com" required /><button type="submit">SUBSCRIBE →</button></div></form>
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

import BtnIcon from '@/components/BtnIcon';
import BodyClass from '@/components/BodyClass';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Menu from '@/components/Menu';
import SiteChrome from '@/components/SiteChrome';
import ToTop from '@/components/ToTop';
import VespraScripts from '@/components/VespraScripts';
import Products from '@/components/Products';
import ShopifyWork from '@/components/ShopifyWork';

const TITLE = 'Our Work: Products, Shopify Stores & Results | BUILDAZE';
const DESC = 'Our products (Aiva, AzeCampus, Product Harbor, Sales Forge, MOBUXE), selected Shopify stores from 300+ Shopify projects, and real results from 500+ projects.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: '/work' },
  openGraph: { type: 'website', url: '/work', siteName: 'Buildaze', title: TITLE, description: DESC, images: ['/brand/og-image.png'] },
};

export default function WorkPage() {
  return (
    <>
      <BodyClass name="page-work" />
      <SiteChrome />
      <Header current="Work" />
      <Menu />
      <main id="main">
        {" "}
        {" "}
        <section className="phero">
          {" "}
          <nav className="phero__crumb mono" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Work</span></nav>
          {" "}
          <h1 className="phero__title" data-split="">Selected<br /><span className="it">work</span></h1>
          {" "}
          <div className="phero__foot" style={{ border: "0", paddingBottom: "0" }}>
            {" "}
            <span className="mono muted" data-reveal="">{"500+ projects since 2019 · Products · Shopify · AI"}</span>
            {" "}
            <p className="lead" data-reveal="" style={{ "--d": ".15s" }}>Our own products, a selection from our 300+ Shopify projects, and measured results from our AI and development projects. What you see here is a sample, not the full list.</p>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="section--tight" id="products">
          <div className="shead shead--rule wrap">
            <h2 data-split="">{"Products "}<span className="it c-sun">we’ve built</span></h2>
            <div className="shead__meta mono" data-reveal=""><span>(Products) — AI, SaaS and Shopify</span><a className="c-paper ulink" href="/contact">Ask about a product ↗</a></div>
          </div>
          <Products other="/contact" />
        </section>
        <section className="section--tight wrap" id="shopify">
          <div className="shead shead--rule">
            <h2 data-split="">{"Selected Shopify "}<span className="it c-sun">stores</span></h2>
            <div className="shead__meta mono" data-reveal=""><span>(Shopify) — Food, wellness, fashion {"&"} more</span><b>Desktop {"&"} mobile</b></div>
          </div>
          <ShopifyWork filters />
          <div className="swork-more" data-reveal=""><span className="mono muted">Logos hidden for client privacy. Want results like these for your store?</span><a className="btn btn--sun" href="/contact" data-magnetic="">{"Get a free store review "}<BtnIcon /></a></div>
        </section>
        <section className="section wrap" id="results">
          <div className="shead shead--rule">
            <h2 data-split="">{"Measured "}<span className="it c-sun">results</span></h2>
            <div className="shead__meta mono" data-reveal=""><span>(Results) — Against a stated baseline</span><a className="c-paper ulink" href="/services/ai-development">AI development ↗</a></div>
          </div>
          <div className="stats">
            <div className="stat" data-reveal=""><div className="stat__v"><span>28→91</span></div><span className="mono">Mobile Lighthouse score · Shopify rebuild</span></div>
            <div className="stat" data-reveal="" style={{ "--d": ".1s" }}><div className="stat__v"><span>+12</span><sup>%</sup></div><span className="mono">Add-to-cart · AI catalogue intelligence</span></div>
            <div className="stat" data-reveal="" style={{ "--d": ".2s" }}><div className="stat__v"><span>−42</span><sup>%</sup></div><span className="mono">Manual review time · underwriting copilot</span></div>
            <div className="stat" data-reveal="" style={{ "--d": ".3s" }}><div className="stat__v"><span>−38</span><sup>%</sup></div><span className="mono">First-response time · support copilot</span></div>
          </div>
        </section>
        <section className="cta-band" data-reveal="scale">
          {" "}
          <div className="cta-band__orb" aria-hidden="true"></div>
          {" "}
          <h2 data-split="">Your project<br />{"could be "}<span className="it">next.</span></h2>
          {" "}
          <div><p>Send us your store or project link. We’ll review it on a free call and send a clear plan and quote within 3 working days.</p><a className="btn btn--ink" href="/contact" data-magnetic="">{"Start a project "}<BtnIcon /></a></div>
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

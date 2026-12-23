import BtnIcon from '@/components/BtnIcon';
// Default cream footer (pages with a different footer keep theirs inline).
// No street address on purpose: Buildaze works remotely. Phone and email only.
const SERVICES = [
  ['Design', '/services/design'],
  ['Development', '/services/development'],
  ['Shopify agency', '/shopify-growth-agency'],
  ['AI development', '/services/ai-development'],
  ['Digital marketing', '/services/digital-marketing'],
  ['All services', '/services'],
];
const PRODUCTS = [['Aiva AI voice agent', '/ai-voice-agent'], ['AzeCampus', '/work#product-azecampus'], ['Product Harbor', '/work#product-product-harbor'], ['Sales Forge Shopify app', '/work#product-sales-forge'], ['MOBUXE Shopify theme', '/work#product-mobuxe']];
const COMPANY = [['Work', '/work'], ['About', '/about'], ['Insights', '/blog'], ['Contact', '/contact'], ['Privacy policy', '/privacy-policy'], ['Terms', '/terms'], ['Cookies', '/cookie-policy']];
// Countries we serve (each links to that market's Shopify page).
const COUNTRIES = [
  ['United States', '/shopify-growth-agency/us/new-york'],
  ['United Kingdom', '/shopify-growth-agency/uk'],
  ['Canada', '/shopify-growth-agency/canada'],
  ['Australia', '/shopify-growth-agency/australia'],
  ['Germany', '/de/shopify-agentur'],
  ['France', '/fr/agence-shopify'],
  ['Netherlands', '/nl/shopify-bureau'],
  ['Spain', '/es/agencia-shopify'],
  ['Italy', '/it/agenzia-shopify'],
  ['Sweden', '/sv/shopify-byra'],
  ['Denmark', '/da/shopify-bureau'],
];
const SOCIAL = [
  ['LinkedIn', 'https://www.linkedin.com/company/buildaze'],
  ['Instagram', 'https://www.instagram.com/buildaze'],
  ['Facebook', 'https://www.facebook.com/people/Buildaze/61590512365408/'],
  ['Clutch', 'https://clutch.co/profile/buildaze'],
];

const Col = ({ label, items, ext }) => (
  <div>
    <span className="mono">{label}</span>
    {items.map(([t, h]) => (ext
      ? <a key={t} href={h} target="_blank" rel="noopener">{t} ↗</a>
      : <a key={t} href={h}>{t}</a>))}
  </div>
);

export default function Footer() {
  return (
    <footer className="ft ft--cream" role="contentinfo">
      {" "}
      <div className="ft__ask mono"><span>(Contact) — Start a project</span><span>Reply within 2 working hours</span></div>
      {" "}
      <h2 className="ft__title" data-split="">Build smarter<br /><span className="it">with</span>{" Buildaze."}</h2>
      {" "}
      <div className="ft__mail"><a className="mail" href="tel:+14152946773" aria-label="Call or text +1 (415) 294-6773">+1 (415) 294-6773</a><a className="mail" href="mailto:team@buildaze.com">team@buildaze.com</a></div>
      {" "}
      <div className="ft__mail ft__mail--btns"><a className="btn btn--ink" href="tel:+14152946773">{"Call now "}<BtnIcon name="phone" /></a><a className="btn btn--ink" href="https://wa.me/14152946773" target="_blank" rel="noopener">{"WhatsApp "}<BtnIcon name="whatsapp" /></a><a className="btn btn--ink" href="/contact" data-magnetic="">{"Start a project "}<BtnIcon /></a></div>
      {" "}
      <nav className="ft__cols ft__cols--5" aria-label="Footer">
        <Col label="Services" items={SERVICES} />
        <Col label="Products" items={PRODUCTS} />
        <Col label="Company" items={COMPANY} />
        <Col label="Countries we serve" items={COUNTRIES} />
        <Col label="Social" items={SOCIAL} ext />
      </nav>
      {" "}
      <div className="ft__legal mono"><span>{"© "}<span data-year="">2026</span>{" Buildaze. All rights reserved."}</span><span>Design · Development · Shopify · AI · Marketing</span></div>
      {" "}
      <div className="ft__giant" aria-hidden="true"><span data-letters="">BUILDAZE</span><span className="o"></span></div>
      {" "}
    </footer>
  );
}

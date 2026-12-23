import UsCity from '@/components/svc/shop/UsCity';
import { spHref } from '@/components/svc/shop/ShopKit';

const SLUG = 'us/miami';
const DESC = 'Shopify agency for Miami brands: Shopify experts for bilingual English and Spanish stores selling across the US and into Latin America.';

export const metadata = {
  title: 'Shopify Agency Miami | Shopify Experts & Developers | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', locale: 'en_US', title: 'Shopify Agency Miami | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const cfg = {
  id: 'mia', slug: SLUG, name: 'Shopify agency Miami', crumb: 'Miami', city: 'Miami', tz: 'ET', tzLong: 'Eastern time',
  desc: DESC, workWith: 'with Miami teams', launch: 'Tested in English and Spanish, US and LatAm checkout.',
  area: [{ '@type': 'City', name: 'Miami' }, { '@type': 'State', name: 'Florida' }, { '@type': 'Country', name: 'United States' }],
  others: [['us/new-york', 'Shopify agency New York'], ['us/los-angeles', 'Shopify agency Los Angeles']],
  m: { hub: 'Miami', state: 'FL', aria: 'Map of the United States with order routes from Miami to other US cities', routes: ['Atlanta', 'New York', 'Boston', 'Chicago', 'Houston', 'Dallas', 'Denver', 'Los Angeles'], k: -0.16 },
  hero: {
    kick: 'Shopify agency · Miami', h1a: 'Shopify agency ', h1b: 'Miami.',
    lead: 'Shopify experts and developers for Miami brands: web design, development, Shopify SEO, Shopify Plus and CRO. Stores in English and Spanish that sell across the US and into Latin America, with calls in Eastern time.',
    stats: [['Calls', 'ET'], ['Languages', 'EN + ES'], ['Markets', 'US + LatAm']],
    orders: [['Orlando', '$89.00 + tax', 'Shop Pay'], ['New York', '$124.50 + tax', 'Apple Pay'], ['Houston', '$56.00 + tax', 'Pay later'], ['Bogotá', 'COP 240.000', 'Card']],
    cut: ['Store language', 'Add to cart', 'Añadir al carrito'],
  },
  answer: {
    q: 'What does a Shopify agency in Miami do?',
    a: 'A Miami Shopify agency designs, builds and grows Shopify stores for Miami brands: web design, development, Shopify SEO, Shopify Plus and conversion work. Many Miami stores sell in English and Spanish, across the US and into Latin America, so BUILDAZE sets up both languages, local currencies and duties at checkout, with calls in Eastern time.',
    facts: [['EN + ES', 'Bilingual stores'], ['US + LatAm', 'One store, many markets'], ['300+', 'Shopify projects']],
  },
  bento: {
    label: 'Built for Miami', t1: 'What Miami brands ', t2: 'need from Shopify',
    lead: 'Six things that matter for a Miami store. Every Miami store we build gets all of them.',
    note: 'Tax rates and delivery times are examples and can change. Shopify calculates the current rate; your accountant confirms where you need to collect.',
    cards: [
      { ic: 'tag', t: 'Florida sales tax', p: 'Shopify calculates Florida’s 6% state tax plus county surtax, and the other states you sell into.', v: { type: 'tax', rows: [['Miami-Dade', '7%'], ['Broward', '7%'], ['Orange (Orlando)', '6.5%']] } },
      { ic: 'lang', t: 'English and Spanish', p: 'A real Spanish store, not a widget, with its own URLs so Spanish pages can rank on Google.', v: { type: 'bil', en: 'Free shipping over $75', es: 'Envío gratis desde $75' } },
      { ic: 'van', t: 'Ship to Latin America', p: 'US delivery plus shipping to Latin America and the Caribbean, with clear delivery times.', v: { type: 'tax', rows: [['Florida', '1–2 days'], ['Rest of US', '2–5 days'], ['Latin America', '5–10 days']] } },
      { ic: 'box', t: 'Duties shown at checkout', p: 'Duties and import taxes calculated up front for international orders, so buyers aren’t surprised at delivery.', v: { type: 'ret', n: '0', label: 'surprise fees at delivery' } },
      { ic: 'globe', t: 'Shopify Markets', p: 'One store that shows the right currency, language and prices in each country.', v: { type: 'en', items: ['USD for the US', 'Local currency for LatAm', 'Prices set per market'] } },
      { ic: 'shield', t: 'Email and SMS consent', p: 'Clear opt-in for marketing texts under the TCPA and Florida’s telemarketing rules, in both languages.', v: { type: 'ck', items: ['Order updates', 'Email offers', 'SMS offers'] } },
    ],
  },
  areas: {
    label: 'Across South Florida', t1: 'Shopify experts, ', t2: 'from Miami Beach to Orlando',
    lead: 'We work remotely with brands across Miami and Florida, with calls booked in Eastern time, in English or Spanish where possible.',
    list: [
      ['Miami', 'Fashion, beauty and brands selling to LatAm.', 'Shopify agency Miami'],
      ['Miami Beach', 'Swimwear, lifestyle and hospitality brands.', 'Shopify developer Miami'],
      ['Fort Lauderdale', 'Marine, wellness and growing DTC brands.', 'Shopify experts Florida'],
      ['West Palm Beach', 'Premium and specialty retail.', 'Shopify web design Miami'],
      ['Orlando', 'Consumer brands and wholesalers in Central Florida.', 'Shopify agency Florida'],
    ],
  },
  services: [
    ['store-design-development', 'Shopify web design & development', 'A custom store built around your brand and buyers.', 'pen', true],
    ['international-markets', 'Bilingual & LatAm stores', 'Spanish, local currencies and duties.', 'globe'],
    ['seo', 'Shopify SEO agency', 'Rank on Google in English and Spanish.', 'up'],
    ['hire-shopify-developer', 'Hire a Shopify developer', 'Fixed scope, hourly or dedicated.', 'wrench', true],
    ['shopify-plus', 'Shopify Plus agency', 'Plus builds, checkout and automation.', 'plus'],
    ['b2b', 'Shopify B2B & wholesale', 'Wholesale for distributors in the US and LatAm.', 'b2b'],
    ['conversion-rate-optimization', 'Shopify CRO', 'More sales from the same traffic.', 'funnel', true],
    ['migrations', 'Migrate to Shopify', 'From WooCommerce, Magento or BigCommerce, SEO intact.', 'swap', true],
  ],
  fit: {
    yes: ['You are a Miami or Florida brand on Shopify or moving to it', 'You sell in English and Spanish, or want to', 'You sell, or plan to sell, into Latin America'],
    no: ['You need someone in your office every day', 'You aren’t using or planning to use Shopify', 'You only want the cheapest quote'],
  },
  goals: ['New store', 'Redesign', 'English + Spanish', 'Sell to LatAm', 'Shopify SEO'],
  faq: [
    ['Are you a Shopify agency in Miami?', 'We work remotely with brands in Miami, Miami Beach, Fort Lauderdale, West Palm Beach and across Florida, with calls in Eastern time. We don’t have a Miami office, so you get senior Shopify developers without Miami agency overheads.'],
    ['Can you build a Shopify store in English and Spanish?', 'Yes. We set up English and Spanish with Shopify Markets, translate the store, checkout and emails, and keep separate Spanish URLs so Spanish pages can rank in Google.'],
    ['Can my Shopify store sell to Latin America?', 'Yes. We set up Latin American markets with local currencies, shipping rates and duties shown at checkout, all from one Shopify store.'],
    ['How much does a Shopify agency in Miami cost?', 'It depends on the work: size, complexity and time. We prefer fixed-scope quotes so you know the cost before we start, and we also work hourly. Terms apply. Every enquiry can start with 3 free fixes.'],
    ['How does sales tax work on Shopify in Florida?', 'Shopify calculates Florida’s 6% state sales tax plus the county surtax from the shipping address, for example 7% in Miami-Dade. Your accountant confirms where you need to collect.'],
    ['Can you hire out a Shopify developer for our Miami team?', 'Yes. You can hire a Shopify developer from us for a fixed project, by the hour, or as a dedicated developer working with your team in Eastern time.'],
    ['Are you a Shopify SEO agency?', 'Yes. Shopify SEO is one of our core services: technical fixes, collection structure, product content, speed and visibility in AI answers, in English and Spanish.'],
    ['Do you build Shopify Plus and B2B stores?', 'Yes. We build Shopify Plus stores and set up Shopify B2B with company accounts, price lists and payment terms for distributors in the US and Latin America.'],
  ],
};

export default function Page() {
  return <UsCity cfg={cfg} />;
}

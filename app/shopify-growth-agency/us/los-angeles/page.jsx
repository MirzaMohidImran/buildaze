import UsCity from '@/components/svc/shop/UsCity';
import { spHref } from '@/components/svc/shop/ShopKit';

const SLUG = 'us/los-angeles';
const DESC = 'Shopify agency for Los Angeles brands: Shopify experts for LA beauty, wellness and fashion stores. Design, development, SEO, Plus and CRO.';

export const metadata = {
  title: 'Shopify Agency Los Angeles | Shopify Experts LA | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', locale: 'en_US', title: 'Shopify Agency Los Angeles | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const cfg = {
  id: 'la', slug: SLUG, name: 'Shopify agency Los Angeles', crumb: 'Los Angeles', city: 'Los Angeles', tz: 'PT', tzLong: 'Pacific time',
  desc: DESC, workWith: 'with LA teams', launch: 'Tested on US checkout, California tax and privacy.',
  area: [{ '@type': 'City', name: 'Los Angeles' }, { '@type': 'State', name: 'California' }, { '@type': 'Country', name: 'United States' }],
  others: [['us/new-york', 'Shopify agency New York'], ['us/miami', 'Shopify agency Miami']],
  m: { hub: 'Los Angeles', state: 'CA', aria: 'Map of the United States with order routes from Los Angeles to other US cities', routes: ['San Francisco', 'Seattle', 'Phoenix', 'Denver', 'Dallas', 'Chicago', 'New York', 'Miami'] },
  hero: {
    kick: 'Shopify agency · Los Angeles', h1a: 'Shopify agency ', h1b: 'Los Angeles.',
    lead: 'Shopify experts and developers for LA brands: web design, development, Shopify SEO, Shopify Plus and CRO. Stores built for beauty, wellness and fashion, with California privacy and Prop 65 handled and calls in Pacific time.',
    stats: [['Calls', 'PT'], ['Pricing', 'USD + tax'], ['Privacy', 'CCPA']],
    orders: [['San Diego', '$64.00 + tax', 'Shop Pay'], ['New York', '$112.50 + tax', 'Apple Pay'], ['Dallas', '$38.00 + tax', 'Pay later'], ['Seattle', '$86.20 + tax', 'Card']],
    cut: ['California shopper', '“Do not sell or share” ✓'],
  },
  answer: {
    q: 'What does a Shopify agency in Los Angeles do?',
    a: 'A Los Angeles Shopify agency designs, builds and grows Shopify stores for LA brands: web design, development, Shopify SEO, Shopify Plus and conversion work. It sets stores up for California rules, including CCPA privacy choices and Prop 65 warnings where needed. BUILDAZE works remotely with LA brands, with calls in Pacific time.',
    facts: [['PT', 'Calls in LA hours'], ['CCPA', 'Privacy choices built in'], ['300+', 'Shopify projects']],
  },
  bento: {
    label: 'Built for California', t1: 'What LA brands ', t2: 'need from Shopify',
    lead: 'Six things that matter for a Los Angeles store. Every LA store we build gets all of them.',
    note: 'Tax rates and delivery times are examples and can change. Shopify calculates the current rate. Your lawyer confirms privacy and Prop 65 wording.',
    cards: [
      { ic: 'tag', t: 'Sales tax by address', p: 'Shopify calculates California sales tax by city and county, plus the other states you sell into.', v: { type: 'tax', rows: [['Los Angeles', '9.75%'], ['San Francisco', '8.625%'], ['San Diego', '7.75%']] } },
      { ic: 'split', t: 'Pay-later for beauty and fashion', p: 'Shop Pay, Apple Pay and pay-later options that lift basket size for beauty and fashion.', v: { type: 'p3', items: ['Today', '2 weeks', '6 weeks'] } },
      { ic: 'van', t: 'West Coast delivery', p: 'Fast delivery in Southern California and clear dates for the rest of the US.', v: { type: 'tax', rows: [['LA metro', '1–2 days'], ['West Coast', '2–3 days'], ['East Coast', '4–5 days']] } },
      { ic: 'back', t: 'Prop 65 warnings', p: 'California requires warnings for products with listed chemicals. We add them to the product pages and checkout that need them.', v: { type: 'ret', n: '65', label: 'Prop warnings where required' } },
      { ic: 'shield', t: 'CCPA and CPRA privacy', p: 'Privacy choices California shoppers are entitled to, set up on your store.', v: { type: 'en', items: ['“Do not sell or share” link', 'Global Privacy Control honored', 'Updated privacy policy'] } },
      { ic: 'aa', t: 'Consent you can prove', p: 'Tracking and marketing only after consent, with email and SMS opt-in that keeps a record.', v: { type: 'ck', items: ['Necessary', 'Analytics', 'Advertising'] } },
    ],
  },
  areas: {
    label: 'Across LA', t1: 'Shopify experts, ', t2: 'from Santa Monica to Orange County',
    lead: 'We work remotely with brands across Los Angeles and Southern California, with calls booked in Pacific time.',
    list: [
      ['Downtown LA', 'Fashion district brands and DTC labels.', 'Shopify agency LA'],
      ['Santa Monica', 'Wellness, beauty and lifestyle start-ups.', 'Shopify developer Los Angeles'],
      ['Culver City', 'Creative, media and product brands.', 'Shopify experts Los Angeles'],
      ['Pasadena', 'Growing retail and specialty brands.', 'Shopify web design LA'],
      ['Orange County', 'Surf, outdoor and active brands.', 'Shopify SEO Los Angeles'],
    ],
  },
  services: [
    ['store-design-development', 'Shopify web design & development', 'A custom store built around your brand and US buyers.', 'pen', true],
    ['seo', 'Shopify SEO agency', 'Rank on Google and show up in AI answers.', 'up'],
    ['shopify-plus', 'Shopify Plus agency', 'Plus builds, checkout and automation.', 'plus'],
    ['hire-shopify-developer', 'Hire a Shopify developer', 'Fixed scope, hourly or dedicated.', 'wrench', true],
    ['conversion-rate-optimization', 'Shopify CRO', 'More sales from the same traffic.', 'funnel'],
    ['ab-testing', 'Shopify A/B testing', 'Test offers, pages and bundles.', 'split'],
    ['apps-integrations', 'ERP & app integrations', 'NetSuite, 3PLs, subscriptions and custom apps.', 'refresh', true],
    ['migrations', 'Migrate to Shopify', 'From WooCommerce, Magento or BigCommerce, SEO intact.', 'swap', true],
  ],
  fit: {
    yes: ['You are an LA brand on Shopify or moving to it', 'You sell beauty, wellness or fashion nationwide', 'You want design, development and SEO from one team'],
    no: ['You need someone in your office every day', 'You aren’t using or planning to use Shopify', 'You only want the cheapest quote'],
  },
  goals: ['New store', 'Redesign', 'Shopify SEO', 'Shopify Plus', 'CRO'],
  faq: [
    ['Are you a Shopify agency in Los Angeles?', 'We work remotely with Los Angeles brands across Downtown LA, Santa Monica, Culver City, Pasadena and Orange County, with calls in Pacific time. We don’t have an LA office, so you get senior Shopify developers without LA agency overheads.'],
    ['What does a Shopify agency in LA do?', 'It designs, builds and grows Shopify stores: web design, theme development, apps, Shopify SEO, CRO and support. BUILDAZE covers all of it, from the first design to growth after launch.'],
    ['How much does a Shopify agency in Los Angeles cost?', 'It depends on the work: size, complexity and time. We prefer fixed-scope quotes so you know the cost before we start, and we also work hourly. Terms apply. Every enquiry can start with 3 free fixes.'],
    ['Do you set up CCPA privacy on Shopify?', 'Yes. We add a “Do not sell or share my personal information” link, honor Global Privacy Control signals, connect consent to your tracking and update the privacy policy page. Your lawyer confirms the final wording.'],
    ['Do my products need Prop 65 warnings?', 'If a product contains a chemical on California’s Prop 65 list above the safe-harbor level, the online listing needs a warning. We add warnings to the products that need them; you or your supplier confirm which ones.'],
    ['Can you hire out a Shopify developer for our LA team?', 'Yes. You can hire a Shopify developer from us for a fixed project, by the hour, or as a dedicated developer working with your team in Pacific time.'],
    ['Are you a Shopify SEO agency?', 'Yes. Shopify SEO is one of our core services: technical fixes, collection structure, product content, speed and visibility in AI answers like ChatGPT.'],
    ['Do you build Shopify Plus stores for LA brands?', 'Yes. We build and improve Shopify Plus stores, including checkout extensions, Shopify Functions, subscriptions, B2B and Flow automation.'],
  ],
};

export default function Page() {
  return <UsCity cfg={cfg} />;
}

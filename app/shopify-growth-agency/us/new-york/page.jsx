import UsCity from '@/components/svc/shop/UsCity';
import { spHref } from '@/components/svc/shop/ShopKit';

const SLUG = 'us/new-york';
const DESC = 'Shopify agency for New York brands: Shopify experts for NYC fashion, beauty and DTC stores. Design, development, SEO, Plus and CRO.';

export const metadata = {
  title: 'Shopify Agency New York | Shopify Experts NYC | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', locale: 'en_US', title: 'Shopify Agency New York | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const cfg = {
  id: 'ny', slug: SLUG, name: 'Shopify agency New York', crumb: 'New York', city: 'New York', tz: 'ET', tzLong: 'Eastern time',
  desc: DESC, workWith: 'with NYC teams', launch: 'Tested on US checkout, sales tax and shipping.',
  area: [{ '@type': 'City', name: 'New York City' }, { '@type': 'State', name: 'New York' }, { '@type': 'State', name: 'New Jersey' }, { '@type': 'Country', name: 'United States' }],
  others: [['us/los-angeles', 'Shopify agency Los Angeles'], ['us/miami', 'Shopify agency Miami']],
  m: { hub: 'New York', state: 'NY', aria: 'Map of the United States with order routes from New York to other US cities', routes: ['Boston', 'Chicago', 'Atlanta', 'Miami', 'Dallas', 'Denver', 'Los Angeles', 'Seattle'] },
  hero: {
    kick: 'Shopify agency · New York City', h1a: 'Shopify agency ', h1b: 'New York.',
    lead: 'Shopify experts and developers for NYC brands: web design, development, Shopify SEO, Shopify Plus and CRO. Stores built for how New Yorkers shop, with fast Shop Pay checkout, same-day delivery and New York sales tax set up right.',
    stats: [['Calls', 'ET'], ['Pricing', 'USD + tax'], ['Shipping', 'Nationwide']],
    orders: [['Brooklyn', '$89.00 + tax', 'Shop Pay'], ['Chicago', '$124.50 + tax', 'Apple Pay'], ['Miami', '$56.00 + tax', 'Pay later'], ['Seattle', '$72.00 + tax', 'Card']],
    cut: ['NY clothing under $110', 'State sales tax: $0'],
  },
  answer: {
    q: 'What does a Shopify agency in New York do?',
    a: 'A New York Shopify agency designs, builds and grows Shopify stores for NYC brands: web design, development, Shopify SEO, Shopify Plus and conversion work, set up for US buyers with USD pricing, correct New York sales tax, fast checkout and nationwide shipping. BUILDAZE works remotely with New York brands, with calls in Eastern time.',
    facts: [['ET', 'Calls in New York hours'], ['$110', 'NY clothing tax rule set up'], ['300+', 'Shopify projects']],
  },
  bento: {
    label: 'Built for New York', t1: 'What NYC brands ', t2: 'need from Shopify',
    lead: 'Six things that matter for a New York store. Every NYC store we build gets all of them.',
    note: 'Tax rates and delivery times are examples and can change. Shopify calculates the current rate; your accountant confirms where you need to collect.',
    cards: [
      { ic: 'tag', t: 'Sales tax by address', p: 'Shopify calculates US sales tax by state, county and city. We set it up for New York and the states you sell into.', v: { type: 'tax', rows: [['New York City', '8.875%'], ['New Jersey', '6.625%'], ['Connecticut', '6.35%']] } },
      { ic: 'split', t: 'Fast mobile checkout', p: 'Shop Pay, Apple Pay, cards and pay-later options, so a shopper on the subway can buy in a few taps.', v: { type: 'p3', items: ['Today', '2 weeks', '6 weeks'] } },
      { ic: 'van', t: 'Same-day in the city', p: 'Local delivery zones, same-day options and clear delivery dates for the rest of the US.', v: { type: 'tax', rows: [['Manhattan', 'Same day'], ['Five boroughs', 'Next day'], ['Rest of US', '2–5 days']] } },
      { ic: 'back', t: 'Fashion-ready tax rules', p: 'New York doesn’t charge state sales tax on clothing and footwear under $110 an item. We set product tax codes so checkout charges the right amount.', v: { type: 'ret', n: '$110', label: 'NY clothing threshold' } },
      { ic: 'pen', t: 'Built for fashion and beauty', p: 'The features NYC fashion, beauty and DTC brands ask for most.', v: { type: 'en', items: ['Size guides and fit notes', 'Drops and launches', 'Wholesale for boutiques'] } },
      { ic: 'shield', t: 'Email and SMS consent', p: 'Clear opt-in for marketing texts under the TCPA, and email sign-up that keeps your list clean.', v: { type: 'ck', items: ['Order updates', 'Email offers', 'SMS offers'] } },
    ],
  },
  areas: {
    label: 'Across New York', t1: 'Shopify experts, ', t2: 'all five boroughs and beyond',
    lead: 'We work remotely with brands across New York City and the tri-state area, with calls booked in Eastern time.',
    list: [
      ['Manhattan', 'Fashion houses, beauty and DTC headquarters.', 'Shopify agency NYC'],
      ['Brooklyn', 'Independent makers, food and lifestyle brands.', 'Shopify developer Brooklyn'],
      ['Queens', 'Growing product brands and wholesalers.', 'Shopify experts New York'],
      ['Jersey City', 'Retail and B2B brands across the Hudson.', 'Shopify developer NJ'],
      ['Long Island', 'Family brands and specialty retail.', 'Shopify web design New York'],
    ],
  },
  services: [
    ['store-design-development', 'Shopify web design & development', 'A custom store built around your brand and US buyers.', 'pen', true],
    ['seo', 'Shopify SEO agency', 'Rank on Google and show up in AI answers.', 'up'],
    ['shopify-plus', 'Shopify Plus agency', 'Plus builds, checkout and automation.', 'plus'],
    ['hire-shopify-developer', 'Hire a Shopify developer', 'Fixed scope, hourly or dedicated.', 'wrench', true],
    ['b2b', 'Shopify B2B & wholesale', 'Wholesale for boutiques and stockists.', 'b2b'],
    ['conversion-rate-optimization', 'Shopify CRO', 'More sales from the same traffic.', 'funnel'],
    ['apps-integrations', 'ERP & app integrations', 'NetSuite, 3PLs and custom apps.', 'refresh', true],
    ['migrations', 'Migrate to Shopify', 'From WooCommerce, Magento or BigCommerce, SEO intact.', 'swap', true],
  ],
  fit: {
    yes: ['You are a New York brand on Shopify or moving to it', 'You sell fashion, beauty or DTC products nationwide', 'You want design, development and SEO from one team'],
    no: ['You need someone in your office every day', 'You aren’t using or planning to use Shopify', 'You only want the cheapest quote'],
  },
  goals: ['New store', 'Redesign', 'Shopify SEO', 'Shopify Plus', 'CRO'],
  faq: [
    ['Are you a Shopify agency in New York?', 'We work remotely with New York brands across Manhattan, Brooklyn, Queens, New Jersey and Long Island, with calls in Eastern time. We don’t have a NYC office, so you get senior Shopify developers without NYC agency overheads.'],
    ['What does a Shopify agency in New York do?', 'It designs, builds and grows Shopify stores: web design, theme development, apps, Shopify SEO, CRO and support. BUILDAZE covers all of it, from the first design to growth after launch.'],
    ['How much does a Shopify agency in NYC cost?', 'It depends on the work: size, complexity and time. We prefer fixed-scope quotes so you know the cost before we start, and we also work hourly. Terms apply. Every enquiry can start with 3 free fixes.'],
    ['Can you hire out a Shopify developer for our NYC team?', 'Yes. You can hire a Shopify developer from us for a fixed project, by the hour, or as a dedicated developer working with your team in Eastern time.'],
    ['How does sales tax work on Shopify in New York?', 'Shopify calculates sales tax from the shipping address, including New York City’s combined rate. Clothing and footwear under $110 an item are exempt from New York State tax, so we set product tax codes to match. Your accountant confirms where you need to collect.'],
    ['Do you build Shopify Plus stores for New York brands?', 'Yes. We build and improve Shopify Plus stores, including checkout extensions, Shopify Functions, B2B wholesale and Flow automation.'],
    ['Are you a Shopify SEO agency?', 'Yes. Shopify SEO is one of our core services: technical fixes, collection structure, product content, speed and visibility in AI answers like ChatGPT.'],
    ['Can you help us sell outside New York?', 'Yes. Stores ship nationwide with the right tax setup per state, and we can add Canada, the UK or Europe as Shopify Markets from the same store.'],
  ],
};

export default function Page() {
  return <UsCity cfg={cfg} />;
}

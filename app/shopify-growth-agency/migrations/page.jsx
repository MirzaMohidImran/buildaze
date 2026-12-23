import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpCart, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';
import { SpSymptoms } from '@/components/svc/shop/ShopClient';

const SLUG = 'migrations';
const NAME = 'Shopify migration service';
const DESC = 'Migrate to Shopify from WooCommerce, Magento, BigCommerce, Wix or Squarespace. Products, customers, orders, redirects and SEO moved safely.';

export const metadata = {
  title: 'Shopify Migration Service: Move to Shopify Safely | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify Migration Service | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['How long does a migration to Shopify take?', 'A small store with a simple catalogue can move in 3 to 4 weeks. Larger catalogues, custom features or many integrations take 6 to 12 weeks. You get a dated plan after the data review.'],
  ['Will I lose my Google rankings when I migrate?', 'Rankings can move a little during any migration. We protect them by mapping every old URL to its new one with 301 redirects, keeping page content and meta data, and checking Search Console after launch.'],
  ['Can you move customer passwords?', 'No platform can move passwords, because they are encrypted. We import customer accounts and set up an account activation email so customers can set a new password easily.'],
  ['Which platforms can you migrate from?', 'WooCommerce, Magento and Adobe Commerce, BigCommerce, Wix, Squarespace, PrestaShop, OpenCart and custom-built stores. Shopify to Shopify Plus too.'],
  ['Will my store go down during the move?', 'No. The new Shopify store is built and tested on its own while the old one keeps selling. We switch the domain at a quiet hour and do a final sync of recent orders.'],
  ['How much does a Shopify migration cost?', 'It depends on catalogue size, data history, custom features and integrations. We quote after a free data review. Fixed scope is preferred. Terms apply.'],
];

const DATA = [
  ['Products & variants', 'Titles, descriptions, options, SKUs, prices, images', 'Moved'],
  ['Collections & categories', 'Rebuilt as Shopify collections with rules', 'Moved'],
  ['Customers', 'Accounts, addresses, tags, marketing consent', 'Moved'],
  ['Order history', 'Past orders for reports and customer accounts', 'Moved'],
  ['Reviews', 'Exported and imported to your review app', 'Moved'],
  ['Blog & pages', 'Content, images and meta data', 'Moved'],
  ['URLs & SEO', 'Every old URL redirected with a 301', 'Mapped'],
  ['Passwords', 'Encrypted, so not movable on any platform', 'Reset email'],
];

const SYMPTOMS = [
  { q: 'We’re on WooCommerce and it keeps breaking', fix: 'WooCommerce to Shopify', why: 'Plugins, hosting and updates replaced by one stable platform. Products, customers and orders come with you.', signs: ['Plugin conflicts', 'Hosting costs', 'Security updates'] },
  { q: 'Magento is too costly to run', fix: 'Magento to Shopify', why: 'Lower running costs and faster changes. Complex catalogues and B2B are planned before the move.', signs: ['High dev costs', 'Slow releases', 'Version upgrades'] },
  { q: 'We’ve outgrown Wix or Squarespace', fix: 'Wix or Squarespace to Shopify', why: 'Real ecommerce features, apps and checkout options, with your content and SEO carried across.', signs: ['Limited features', 'Few payment options', 'Growing catalogue'] },
  { q: 'We’re on Shopify but need Plus', fix: 'Shopify to Shopify Plus', why: 'Same store, upgraded plan. We set up checkout extensions, B2B or expansion stores after the switch.', signs: ['Checkout limits', 'Wholesale', 'Several regions'], href: spHref('shopify-plus'), cta: 'See Shopify Plus' },
];

function Stage() {
  const pkts = [['Products', 18, 0], ['Customers', 48, 1.2], ['Orders', 78, 2.4], ['Redirects', 33, .6], ['Reviews', 63, 1.8]];
  return (
    <div className="sp-mig">
      <div className="sp-mig__box sp-mig__box--old">
        <span className="mono">From</span>
        <b>Old store</b>
        <div className="sp-mig__plat">
          {['WooCommerce', 'Magento', 'BigCommerce', 'Wix'].map((p, i) => <span key={p} style={{ '--d': `${i * 1.5}s` }}>{p}</span>)}
        </div>
      </div>
      <div className="sp-mig__pipe">
        {[18, 33, 48, 63, 78].map((y) => <span key={y} className="sp-mig__lane" style={{ '--y': `${y}%` }}></span>)}
        {pkts.map(([t, y, d]) => <span key={t} className="sp-mig__pkt" style={{ '--y': `${y}%`, '--d': `${d}s` }}>{t}</span>)}
        <span className="sp-mig__check">Checked at every step</span>
      </div>
      <div className="sp-mig__box sp-mig__box--new">
        <span className="mono">To</span>
        <b>Shopify</b>
        <div className="sp-mig__tally">
          <div><span>Products</span><span>✓</span></div>
          <div><span>Customers</span><span>✓</span></div>
          <div><span>Orders</span><span>✓</span></div>
          <div><span>301 redirects</span><span>✓</span></div>
        </div>
      </div>
      <div className="sp-float sp-float--a"><span className="mono">Downtime</span>None</div>
      <div className="sp-float sp-float--orange sp-float--b"><span className="mono">SEO</span>Every URL mapped</div>
    </div>
  );
}

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero secondaryHref="/work#shopify"
        name="Migrations"
        kicker="Replatforming to Shopify"
        title={<>{'Move to Shopify. '}<span className="it">Keep everything.</span></>}
        lead="Migrations from WooCommerce, Magento, BigCommerce, Wix and Squarespace. Products, customers, orders and every URL moved with a tested plan, while your old store keeps selling."
        stage={<Stage />}
        chips={['WooCommerce', 'Magento', 'BigCommerce', 'Wix', 'Squarespace']}
      />

      <SpAnswer
        q="How do you migrate a store to Shopify?"
        a="A Shopify migration moves your products, customers, orders and content from another platform into Shopify, then redirects every old URL so rankings carry over. BUILDAZE reviews your data, builds and tests the new store separately, runs a final sync and switches the domain at a quiet hour."
        facts={[['0', 'Planned downtime'], ['301', 'Redirect for every old URL'], ['3–12 wks', 'Typical timeline']]}
      />

      <SpSymptoms n="01" label="Where are you coming from?" title={<>{'Pick your '}<span className="it">old platform</span></>} items={SYMPTOMS} />

      {/* Signature: data manifest. */}
      <section className="section wrap">
        <SpHead n="02" label="The moving list" title={<>{'What moves, '}<span className="it">and how</span></>} lead="Every migration starts with this manifest, filled in for your store and signed off before anything moves." />
        <div className="sp-manifest" data-reveal="">
          <div className="sp-manifest__hd mono"><span>Item</span><span>What’s included</span><span>Status</span></div>
          {DATA.map(([t, p, st], i) => (
            <div key={t} className="sp-manifest__row" style={{ '--i': i }}>
              <b>{t}</b><span>{p}</span><span className={`sp-manifest__st mono${st === 'Moved' ? '' : ' sp-manifest__st--alt'}`}>{st}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SEO protection. */}
      <section className="section wrap">
        <div className="sp-seoprot" data-reveal="">
          <div>
            <span className="sp-kick mono"><b>03</b>SEO protection</span>
            <h2 className="sp-h2">{'Your rankings '}<span className="it">come with you</span></h2>
          </div>
          <ol>
            {['Crawl the old store and list every indexed URL', 'Map each one to its new Shopify URL', 'Keep titles, meta descriptions and content', 'Set up 301 redirects before launch', 'Submit the new sitemap in Search Console', 'Watch errors and rankings for 30 days'].map((t, i) => (
              <li key={t}><span className="mono">{String(i + 1).padStart(2, '0')}</span>{t}</li>
            ))}
          </ol>
        </div>
      </section>

      <SpCheckout
        n="04"
        title={<>{'Six weeks, '}<span className="it">give or take</span></>}
        lead="A typical mid-size migration. Your old store keeps selling until the final switch."
        steps={[
          ['Data review', 'Week 1', 'Catalogue, customers, apps and integrations audited.'],
          ['Plan', 'Week 1–2', 'Manifest, URL map, design and app choices signed off.'],
          ['Build', 'Week 2–5', 'Shopify store built and data imported in test runs.'],
          ['Test', 'Week 5', 'Orders, payments, redirects and emails tested end to end.'],
          ['Switch', 'Week 6', 'Final sync, domain switch at a quiet hour, 30 days support.'],
        ]}
      />

      <SpReceipts n="05" title={<>{'Built on '}<span className="it">real work</span></>} pick={['stores', 'speed', 'cart']} />

      <SpCart
        n="06"
        name="Migration"
        title={<>{'Your migration, '}<span className="it">itemised</span></>}
        items={[
          ['Data and app review', 'What you have, what moves and what gets replaced.'],
          ['Data migration', 'Products, customers, orders, reviews and content.'],
          ['Theme design or setup', 'A new design, or your current look rebuilt on Shopify.'],
          ['Apps and integrations', 'Payments, shipping, email, ERP or 3PL connected.'],
          ['URL map and 301 redirects', 'Every old URL pointed to its new home.'],
          ['Testing and launch', 'End-to-end order tests and a planned domain switch.'],
          ['30 days of support', 'Fixes, checks and Search Console monitoring.'],
        ]}
      />

      <SpFit
        n="07"
        yes={['You are on WooCommerce, Magento, BigCommerce, Wix or Squarespace', 'Your store has real sales and SEO to protect', 'You want lower running costs and fewer breakages']}
        no={['You only have a handful of products (see Store setup)', 'You need to launch in days, not weeks', 'You want to keep a heavily custom back end as is']}
      />

      <SpFaq n="08" title={<>{'Migration '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="09" platform title={<>{'Get a free '}<span className="it">data review</span></>} lead="Tell us your current platform and store size. We reply within 2 working hours." goals={['WooCommerce', 'Magento', 'BigCommerce', 'Wix / Squarespace', 'Other']} />

      <SpRelated current={SLUG} n="10" pick={['store-design-development', 'seo', 'shopify-plus', 'apps-integrations']} />

      <SpClose title={<>{'Ready to '}<span className="it">make the move?</span></>} line="Send your current store link. We’ll tell you what moves and how long it takes." />
      <SpSticky />
    </SvcPage>
  );
}

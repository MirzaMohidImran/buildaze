import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpCart, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'dropshipping-store';
const NAME = 'Shopify dropshipping store development';
const DESC = 'Shopify dropshipping store development: a branded store connected to your suppliers, with policies and tracking set up, plus a plain guide.';

export const metadata = {
  title: 'Shopify Dropshipping Store Development & Guide | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify Dropshipping Store | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['What is Shopify dropshipping?', 'Dropshipping is a way of selling where you don’t hold stock. A customer orders on your Shopify store, the order goes to your supplier, and the supplier ships it directly to the customer. You earn the difference between your price and the supplier’s cost.'],
  ['Is Shopify dropshipping still worth it?', 'It can be, with the right products, honest delivery times and a store that looks like a real brand. Generic stores with long shipping and copied product pages struggle. We won’t promise income, but we will build the store properly.'],
  ['Which suppliers can you connect?', 'We connect supplier apps from the Shopify App Store and private suppliers that send stock and order data. The right choice depends on your products, markets and delivery times.'],
  ['Do you find winning products?', 'No. We don’t sell product research or income promises. We build the store, connect suppliers and set up pages, policies and tracking so you can test products properly.'],
  ['Can a dropshipping store grow into a brand?', 'Yes. Many brands start by dropshipping, then move to their own stock or private label. We build the store so that move is easy.'],
];

function Stage() {
  return (
    <div className="sp-ds">
      <div className="sp-ds__node"><span className="mono">Supplier</span><b>Stock + shipping</b></div>
      <div className="sp-ds__belt" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} style={{ '--i': i }}></i>)}</div>
      <div className="sp-ds__store">
        <div className="sp-ds__img"><img src="/assets/img/shopify/p11-desktop.jpg" alt="" width="1440" height="900" /></div>
        <div className="sp-ds__meta"><span className="mono">Your brand</span><b>Order #1042</b><span className="sp-ds__st mono">Sent to supplier</span></div>
      </div>
      <div className="sp-ds__belt sp-ds__belt--b" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} style={{ '--i': i }}></i>)}</div>
      <div className="sp-ds__node sp-ds__node--c"><span className="mono">Customer</span><b>Tracking emailed</b></div>
      <div className="sp-float sp-float--lime sp-float--a"><span className="mono">Stock</span>Synced</div>
    </div>
  );
}

const GUIDE = [
  ['Pick a niche and products', 'Choose products you can describe well, with suppliers that ship to your market in a reasonable time.'],
  ['Build a store that looks like a brand', 'A clear name, real product photos, honest delivery times and proper policies.'],
  ['Connect your supplier', 'A supplier app or private supplier syncs products and stock, and receives your orders automatically.'],
  ['Price for profit', 'Supplier cost, shipping, payment fees, ads and returns all come out of each sale. Price for all of them.'],
  ['Drive and test traffic', 'Run small tests with ads, email or content, and keep the products that sell.'],
];

const RISKS = [
  ['Long delivery times', 'Show real delivery estimates on product pages and choose suppliers close to your buyers.'],
  ['Thin margins', 'Work out profit per order before you launch, including ad cost.'],
  ['Copied product pages', 'Write your own descriptions and use your own photos where you can.'],
  ['Supplier stock-outs', 'Sync stock automatically and keep a backup supplier for best sellers.'],
];

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero secondaryHref="/work#shopify"
        name="Dropshipping store"
        kicker="Shopify dropshipping stores"
        title={<>{'Dropshipping that '}<span className="it">looks like a brand.</span></>}
        lead="Shopify dropshipping store development, done properly. A branded store connected to your suppliers, with honest delivery times, real policies and tracking from day one. No income promises."
        stage={<Stage />}
        chips={['Supplier apps', 'Branded store', 'Auto order routing', 'Tracking']}
        tone="orange"
      />

      <SpAnswer
        q="How does Shopify dropshipping work?"
        a="With Shopify dropshipping, you sell products you don’t stock. A customer orders on your store, the order is sent to your supplier through an app, and the supplier ships it to the customer. BUILDAZE builds the branded store and connects suppliers, so orders flow automatically."
        facts={[['0', 'Stock you hold'], ['Auto', 'Orders sent to supplier'], ['Honest', 'No income promises']]}
      />

      {/* Signature: plain-English guide (targets the informational search). */}
      <section className="section wrap" id="guide">
        <SpHead n="01" label="Short guide" title={<>{'Shopify dropshipping '}<span className="it">in five steps</span></>} lead="What it actually takes, in plain words. We build steps 2 and 3 for you, and set you up for the rest." />
        <ol className="sp-guide">
          {GUIDE.map(([t, p], i) => (
            <li key={t} data-reveal="" style={{ '--d': `${i * 0.06}s` }} className={i === 1 || i === 2 ? 'is-us' : ''}>
              <span className="sp-guide__n">{i + 1}</span>
              <div><b>{t}</b><p>{p}</p></div>
              {(i === 1 || i === 2) && <span className="sp-guide__tag mono">We build this</span>}
            </li>
          ))}
        </ol>
      </section>

      <section className="section wrap">
        <SpHead n="02" label="Risks, honestly" title={<>{'What sinks '}<span className="it">dropshipping stores</span></>} lead="And how we set your store up to avoid each one." />
        <div className="sp-risk">
          {RISKS.map(([t, p], i) => (
            <div key={t} className="sp-risk__c" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
              <span className="sp-risk__x mono">Risk</span><b>{t}</b>
              <span className="sp-risk__fix mono">Fix</span><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <SpCheckout
        n="03"
        title={<>{'From idea to '}<span className="it">first order</span></>}
        steps={[
          ['Plan', 'Week 1', 'Niche, suppliers, markets and pricing checked.'],
          ['Brand', 'Week 1', 'Name, logo use, colours and tone set.'],
          ['Build', 'Week 2', 'Store, product pages and policies.'],
          ['Connect', 'Week 2', 'Supplier app, stock sync and order routing.'],
          ['Launch', 'Week 3', 'Test order, tracking and handover.'],
        ]}
      />

      <SpCart
        n="04"
        title={<>{'Your dropshipping store, '}<span className="it">itemised</span></>}
        name="Dropshipping store"
        items={[
          ['Branded Shopify store', 'Theme set up to look like a real brand.'],
          ['Supplier connection', 'Products, stock and orders synced.'],
          ['Product pages', 'Rewritten descriptions and delivery times.'],
          ['Policies + trust', 'Shipping, returns, contact and FAQ.'],
          ['Tracking setup', 'GA4 and ad pixels tested.'],
          ['Handover', 'Walkthrough and 30 days of support.'],
        ]}
      />

      <SpFit
        n="05"
        yes={['You want to test products without holding stock', 'You want a store that looks like a brand', 'You plan to grow into your own products later']}
        no={['You want guaranteed income or “winning products”', 'You hold your own stock (see Store setup)', 'You need a large custom catalogue (see Store design)']}
      />

      <SpFaq n="06" title={<>{'Dropshipping '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="07" title={<>{'Start your '}<span className="it">store</span></>} lead="Tell us your niche and market. We reply within 2 working hours." goals={['New dropshipping store', 'Fix my current store', 'Move to own stock', 'Not sure']} />

      <SpRelated current={SLUG} n="08" pick={['store-setup', 'conversion-rate-optimization', 'performance', 'seo']} />

      <SpClose title={<>{'Build it like '}<span className="it">a real brand.</span></>} line="Because that’s what lasts." />
      <SpSticky />
    </SvcPage>
  );
}

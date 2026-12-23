import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpCart, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'b2b';
const NAME = 'Shopify B2B & wholesale development';
const DESC = 'Shopify B2B and wholesale store setup by BUILDAZE: company accounts, price lists, quantity breaks, net terms and quick order forms, on Shopify or Shopify Plus.';

export const metadata = {
  title: 'Shopify B2B & Wholesale Store Development | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify B2B & Wholesale | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['Can Shopify do B2B?', 'Yes. Shopify has built-in B2B features: company accounts with locations, catalogs with their own prices, quantity rules and price breaks, net payment terms, draft orders and a quick order list. We set them up and design the buying experience around them.'],
  ['Do I need Shopify Plus for B2B?', 'Not always. Basic, Grow and Advanced plans include the core B2B features, with up to 3 active catalogs. Plus adds unlimited catalogs, company-specific catalogs, deposits and partial payments. We help you choose based on how many price lists and buyer types you have.'],
  ['Can B2B and retail run in one store?', 'Yes. One store can serve both. Wholesale buyers log in and see their own prices, terms and products, while retail shoppers see the normal store.'],
  ['Can wholesale buyers pay on terms?', 'Yes. Shopify supports net terms such as Net 30, with payment reminders, and buyers can also pay by card or, in the US, by ACH.'],
  ['Can you connect B2B orders to our ERP?', 'Yes. We sync companies, price lists, stock and orders with your ERP so your team doesn’t re-key wholesale orders.'],
  ['Do you set up Shopify B2B and wholesale for US distributors?', 'Yes. We set up Shopify B2B for US wholesalers and distributors, with company accounts, price lists, net terms and tax-exempt customers handled correctly.'],
];

/* Hero stage: one product, retail vs a logged-in company buyer. */
function Stage() {
  const rows = [['1–11', '—'], ['12–47', '−10%'], ['48+', '−18%']];
  return (
    <div className="sp-b2">
      <div className="sp-b2__card">
        <div className="sp-b2__img"><img src="/assets/img/shopify/p05-desktop.jpg" alt="" width="1440" height="900" /></div>
        <div className="sp-b2__info">
          <div className="sp-b2__who mono"><span className="sp-b2__r">Retail shopper</span><span className="sp-b2__w">Company · Net 30</span></div>
          <b className="sp-b2__t">Product, case of 12</b>
          <div className="sp-b2__price"><span className="sp-b2__r">Retail price</span><span className="sp-b2__w">Your trade price</span></div>
          <ul className="sp-b2__tiers mono">
            {rows.map(([q, d]) => <li key={q}><span>{q} units</span><span>{d}</span></li>)}
          </ul>
          <div className="sp-b2__btn"><span className="sp-b2__r">Add to cart</span><span className="sp-b2__w">Add 48 · Pay on terms</span></div>
        </div>
      </div>
      <div className="sp-float sp-float--lime sp-float--a"><span className="mono">Catalog</span>Trade price list</div>
      <div className="sp-float sp-float--dark sp-float--b"><span className="mono">PO</span>Number attached</div>
    </div>
  );
}

/* Signature: the wholesale buyer’s journey as an order pad. */
const PAD = [
  ['Logs in', 'Company account with locations and buyer roles.'],
  ['Sees their catalog', 'Their products and their prices only.'],
  ['Orders by SKU', 'Quick order list, quantity rules and price breaks.'],
  ['Adds a PO', 'PO number and delivery location on the order.'],
  ['Pays on terms', 'Net terms with automatic reminders, or card.'],
  ['Reorders', 'One click from past orders next month.'],
];

const PLANS = [
  ['Company accounts + locations', true, true],
  ['Quantity rules + price breaks', true, true],
  ['Net terms, PO numbers, draft orders', true, true],
  ['Quick order list + reorders', true, true],
  ['Active B2B catalogs', 'Up to 3', 'Unlimited'],
  ['Catalogs per company or location', false, true],
  ['Deposits + partial payments', false, true],
];

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero secondaryHref="/work#shopify"
        name="B2B & wholesale"
        kicker="Shopify B2B + wholesale"
        title={<>{'Wholesale, '}<span className="it">without the phone calls.</span></>}
        lead="Shopify B2B and wholesale stores with company accounts, trade price lists, quantity breaks and net terms. Your buyers order themselves, in the same store as your retail shoppers or a separate one."
        stage={<Stage />}
        chips={['Company accounts', 'Price lists', 'Net terms', 'Quick order']}
      />

      <SpAnswer
        q="Can you do B2B on Shopify?"
        a="Yes. Shopify includes B2B features on Basic, Grow, Advanced and Plus plans: company accounts, catalogs with their own prices, quantity breaks, net terms and quick ordering. Plus adds unlimited and company-specific catalogs. BUILDAZE sets these up and builds the buyer experience around them."
        facts={[['All plans', 'Core B2B features'], ['Net 30', 'Payment terms built in'], ['1 store', 'Retail + wholesale together']]}
      />

      <section className="section wrap">
        <SpHead n="01" label="Buyer journey" title={<>{'How a trade buyer '}<span className="it">orders</span></>} lead="Six steps your wholesale customers take without emailing your team. Each one is a Shopify B2B feature we configure and design." />
        <ol className="sp-pad">
          {PAD.map(([t, p], i) => (
            <li key={t} data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
              <span className="sp-pad__n mono">{String(i + 1).padStart(2, '0')}</span>
              <span className="sp-pad__box" aria-hidden="true"></span>
              <div><b>{t}</b><p>{p}</p></div>
            </li>
          ))}
        </ol>
      </section>

      {/* Plan check, from Shopify Help Center (B2B features by plan). */}
      <section className="section wrap">
        <SpHead n="02" label="Plan check" title={<>{'Shopify or '}<span className="it">Shopify Plus?</span></>} lead="What each plan includes for B2B, from Shopify’s help docs. Many wholesale stores don’t need Plus." center />
        <div className="sp-vs sp-vs--plan" data-reveal="">
          <div className="sp-vs__row sp-vs__row--hd mono"><span>Feature</span><span>Basic · Grow · Advanced</span><span>Plus</span></div>
          {PLANS.map(([k, a, b]) => (
            <div key={k} className="sp-vs__row">
              <b>{k}</b>
              <span>{a === true ? '✓ Included' : a === false ? '—' : a}</span>
              <span>{b === true ? '✓ Included' : b}</span>
            </div>
          ))}
        </div>
        <p className="sp-vs__src mono">Source: Shopify Help Center, B2B features by plan. Checked Dec 2026.</p>
      </section>

      <SpCheckout
        n="03"
        title={<>{'From price list to '}<span className="it">first order</span></>}
        steps={[
          ['Map', 'Week 1', 'Buyer types, price lists, terms and rules.'],
          ['Configure', 'Weeks 2–3', 'Companies, catalogs, quantity rules, terms.'],
          ['Design', 'Weeks 2–4', 'Trade login, quick order and account pages.'],
          ['Connect', 'Weeks 3–5', 'ERP and stock sync if you need it.'],
          ['Onboard', 'Launch', 'Buyers invited, team trained.'],
        ]}
      />

      <SpReceipts n="04" title={<>{'Built for '}<span className="it">real catalogs</span></>} pick={['cart', 'stores', 'speed']} />

      <SpCart
        n="05"
        title={<>{'Your B2B store, '}<span className="it">itemised</span></>}
        name="B2B setup"
        items={[
          ['B2B plan check', 'Plus or not, decided on your numbers.'],
          ['Companies + catalogs', 'Accounts, locations and price lists set up.'],
          ['Ordering rules', 'Minimums, increments and price breaks.'],
          ['Trade buyer pages', 'Login, quick order and account area.'],
          ['ERP sync (optional)', 'Prices, stock and orders kept in step.'],
          ['Team training', 'How to add buyers and manage terms.'],
        ]}
      />

      <SpFit
        n="06"
        yes={['Wholesale orders come by email, phone or spreadsheet', 'Different buyers need different prices', 'You want retail and trade in one place']}
        no={['You only sell retail', 'You need a full procurement portal with RFQs (we’ll advise)', 'You haven’t set trade prices yet']}
      />

      <SpFaq n="07" title={<>{'B2B '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="08" title={<>{'Plan your '}<span className="it">wholesale store</span></>} lead="Tell us about your buyers and price lists. We reply within 2 working hours." goals={['B2B in my store', 'Separate wholesale store', 'ERP sync', 'Not sure']} />

      <SpRelated current={SLUG} n="09" pick={['shopify-plus', 'apps-integrations', 'international-markets', 'migrations']} />

      <SpClose title={<>{'Let trade buyers '}<span className="it">order themselves.</span></>} line="Tell us how you sell wholesale today." />
      <SpSticky />
    </SvcPage>
  );
}

import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpCart, SpFit,
  SpWork, SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'shopify-plus';
const NAME = 'Shopify Plus agency';
const DESC = 'Shopify Plus agency for high-volume stores: checkout extensibility, Shopify Functions, B2B, expansion stores and Flow automation.';

export const metadata = {
  title: 'Shopify Plus Agency: Development & Experts | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify Plus Agency | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['What is the difference between Shopify and Shopify Plus?', 'Shopify Plus is Shopify’s plan for high-volume and complex brands. It adds checkout customization through checkout extensibility, B2B features, expansion stores, Launchpad for scheduled sales, more staff accounts and priority support.'],
  ['When should a store move to Shopify Plus?', 'Usually when checkout needs custom logic, you sell wholesale and retail together, you run several regional stores, or plan fees on your volume make Plus the cheaper option. We check this with your numbers before recommending it.'],
  ['Can you upgrade our store from Shopify to Shopify Plus?', 'Yes. The upgrade keeps your store, products and orders. We then set up the Plus features you need, such as checkout extensions, B2B or expansion stores.'],
  ['Do you work with checkout extensibility?', 'Yes. We build checkout UI extensions and Shopify Functions for discounts, delivery and payment rules, which replaced checkout.liquid customizations.'],
  ['Do you build Shopify Plus B2B stores?', 'Yes. Company accounts, price lists, payment terms and quantity rules, on the same store as retail or as a separate one. See our B2B & wholesale page for detail.'],
  ['How is a Shopify Plus project priced?', 'Each project is quoted to scope after a review: number of stores, custom features, integrations and timeline. Fixed scope is preferred; hourly retainers are available. Terms apply.'],
  ['Do you work with US Shopify Plus brands?', 'Yes. The US is our main market. We build and improve Shopify Plus stores for US brands, including checkout extensions, Functions, B2B and Flow, with calls in your time zone.'],
];

const PLUS = [
  ['Checkout extensibility', 'Custom fields, upsells, trust blocks and branding inside checkout, built as upgrade-safe extensions.'],
  ['Shopify Functions', 'Your own rules for discounts, shipping and payment methods, running inside Shopify.'],
  ['B2B on Shopify', 'Company accounts, price lists, net terms and quantity rules for wholesale buyers.'],
  ['Expansion stores', 'Separate stores per region or brand, each with its own currency, language and catalogue.'],
  ['Launchpad', 'Schedule product drops, theme changes and price updates for big sale events.'],
  ['Flow automation', 'Tag customers, route orders, alert teams and sync tools without manual work.'],
];

function Wave() {
  // Calm baseline with one flash-sale spike, drawn twice for a seamless loop.
  const one = (o) => `C${o + 40} 150 ${o + 60} 140 ${o + 90} 142 S${o + 140} 150 ${o + 170} 146 S${o + 210} 60 ${o + 240} 40 S${o + 280} 120 ${o + 300} 138 S${o + 360} 150 ${o + 400} 150`;
  const line = `M0 150 ${one(0)} ${one(400)}`;
  return (
    <svg viewBox="0 0 800 210" preserveAspectRatio="none">
      <defs><linearGradient id="spPlusG" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#c8f542" stopOpacity=".45" /><stop offset="1" stopColor="#c8f542" stopOpacity="0" /></linearGradient></defs>
      <path d={`${line} L800 210 L0 210 Z`} fill="url(#spPlusG)" />
      <path d={line} fill="none" stroke="#c8f542" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Stage() {
  return (
    <div className="sp-plus">
      <div className="sp-plus__card sp-plus__big">
        <div className="sp-plus__lab mono"><span>Orders per minute · sample</span><em>Flash sale</em></div>
        <div className="sp-plus__wave"><Wave /><span className="sp-plus__surge">Traffic spike</span></div>
        <div className="sp-plus__count">Peak<small>Store stays up, checkout stays fast</small></div>
      </div>
      <div className="sp-plus__card sp-plus__gauge">
        <div className="sp-plus__lab mono"><span>Checkout</span></div>
        <b>Steady</b>
        <div className="sp-plus__meter"><i></i></div>
      </div>
      <div className="sp-plus__card">
        <ul className="sp-plus__list">
          <li><span>Checkout extensions</span><span>On</span></li>
          <li><span>B2B price lists</span><span>On</span></li>
          <li><span>Expansion stores</span><span>3</span></li>
          <li><span>Flow automations</span><span>Live</span></li>
        </ul>
      </div>
      <div className="sp-float sp-float--lime sp-float--a"><span className="mono">Plan</span>Shopify Plus</div>
      <div className="sp-float sp-float--b"><span className="mono">Launchpad</span>Sale scheduled</div>
    </div>
  );
}

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero
        name="Shopify Plus"
        kicker="Shopify Plus development + strategy"
        title={<>{'Shopify Plus, '}<span className="it">done properly.</span></>}
        lead="For brands that have outgrown standard Shopify. We build checkout extensions, Shopify Functions, B2B, expansion stores and automation, and only recommend Plus when your numbers say it pays off."
        stage={<Stage />}
        chips={['Checkout extensibility', 'Functions', 'B2B', 'Expansion stores', 'Flow']}
      />

      <SpAnswer
        q="What does a Shopify Plus agency do?"
        a="A Shopify Plus agency builds and runs stores on Shopify’s enterprise plan. BUILDAZE plans the move to Plus, builds checkout extensions and Shopify Functions, sets up B2B and expansion stores, connects ERP and other systems, and automates operations with Flow."
        facts={[['6', 'Plus features we build with'], ['1 team', 'Design, dev and CRO'], ['Remote', 'US, UK, AU, UAE, Asia']]}
      />

      {/* Signature: what Plus unlocks, as a control panel. */}
      <section className="section wrap">
        <SpHead n="01" label="What Plus unlocks" title={<>{'Six switches '}<span className="it">we flip</span></>} lead="These are the Plus features that change results. We set up the ones your store needs, not all of them." />
        <div className="sp-switch">
          {PLUS.map(([t, p], i) => (
            <div key={t} className="sp-switch__c" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
              <span className="sp-switch__t" aria-hidden="true"><i></i></span>
              <b>{t}</b>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Do you need Plus? quick test */}
      <section className="section wrap">
        <div className="sp-need" data-reveal="">
          <div>
            <span className="sp-kick mono"><b>02</b>Honest check</span>
            <h2 className="sp-h2">{'Do you actually '}<span className="it">need Plus?</span></h2>
            <p className="sp-lead">Many stores don’t. If two or more of these are true, Plus is worth a serious look.</p>
          </div>
          <ul>
            {['Checkout needs custom fields, logic or upsells', 'You sell wholesale and retail', 'You run, or plan, stores for several regions', 'Flash sales or drops bring big traffic spikes', 'Your team spends hours on manual order tasks', 'Your sales volume makes Plus fees cheaper than standard plans'].map((t, i) => (
              <li key={t} style={{ '--i': i }}><span className="mono">{String(i + 1).padStart(2, '0')}</span>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <SpCheckout
        n="03"
        title={<>{'Moving to Plus, '}<span className="it">step by step</span></>}
        lead="Upgrades keep your store, products and orders. The work is in using Plus properly."
        steps={[
          ['Fit check', 'Week 1', 'Numbers, needs and cost compared. A clear yes or no.'],
          ['Plan', 'Week 1–2', 'Which Plus features, which integrations, in what order.'],
          ['Build', 'Week 2–8', 'Checkout extensions, Functions, B2B, stores and Flow on staging.'],
          ['Launch', 'Planned day', 'Switched on at a quiet hour, monitored closely.'],
          ['Grow', 'Ongoing', 'CRO, tests and new features on a monthly plan.'],
        ]}
      />

      <SpReceipts n="04" title={<>{'Built to '}<span className="it">perform</span></>} pick={['speed', 'cart', 'stores']} />

      <SpWork n="05" title={<>{'Brands we '}<span className="it">build for</span></>} ids={['p01', 'p05', 'n05', 'p09', 'p02', 'n03', 'p18', 'p12']} />

      <SpCart
        n="06"
        name="Shopify Plus"
        title={<>{'What a Plus project '}<span className="it">covers</span></>}
        lead="Scoped to your store. These are the usual items."
        items={[
          ['Plus fit and cost review', 'A clear answer on whether Plus pays off for you.'],
          ['Checkout extensions', 'Branding, fields, upsells and trust blocks in checkout.'],
          ['Shopify Functions', 'Custom discount, shipping and payment rules.'],
          ['B2B or expansion stores', 'Wholesale setup or regional stores, if needed.'],
          ['Integrations', 'ERP, CRM, 3PL and marketing tools connected.'],
          ['Flow automations', 'Order, customer and stock workflows automated.'],
          ['Launch and support', 'Planned go-live and 30 days of support.'],
        ]}
      />

      <SpFit
        n="07"
        yes={['You are already on Plus or close to it', 'You need checkout or B2B features standard Shopify lacks', 'You want one team for build, CRO and support']}
        no={['You are just starting out (see Store setup)', 'You only need a theme change', 'You want Plus because it sounds bigger']}
      />

      <SpFaq n="08" title={<>{'Shopify Plus '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="09" title={<>{'Talk to a '}<span className="it">Plus developer</span></>} lead="Tell us where the store is today. We reply within 2 working hours." goals={['Upgrade to Plus', 'Checkout', 'B2B', 'Expansion stores', 'Not sure']} />

      <SpRelated current={SLUG} n="10" pick={['b2b', 'headless', 'apps-integrations', 'international-markets']} />

      <SpClose title={<>{'Built for '}<span className="it">your next peak.</span></>} line="Tell us about the busiest day you expect this year." />
      <SpSticky />
    </SvcPage>
  );
}

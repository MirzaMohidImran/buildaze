import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpCart, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'apps-integrations';
const NAME = 'Shopify app development & integrations';
const DESC = 'Shopify integrations and custom app development: connect Shopify to your ERP, CRM, 3PL and marketing tools, or build the private app you need.';

export const metadata = {
  title: 'Shopify ERP Integration & Custom App Development | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify Integrations & Custom Apps | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['What is a Shopify integration?', 'A connection that moves data between Shopify and another system, such as an ERP, CRM, warehouse (3PL) or email tool. Orders, stock, customers and prices stay in sync without copying them by hand.'],
  ['Should I use an app from the App Store or build a custom one?', 'Use an existing app when it does the job well and the monthly cost makes sense. Build a custom app when no app fits your process, when several apps overlap, or when you need a connection to a system nobody else uses.'],
  ['Can you connect Shopify to our ERP?', 'Yes. We connect Shopify to ERPs through their APIs or through middleware, syncing orders, stock, prices and customers in the direction and frequency you need, with error alerts when a sync fails.'],
  ['Do custom apps slow down the store?', 'They should not. Most integration work runs in the background, outside the storefront. Where an app does show on the store, we use theme app extensions and keep scripts small.'],
  ['Who owns the custom app?', 'You do. The code and the app installation are yours, and we hand over documentation so any developer can maintain it.'],
  ['What happens when an integration fails?', 'Every sync we build logs its runs, retries failed ones, and alerts your team when something needs a person. Nothing fails silently.'],
  ['Do you build Shopify ERP integrations for US companies?', 'Yes. We connect Shopify to ERPs such as NetSuite, plus 3PLs, accounting and custom systems, for US companies, with calls in your time zone.'],
];

/* Hub-and-spoke integration map. Nodes are categories, not claimed clients. */
const NODES = [
  ['ERP', 'Orders · stock', 14, 18],
  ['CRM', 'Customers', 86, 18],
  ['3PL', 'Fulfilment', 90, 62],
  ['Email + SMS', 'Events', 50, 92],
  ['Reviews', 'Ratings', 10, 62],
];

function Stage() {
  return (
    <div className="sp-ig">
      <svg className="sp-ig__lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        {NODES.map(([t, , x, y], i) => (
          <g key={t}>
            <path id={`sp-ig-p${i}`} d={`M50 52 L${x} ${y}`} />
            <circle r="1.3" className={i % 2 ? 'sp-ig__pk sp-ig__pk--o' : 'sp-ig__pk'}>
              <animateMotion dur={`${2.4 + i * 0.35}s`} repeatCount="indefinite" keyPoints={i % 2 ? '0;1' : '1;0'} keyTimes="0;1" calcMode="linear">
                <mpath href={`#sp-ig-p${i}`} />
              </animateMotion>
            </circle>
          </g>
        ))}
      </svg>
      <div className="sp-ig__core">
        <span className="mono">Shopify</span>
        <b>Your store</b>
        <i aria-hidden="true"></i>
      </div>
      {NODES.map(([t, p, x, y], i) => (
        <div key={t} className="sp-ig__node" style={{ left: `${x}%`, top: `${y}%`, '--d': `${i * 0.12}s` }}>
          <b>{t}</b><span className="mono">{p}</span>
        </div>
      ))}
      <div className="sp-float sp-float--lime sp-float--a"><span className="mono">Last sync</span>OK · retried 0</div>
    </div>
  );
}

const FLOWS = [
  ['Orders', 'Shopify', 'ERP', 'Every new order, with tax, discounts and shipping.', 'Real time'],
  ['Stock levels', 'ERP / 3PL', 'Shopify', 'Available stock per location, so you never oversell.', 'Every few minutes'],
  ['Prices', 'ERP', 'Shopify', 'Retail and trade price lists from one source.', 'On change'],
  ['Fulfilment', '3PL', 'Shopify', 'Tracking numbers and shipped status back to the order.', 'On ship'],
  ['Customers', 'Shopify', 'CRM', 'New customers, order history and tags.', 'Real time'],
  ['Events', 'Shopify', 'Email + SMS', 'Browse, cart and order events for flows.', 'Real time'],
];

const BUILD = [
  ['Custom app', 'A private app for your store: admin tools, automations, special pricing logic or reports your team needs.'],
  ['System integration', 'A two-way sync between Shopify and your ERP, CRM, 3PL or PIM, with logs, retries and alerts.'],
  ['Checkout + Functions', 'Discount, shipping and payment rules with Shopify Functions and checkout UI extensions (in-checkout UI needs Plus).'],
  ['Theme app extension', 'Storefront features that install as blocks, so the theme stays clean and editable.'],
];

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero secondaryHref="/work#shopify"
        name="Apps & integrations"
        kicker="Shopify integrations + custom apps"
        title={<>{'Every system, '}<span className="it">one store.</span></>}
        lead="Shopify integration and custom app development. We connect Shopify to your ERP, CRM, warehouse and marketing tools, or build the app your process needs, so data stops living in spreadsheets."
        stage={<Stage />}
        chips={['ERP integration', 'Custom apps', '3PL + CRM', 'Shopify Functions']}
      />

      <SpAnswer
        q="What does a Shopify integration developer do?"
        a="A Shopify integration developer connects Shopify to the other systems a business runs on, such as an ERP, CRM or warehouse, so orders, stock, prices and customers sync automatically. BUILDAZE also builds custom Shopify apps when no App Store app fits the process."
        facts={[['2-way', 'Syncs with logs and retries'], ['Yours', 'You own the app and code'], ['0', 'Silent failures, alerts built in']]}
      />

      {/* Signature: data flow ledger. */}
      <section className="section wrap">
        <SpHead n="01" label="Data flow map" title={<>{'What moves, '}<span className="it">and which way</span></>} lead="Every integration starts as this table. We agree the source of truth for each type of data before writing code." />
        <div className="sp-flow" role="table" aria-label="Typical Shopify data flows">
          <div className="sp-flow__row sp-flow__row--hd mono" role="row"><span role="columnheader">Data</span><span role="columnheader">From → to</span><span role="columnheader">What syncs</span><span role="columnheader">How often</span></div>
          {FLOWS.map(([d, a, b, p, t], i) => (
            <div key={d} className="sp-flow__row" role="row" data-reveal="" style={{ '--d': `${i * 0.05}s` }}>
              <b role="cell">{d}</b>
              <span role="cell" className="sp-flow__dir"><em>{a}</em><i aria-hidden="true"></i><em>{b}</em></span>
              <span role="cell">{p}</span>
              <span role="cell" className="mono">{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Build or buy decision. */}
      <section className="section wrap">
        <SpHead n="02" label="Build or buy" title={<>{'App Store app or '}<span className="it">custom build?</span></>} center />
        <div className="sp-bb">
          <div className="sp-bb__c" data-reveal="">
            <span className="mono">Use an existing app when</span>
            <ul><li>It covers your process without workarounds</li><li>The monthly fee is less than the build would cost over time</li><li>It doesn’t add heavy scripts to your store</li></ul>
          </div>
          <div className="sp-bb__vs mono" aria-hidden="true">or</div>
          <div className="sp-bb__c sp-bb__c--b" data-reveal="" style={{ '--d': '.08s' }}>
            <span className="mono">Build custom when</span>
            <ul><li>No app fits, or three apps overlap to do one job</li><li>You need to reach a system no app supports</li><li>The logic is your competitive edge</li></ul>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <SpHead n="03" label="What we build" title={<>{'Four kinds of '}<span className="it">Shopify build</span></>} />
        <div className="sp-kinds">
          {BUILD.map(([t, p], i) => (
            <div key={t} className="sp-kinds__c" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <SpCheckout
        n="04"
        title={<>{'From map to '}<span className="it">live sync</span></>}
        steps={[
          ['Map', 'Week 1', 'Data flow table, source of truth and edge cases agreed.'],
          ['Build', 'Weeks 2–4', 'App or integration built against a development store.'],
          ['Test', 'Week 5', 'Real order, stock and refund cases run end to end.'],
          ['Launch', 'Week 6', 'Live with logging, retries and alerts on.'],
          ['Monitor', 'After', 'We watch the first weeks and fix edge cases.'],
        ]}
      />

      <SpReceipts n="05" title={<>{'Built to '}<span className="it">do a job</span></>} pick={['cart', 'speed', 'stores']} />

      <SpCart
        n="06"
        title={<>{'Your integration, '}<span className="it">itemised</span></>}
        name="Integration project"
        items={[
          ['Data flow map', 'Every flow, direction and frequency written down.'],
          ['App or integration build', 'Built on Shopify’s current APIs.'],
          ['Error handling', 'Logs, retries and alerts to your team.'],
          ['Test plan', 'Orders, refunds, stock and edge cases.'],
          ['Documentation', 'So any developer can maintain it.'],
          ['30 days support', 'Fixes after launch.'],
        ]}
      />

      <SpFit
        n="07"
        yes={['Your team copies orders or stock by hand', 'You run an ERP, 3PL or CRM next to Shopify', 'Several apps overlap and still miss a step']}
        no={['An existing app already does the job well', 'You only need a theme change (see Theme development)', 'You haven’t chosen your ERP yet (see Consulting)']}
      />

      <SpFaq n="08" title={<>{'Integration '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="09" title={<>{'Map your '}<span className="it">integration</span></>} lead="Tell us which systems you use. We reply within 2 working hours with how we would connect them." goals={['ERP integration', 'Custom app', '3PL / CRM', 'Not sure']} />

      <SpRelated current={SLUG} n="10" pick={['shopify-plus', 'b2b', 'headless', 'maintenance-support']} />

      <SpClose title={<>{'Stop copying '}<span className="it">data by hand.</span></>} line="Tell us your systems. We’ll map how they should talk." />
      <SpSticky />
    </SvcPage>
  );
}

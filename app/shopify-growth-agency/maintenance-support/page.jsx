import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'maintenance-support';
const NAME = 'Shopify maintenance & support';
const DESC = 'Shopify maintenance and support: a developer on call for fixes, theme and app updates, speed checks and monthly store improvements.';

export const metadata = {
  title: 'Shopify Maintenance & Support Services | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify Maintenance & Support | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['What does Shopify maintenance include?', 'Bug fixes, theme and app updates, small design and content changes, speed and tracking checks, and a monthly review of what to improve next.'],
  ['How do I send requests?', 'By email or a shared board. Each request gets an owner, an estimate and a status you can see.'],
  ['How fast do you respond?', 'Response times are agreed in your plan before we start, with a faster lane for issues that stop orders.'],
  ['Hourly or monthly?', 'Both work. Most stores choose a monthly block of hours for planned work plus a fixed lane for urgent fixes. Terms apply.'],
  ['Do you support stores you didn’t build?', 'Yes. We start with a short review of the theme, apps and code, so we know the store before we change it.'],
  ['Do you offer Shopify maintenance for US stores?', 'Yes. We maintain Shopify stores for US brands, with fixes and updates handled in US working hours and calls from Eastern to Pacific time.'],
];

const COLS = [
  ['Requested', ['Fix mobile menu', 'Add size chart']],
  ['In progress', ['Update theme', 'Speed check']],
  ['Done', ['Holiday banner', 'App removed', 'GA4 event fixed']],
];

function Stage() {
  return (
    <div className="sp-mt">
      <div className="sp-mt__board">
        {COLS.map(([t, cards], c) => (
          <div key={t} className="sp-mt__col">
            <span className="mono">{t}</span>
            {cards.map((x, i) => (
              <div key={x} className={`sp-mt__card sp-mt__card--${c}`} style={{ '--i': i + c }}>
                <b>{x}</b><i aria-hidden="true"></i>
              </div>
            ))}
          </div>
        ))}
        <div className="sp-mt__mover" aria-hidden="true"><b>Checkout bug</b><span className="mono">Urgent lane</span></div>
      </div>
      <div className="sp-float sp-float--lime sp-float--a"><span className="mono">This month</span>Store healthy</div>
    </div>
  );
}

const MONTH = [
  ['Week 1', 'Health check', 'Theme, apps, speed, tracking and errors reviewed.'],
  ['Week 2', 'Planned changes', 'The requests you sent, built and tested.'],
  ['Week 3', 'Updates', 'Theme and app updates applied safely on a copy first.'],
  ['Week 4', 'Report + next', 'What we did, what we found, what to do next.'],
];

const COVERED = ['Bug fixes', 'Theme updates', 'App setup + removal', 'Small design changes', 'New sections', 'Speed checks', 'Tracking checks', 'Seasonal banners', 'Content updates', 'Backups before changes', 'Monthly report', 'Urgent fix lane'];

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero secondaryHref="/work#shopify"
        name="Maintenance & support"
        kicker="Shopify maintenance + support"
        title={<>{'A Shopify team, '}<span className="it">on call.</span></>}
        lead="Shopify maintenance and support for growing stores. Fixes, updates and small changes handled by developers who know your store, with a clear board of what’s happening and a fast lane for anything that stops orders."
        stage={<Stage />}
        chips={['Bug fixes', 'Theme updates', 'Small changes', 'Monthly report']}
      />

      <SpAnswer
        q="What is Shopify maintenance and support?"
        a="Shopify maintenance and support is ongoing help from developers who keep a store working and improving: fixing bugs, updating themes and apps, making small changes and checking speed and tracking. BUILDAZE works from a shared board, with a monthly report and an urgent lane."
        facts={[['12', 'Kinds of work covered'], ['Monthly', 'Health check + report'], ['Urgent', 'Separate lane for order-stopping issues']]}
      />

      {/* Signature: a month of care. */}
      <section className="section wrap">
        <SpHead n="01" label="A month of care" title={<>{'What a month '}<span className="it">looks like</span></>} lead="Planned work runs on a steady rhythm. Urgent issues jump the queue whenever they happen." />
        <div className="sp-month">
          {MONTH.map(([w, t, p], i) => (
            <div key={w} className="sp-month__c" data-reveal="" style={{ '--d': `${i * 0.07}s` }}>
              <span className="mono">{w}</span><b>{t}</b><p>{p}</p>
              <span className="sp-month__bar" aria-hidden="true"><i></i></span>
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <SpHead n="02" label="What’s covered" title={<>{'Twelve kinds of '}<span className="it">help</span></>} center />
        <ul className="sp-cov">
          {COVERED.map((t, i) => <li key={t} data-reveal="" style={{ '--d': `${(i % 6) * 0.04}s` }}><span aria-hidden="true">✓</span>{t}</li>)}
        </ul>
      </section>

      <SpCheckout
        n="03"
        title={<>{'Getting '}<span className="it">started</span></>}
        steps={[
          ['Review', 'Week 1', 'Theme, apps, code and tracking checked.'],
          ['Board', 'Week 1', 'Shared request board and urgent contact set up.'],
          ['Plan', 'Week 1', 'Hours and response times agreed.'],
          ['Care', 'Monthly', 'Requests, updates and checks.'],
          ['Report', 'Monthly', 'What we did and what’s next.'],
        ]}
      />

      <SpReceipts n="04" title={<>{'The kind of work '}<span className="it">we do</span></>} pick={['speed', 'cart', 'stores']} />

      <SpFit
        n="05"
        yes={['You keep a list of small store fixes', 'Updates scare you because things break', 'You want a team that knows your store']}
        no={['You need one big project (see Store design)', 'You want a full-time developer (see Hire a developer)', 'Your store is not live yet']}
      />

      <SpFaq n="06" title={<>{'Support '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="07" title={<>{'Start a '}<span className="it">care plan</span></>} lead="Send your store and the fixes on your list. We reply within 2 working hours." goals={['Monthly support', 'One-off fixes', 'Urgent issue', 'Not sure']} />

      <SpRelated current={SLUG} n="08" pick={['hire-shopify-developer', 'performance', 'audit', 'theme-development']} />

      <SpClose title={<>{'Hand over '}<span className="it">the fix list.</span></>} line="We’ll keep the store working while you sell." />
      <SpSticky />
    </SvcPage>
  );
}

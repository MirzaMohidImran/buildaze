import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpCart, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';
import { SpSymptoms } from '@/components/svc/shop/ShopClient';

const SLUG = 'conversion-rate-optimization';
const NAME = 'Shopify conversion rate optimization';
const DESC = 'Shopify CRO agency: we find where shoppers drop off and fix product pages, cart and checkout in order of impact, with research and A/B tests.';

export const metadata = {
  title: 'Shopify CRO Agency: Conversion Rate Optimization | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify CRO Agency | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['What is Shopify CRO?', 'Shopify conversion rate optimization is the work of getting more of your existing visitors to buy. It covers research into where shoppers drop off, fixes to product pages, cart and checkout, and testing changes before rolling them out.'],
  ['What is a good conversion rate for a Shopify store?', 'It varies a lot by product price, traffic source and device. A better question is where your own funnel loses people. We benchmark your store against itself, step by step, and fix the biggest drop first.'],
  ['Do you optimize the Shopify checkout?', 'Yes. Checkout optimization is part of our CRO work: payment options, shipping clarity, trust, form friction and, on Shopify Plus, checkout extensions.'],
  ['How long until we see results?', 'Quick fixes from the research can go live in the first two to three weeks. Tested changes need enough traffic to reach a clear result, often two to four weeks per test.'],
  ['Do I need a lot of traffic for CRO?', 'Not for research-led fixes. A/B testing needs steady traffic to be reliable; for smaller stores we fix clear problems directly and measure before and after.'],
  ['How is CRO priced?', 'As a fixed-scope project, such as an audit plus fixes, or as a monthly retainer. We quote after a short review. Terms apply.'],
];

const SYMPTOMS = [
  { q: 'Lots of visitors, few add to cart', fix: 'Product page rework', why: 'Clearer benefits, better images, visible reviews and delivery dates next to the button. Most add-to-cart gains come from here.', signs: ['High PDP exits', 'Low add-to-cart', 'Short time on page'] },
  { q: 'Carts are abandoned', fix: 'Cart and shipping clarity', why: 'Show total cost early, remove surprises, add express payments and a clean cart drawer.', signs: ['Cart abandonment', 'Shipping surprise', 'Coupon hunting'] },
  { q: 'Checkout starts but doesn’t finish', fix: 'Checkout optimization', why: 'Fewer fields, the right payment methods for each market, trust signals and, on Plus, checkout extensions.', signs: ['Payment drop-off', 'Missing local payments', 'Form errors'] },
  { q: 'Mobile converts far worse than desktop', fix: 'Mobile journey fixes', why: 'Thumb-friendly menus, sticky add-to-cart, faster images and fewer pop-ups on small screens.', signs: ['Mobile gap', 'Pop-up overload', 'Slow pages'] },
  { q: 'We changed things and nothing moved', fix: 'Research before changes', why: 'Analytics, heatmaps, session recordings and customer questions first, so fixes target the real problem.', signs: ['Guesswork', 'No data', 'Opinions win'] },
];

const LEAKS = [
  ['Landing', 'Visitors bounce', ['Message doesn’t match the ad', 'Slow first load', 'Pop-up before content']],
  ['Collection', 'Can’t find the right product', ['Weak filters', 'Poor sort order', 'No stock or price clarity']],
  ['Product page', 'Don’t add to cart', ['Unclear benefit', 'Hidden reviews', 'No delivery date']],
  ['Cart', 'Abandon the cart', ['Shipping cost surprise', 'No express pay', 'Distracting upsells']],
  ['Checkout', 'Don’t pay', ['Missing local payment', 'Too many fields', 'Trust doubts']],
];

function Stage() {
  const rows = [
    ['Sessions', '100%', '100%', '100%'],
    ['Product view', '62%', '62%', '70%'],
    ['Add to cart', '9%', '9%', '14%', 'Leak'],
    ['Checkout', '5%', '5%', '9%', 'Leak'],
    ['Purchase', '2%', '2%', '4%', 'Leak'],
  ];
  return (
    <div className="sp-cro">
      <div className="sp-cro__panel">
        <div className="sp-cro__hd mono"><span>Store funnel · sample</span><span className="sp-cro__live"><i className="sp-dot"></i>Fixing</span></div>
        <div className="sp-cro__rows">
          {rows.map(([l, w0, , w1, leak]) => (
            <div key={l} className="sp-cro__r">
              <span>{l}</span>
              <span className="sp-cro__bar"><i style={{ '--w0': w0, '--w1': w1 }}></i>{leak && <b>{leak}</b>}</span>
              <span>{w1}</span>
            </div>
          ))}
        </div>
        <div className="sp-cro__ft">
          <div><span className="mono">Funnel after fixes</span><strong>More buyers</strong></div>
          <div className="sp-cro__fix">
            <span style={{ '--d': '0s' }}>Reviews by the button</span>
            <span style={{ '--d': '.2s' }}>Shipping shown early</span>
            <span style={{ '--d': '.4s' }}>Express pay added</span>
          </div>
        </div>
      </div>
      <div className="sp-float sp-float--orange sp-float--a"><span className="mono">Found</span>3 funnel leaks</div>
      <div className="sp-float sp-float--b"><span className="mono">Real case</span>+12% add-to-cart</div>
    </div>
  );
}

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero
        name="Conversion rate optimization"
        kicker="Shopify CRO + checkout optimization"
        title={<>{'Turn more visitors into '}<span className="it">buyers.</span></>}
        lead="Shopify CRO that starts with your data, not opinions. We find where shoppers drop off, fix product pages, cart and checkout in order of impact, and test the changes that need proof."
        stage={<Stage />}
        chips={['Funnel research', 'Product pages', 'Cart & checkout', 'A/B tests']}
        secondary="Find my leak"
        secondaryHref="#diagnose"
        tone="orange"
      />

      <SpAnswer
        q="What does a Shopify CRO agency do?"
        a="A Shopify CRO agency increases the share of visitors who buy. BUILDAZE studies your analytics and shopper behaviour, finds the steps where people leave, then fixes product pages, cart and checkout in order of expected impact, testing the bigger changes before rollout."
        facts={[['+12%', 'Add-to-cart, real project'], ['5', 'Funnel stages checked'], ['2–3 wks', 'To first fixes live']]}
      />

      {/* Signature: the leak map. */}
      <section className="section wrap">
        <SpHead n="01" label="The leak map" title={<>{'Where Shopify stores '}<span className="it">lose sales</span></>} lead="Every funnel step has typical leaks. Our research shows which ones your store has, so fixes go where the money is." />
        <ol className="sp-leak">
          {LEAKS.map(([stage, loss, causes], i) => (
            <li key={stage} data-reveal="" style={{ '--d': `${i * 0.07}s`, '--i': i }}>
              <span className="sp-leak__n mono">{String(i + 1).padStart(2, '0')}</span>
              <b>{stage}</b>
              <span className="sp-leak__loss">{loss}</span>
              <ul className="mono">{causes.map((c) => <li key={c}>{c}</li>)}</ul>
              <span className="sp-leak__drip" aria-hidden="true"><i></i><i></i><i></i></span>
            </li>
          ))}
        </ol>
      </section>

      <SpSymptoms n="02" title={<>{'What is your store '}<span className="it">doing?</span></>} items={SYMPTOMS} />

      {/* Checkout optimization, merged into CRO. */}
      <section className="section wrap" id="checkout">
        <div className="sp-ckout">
          <div>
            <SpHead n="03" label="Checkout optimization" title={<>{'Fix the '}<span className="it">final step</span></>} />
            <p className="sp-lead">Shoppers who reach checkout already want to buy. Losing them there is the most expensive leak. We check every step of Shopify checkout for each market you sell in.</p>
          </div>
          <ul className="sp-ckout__list" data-reveal="">
            {[
              ['Payments', 'Shop Pay, Apple Pay, Google Pay, PayPal, and local methods such as Klarna, Afterpay, Tabby or Tamara where they fit.'],
              ['Shipping', 'Costs and delivery dates shown before checkout, free-shipping thresholds that make sense.'],
              ['Trust', 'Returns, security and support visible at the right moment, not buried in the footer.'],
              ['Friction', 'Fewer fields, address autocomplete, clear errors and no forced account creation.'],
              ['Plus extensions', 'On Shopify Plus: checkout UI extensions, upsells and Functions for discounts and delivery rules.'],
            ].map(([t, p], i) => (
              <li key={t} style={{ '--i': i }}><span className="mono">{String(i + 1).padStart(2, '0')}</span><div><b>{t}</b><p>{p}</p></div></li>
            ))}
          </ul>
        </div>
      </section>

      <SpCheckout
        n="04"
        title={<>{'Research, fix, '}<span className="it">test, repeat</span></>}
        lead="A CRO cycle you can follow. Each round ends with a short report: what changed and what it did."
        steps={[
          ['Research', 'Week 1–2', 'Analytics, heatmaps, recordings, reviews and support questions.'],
          ['Prioritise', 'Week 2', 'A ranked list of fixes by expected impact and effort.'],
          ['Fix', 'Week 2–4', 'Clear problems fixed directly on a staging theme.'],
          ['Test', 'Ongoing', 'Bigger changes run as A/B tests on real traffic.'],
          ['Report', 'Monthly', 'Results in plain language and the next round planned.'],
        ]}
      />

      <SpReceipts n="05" title={<>{'Results we can '}<span className="it">show</span></>} pick={['cart', 'speed', 'stores']} lead="Speed is part of CRO too: a slow store loses shoppers before they see a product." />

      <SpCart
        n="06"
        name="CRO program"
        title={<>{'What a CRO round '}<span className="it">includes</span></>}
        lead="Start with one round, or keep going monthly."
        items={[
          ['Funnel and analytics review', 'GA4 and Shopify reports checked, tracking gaps fixed.'],
          ['Behaviour research', 'Heatmaps, session recordings and on-site questions.'],
          ['Prioritised fix list', 'Every issue ranked by impact and effort.'],
          ['Design and build of fixes', 'Product page, cart and checkout changes on staging.'],
          ['A/B test setup', 'Hypothesis, variant and success metric for each test.'],
          ['Monthly report', 'What we changed, what moved, what’s next.'],
        ]}
      />

      <SpFit
        n="07"
        yes={['Your store already gets steady traffic', 'You want decisions based on data, not taste', 'You sell on Shopify or Shopify Plus']}
        no={['You have almost no traffic yet (start with SEO or ads)', 'You want a full new look first (see Store redesign)', 'You need guaranteed numbers up front']}
      />

      <SpFaq n="08" title={<>{'Shopify CRO '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="09" title={<>{'Find your '}<span className="it">biggest leak</span></>} lead="Send your store URL. We reply with the 3 fixes we would make first." goals={['Product pages', 'Cart', 'Checkout', 'Mobile', 'Not sure']} />

      <SpRelated current={SLUG} n="10" pick={['ab-testing', 'audit', 'performance', 'redesign']} />

      <SpClose title={<>{'Stop losing '}<span className="it">ready buyers.</span></>} line="Your traffic is already paid for. Let’s get more of it to checkout." />
      <SpSticky />
    </SvcPage>
  );
}

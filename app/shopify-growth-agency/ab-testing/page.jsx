import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpCart, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'ab-testing';
const NAME = 'Shopify A/B testing';
const DESC = 'Shopify A/B testing: test product pages, prices, offers and themes on real traffic before rolling changes out. Setup, analysis and rollout.';

export const metadata = {
  title: 'Shopify A/B Testing & Split Testing Service | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify A/B Testing | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['How do you A/B test on Shopify?', 'Traffic is split between the current version (A) and a changed version (B) of a page, theme, price or offer. A testing tool tracks which version gets more orders or revenue per visitor. When the result is clear, the winner goes live for everyone.'],
  ['Which A/B testing tools work with Shopify?', 'We work with Shopify-native testing apps and general tools such as VWO, Convert or Optimizely, chosen by what you want to test and your traffic. Shopify’s own theme preview is not an A/B test.'],
  ['How much traffic do I need for A/B testing?', 'Enough orders per variant to reach a reliable result in a few weeks. If traffic is low, we test only big changes or use research-led fixes instead, and tell you so honestly.'],
  ['What should we test first?', 'The pages with the most traffic and the biggest drop-off, usually product pages, the cart and offers. Our first round builds a ranked test backlog from your data.'],
  ['Can A/B tests hurt SEO or speed?', 'Done properly, no. We use tools that avoid flicker and set canonical tags correctly, and we end tests and clean up code once a winner is live.'],
];

const BACKLOG = [
  ['Product page', 'Showing delivery date next to the button will raise add-to-cart', 'Add-to-cart rate'],
  ['Offer', 'A bundle of 3 will raise order value more than a 10% discount', 'Revenue per visitor'],
  ['Cart', 'A free-shipping progress bar will raise average order value', 'Average order value'],
  ['Collection', 'Larger images with fewer products per row will raise product views', 'Product views per session'],
  ['Price', 'A subscription option shown first will raise repeat orders', 'Subscription share'],
];

function Stage() {
  return (
    <div className="sp-ab">
      <div className="sp-ab__lanes" aria-hidden="true">
        {Array.from({ length: 10 }).map((_, i) => <i key={i} className={`sp-ab__dot sp-ab__dot--${i % 2 ? 'b' : 'a'}`} style={{ '--d': `${i * 0.35}s` }}></i>)}
      </div>
      <div className="sp-ab__split mono">Traffic split 50 / 50</div>
      <div className="sp-ab__cards">
        <div className="sp-ab__c sp-ab__c--a">
          <span className="sp-ab__tag mono">A · Current</span>
          <div className="sp-ab__img"><img src="/assets/img/shopify/n02-desktop.jpg" alt="" width="1440" height="900" /></div>
          <span className="sp-ab__ln"></span><span className="sp-ab__ln sp-ab__ln--s"></span>
          <span className="sp-ab__btn">Add to cart</span>
          <div className="sp-ab__bar"><i style={{ '--w': '46%' }}></i></div>
        </div>
        <div className="sp-ab__c sp-ab__c--b">
          <span className="sp-ab__tag mono">B · Variant</span>
          <div className="sp-ab__img"><img src="/assets/img/shopify/n02-desktop.jpg" alt="" width="1440" height="900" /></div>
          <span className="sp-ab__ln"></span><span className="sp-ab__ln sp-ab__ln--s"></span>
          <span className="sp-ab__btn">Add to cart · Arrives Thu</span>
          <div className="sp-ab__bar"><i style={{ '--w': '72%' }}></i></div>
          <span className="sp-ab__win mono">Winner</span>
        </div>
      </div>
      <div className="sp-float sp-float--a"><span className="mono">Confidence</span>Checked</div>
    </div>
  );
}

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero secondaryHref="/work#shopify"
        name="A/B testing"
        kicker="Shopify A/B + split testing"
        title={<>{'Test it. '}<span className="it">Then ship it.</span></>}
        lead="Shopify A/B testing for product pages, offers, prices and themes. We turn your data into test ideas, run them on real traffic and roll out only what wins."
        stage={<Stage />}
        chips={['Product pages', 'Offers', 'Prices', 'Themes']}
        tone="orange"
      />

      <SpAnswer
        q="What is A/B testing on Shopify?"
        a="A/B testing on Shopify splits your visitors between the current version of a page, offer or price and a changed version, then measures which one earns more orders or revenue. BUILDAZE plans the hypotheses, builds the variants, runs the test with a Shopify-compatible tool and rolls out the winner."
        facts={[['A vs B', 'Real traffic, real orders'], ['1 metric', 'Agreed before each test'], ['No flicker', 'Clean setup']]}
      />

      {/* Signature: test backlog board. */}
      <section className="section wrap">
        <SpHead n="01" label="Test backlog" title={<>{'Ideas become '}<span className="it">hypotheses</span></>} lead="Every test is written down before it runs: what we change, what we expect and how we measure it. These are typical first tests." />
        <div className="sp-bl" data-reveal="">
          <div className="sp-bl__hd mono"><span>Area</span><span>Hypothesis</span><span>Success metric</span></div>
          {BACKLOG.map(([a, h, m], i) => (
            <div key={h} className="sp-bl__row" style={{ '--i': i }}>
              <span className="sp-bl__area mono">{a}</span><p>{h}</p><span className="sp-bl__m">{m}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Traffic honesty. */}
      <section className="section wrap">
        <div className="sp-need sp-need--dark" data-reveal="">
          <div>
            <span className="sp-kick mono"><b>02</b>Honest check</span>
            <h2 className="sp-h2">{'Is your store ready '}<span className="it">to test?</span></h2>
            <p className="sp-lead">A/B tests need enough orders to give a clear answer. If you don’t have them yet, we’ll say so and fix the obvious problems directly instead.</p>
          </div>
          <ul>
            {['You get steady daily orders, not just a few a week', 'You can wait 2–4 weeks for each result', 'You’re ready to act on what the data says', 'Tracking in GA4 and Shopify is set up correctly'].map((t, i) => (
              <li key={t}><span className="mono">{String(i + 1).padStart(2, '0')}</span>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <SpCheckout
        n="03"
        title={<>{'One test, '}<span className="it">start to finish</span></>}
        steps={[
          ['Research', 'Week 1', 'Analytics and recordings show where to test.'],
          ['Hypothesis', 'Week 1', 'Change, expected effect and metric written down.'],
          ['Build', 'Week 2', 'Variant built and checked on every device.'],
          ['Run', '2–4 weeks', 'Traffic split, results watched, no early peeking.'],
          ['Roll out', 'After result', 'Winner goes live, learnings logged.'],
        ]}
      />

      <SpReceipts n="04" title={<>{'Results we can '}<span className="it">show</span></>} pick={['cart', 'speed', 'stores']} />

      <SpCart
        n="05"
        name="A/B testing"
        title={<>{'What a testing program '}<span className="it">includes</span></>}
        items={[
          ['Tracking check', 'GA4, Shopify and testing tool measuring the same thing.'],
          ['Ranked test backlog', 'Ideas scored by impact, confidence and effort.'],
          ['Variant design and build', 'Each variant built and QA’d on real devices.'],
          ['Test setup and monitoring', 'Correct split, no flicker, results watched.'],
          ['Analysis and rollout', 'Plain-language result and the winner made live.'],
        ]}
      />

      <SpFit
        n="06"
        yes={['Your store has steady daily orders', 'You want proof before big changes', 'You already did the obvious fixes']}
        no={['You get only a few orders a week (start with CRO fixes)', 'You need a result in days', 'You plan to change the whole store anyway (see Redesign)']}
      />

      <SpFaq n="07" title={<>{'A/B testing '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="08" title={<>{'Plan your '}<span className="it">first test</span></>} lead="Send your store URL. We’ll suggest the first 3 tests worth running." goals={['Product page', 'Offers & pricing', 'Cart', 'Theme', 'Not sure']} />

      <SpRelated current={SLUG} n="09" pick={['conversion-rate-optimization', 'audit', 'performance', 'theme-development']} />

      <SpClose title={<>{'Stop guessing. '}<span className="it">Start testing.</span></>} line="Send the store. We’ll send the first three test ideas." />
      <SpSticky />
    </SvcPage>
  );
}

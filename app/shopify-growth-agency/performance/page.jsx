import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpCart, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'performance';
const NAME = 'Shopify speed optimization';
const DESC = 'Shopify speed optimization: theme code, apps, images and scripts fixed for faster pages and better Core Web Vitals. One store went from 28 to 91.';

export const metadata = {
  title: 'Shopify Speed Optimization Service | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify Speed Optimization | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['Why is my Shopify store slow?', 'Usually too many apps adding scripts, large images, heavy theme code, custom fonts and third-party tags such as chat, reviews and tracking. Shopify’s servers are fast; what slows stores down is what gets added on top.'],
  ['Can you make my Shopify store faster without a redesign?', 'Often, yes. Removing unused apps, resizing images, deferring scripts and cleaning theme code can make a big difference without changing the look.'],
  ['What are Core Web Vitals?', 'Google’s measures of real-user page experience: how fast the main content loads (LCP), how quickly the page responds to taps (INP) and how stable the layout is (CLS). They are a ranking signal and affect conversion.'],
  ['What results can we expect?', 'It depends on what is slowing the store. On one Shopify rebuild the mobile Lighthouse performance score went from 28 to 91. That is a lab score, not a revenue promise.'],
  ['Will speed work break any features?', 'We test every change on a copy of your theme first, and only remove an app or script after agreeing it with you.'],
];

const WEIGHT = [
  ['Apps and their scripts', 34],
  ['Unoptimized images', 26],
  ['Theme code (CSS and JS)', 18],
  ['Third-party tags', 14],
  ['Fonts', 8],
];

function Stage() {
  return (
    <div className="sp-pf">
      <div className="sp-pf__panel">
        <div className="sp-pf__hd mono"><span>Mobile Lighthouse · real project</span><span>Performance</span></div>
        <div className="sp-pf__gauge">
          <svg viewBox="0 0 200 120" aria-hidden="true">
            <path d="M20 110 A80 80 0 0 1 180 110" className="sp-pf__track" />
            <path d="M20 110 A80 80 0 0 1 180 110" className="sp-pf__arc" pathLength="100" />
          </svg>
          <div className="sp-pf__num"><em>28</em><em>91</em></div>
          <span className="sp-pf__needle" aria-hidden="true"></span>
        </div>
        <ul className="sp-pf__fix mono">
          <li style={{ '--d': '.4s' }}>Apps audited</li>
          <li style={{ '--d': '.8s' }}>Images resized</li>
          <li style={{ '--d': '1.2s' }}>Scripts deferred</li>
          <li style={{ '--d': '1.6s' }}>Theme code trimmed</li>
        </ul>
      </div>
      <div className="sp-float sp-float--orange sp-float--a"><span className="mono">Before</span>28</div>
      <div className="sp-float sp-float--lime sp-float--b"><span className="mono">After</span>91</div>
    </div>
  );
}

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero secondaryHref="/work#shopify"
        name="Speed & performance"
        kicker="Shopify speed optimization"
        title={<>{'A faster Shopify store, '}<span className="it">measured.</span></>}
        lead="Shopify speed optimization for slow mobile stores. We find what weighs your pages down, from apps to images to theme code, and fix it without breaking features."
        stage={<Stage />}
        chips={['Core Web Vitals', 'Lighthouse', 'App audit', 'Image optimization']}
      />

      <SpAnswer
        q="How do you speed up a Shopify store?"
        a="You speed up a Shopify store by cutting what loads on each page: removing unused apps and scripts, resizing and lazy-loading images, trimming theme CSS and JavaScript, and delaying third-party tags. BUILDAZE measures before and after with Lighthouse and Core Web Vitals. One rebuild went from 28 to 91 on mobile."
        facts={[['28→91', 'Mobile Lighthouse, real project'], ['3', 'Core Web Vitals tracked'], ['0', 'Features removed without your OK']]}
      />

      {/* Signature: where the weight comes from. */}
      <section className="section wrap">
        <div className="sp-wt">
          <div>
            <SpHead n="01" label="Where speed goes" title={<>{'What slows '}<span className="it">Shopify stores</span></>} />
            <p className="sp-lead">The usual suspects, in the order we most often find them on slow stores. Your store’s order may differ; the audit shows the real one.</p>
          </div>
          <div className="sp-wt__bars" data-reveal="">
            {WEIGHT.map(([t, w], i) => (
              <div key={t} className="sp-wt__r" style={{ '--w': `${w * 2.6}%`, '--i': i }}>
                <span>{t}</span>
                <span className="sp-wt__b"><i></i></span>
              </div>
            ))}
            <span className="sp-wt__note mono">Ranked by how often we find them, not measured shares</span>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <SpHead n="02" label="Core Web Vitals" title={<>{'Three numbers '}<span className="it">Google watches</span></>} center />
        <div className="sp-cwv">
          {[['LCP', 'Largest Contentful Paint', 'How fast the main image or text appears.', 'Good: 2.5 s or less'], ['INP', 'Interaction to Next Paint', 'How quickly the page reacts to a tap.', 'Good: 200 ms or less'], ['CLS', 'Cumulative Layout Shift', 'How much the layout jumps while loading.', 'Good: 0.1 or less']].map(([k, n, p, g], i) => (
            <div key={k} className="sp-cwv__c" data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <b>{k}</b><span className="mono">{n}</span><p>{p}</p><span className="sp-cwv__g mono">{g}</span>
            </div>
          ))}
        </div>
        <p className="sp-cwv__src mono">Thresholds as published by Google for Core Web Vitals.</p>
      </section>

      <SpCheckout
        n="03"
        title={<>{'Measure, fix, '}<span className="it">measure again</span></>}
        steps={[
          ['Baseline', 'Day 1–2', 'Lighthouse and field data for key templates.'],
          ['Diagnose', 'Day 2–4', 'Apps, images, code and tags ranked by cost.'],
          ['Fix', 'Week 2', 'Changes on a theme copy, tested on real phones.'],
          ['Publish', 'Week 2–3', 'Published and re-measured, before and after shared.'],
        ]}
      />

      <SpReceipts n="04" title={<>{'Our speed '}<span className="it">receipt</span></>} pick={['speed', 'stores', 'cart']} />

      <SpCart
        n="05"
        name="Speed project"
        title={<>{'Speed work, '}<span className="it">itemised</span></>}
        items={[
          ['Speed baseline', 'Lighthouse and Core Web Vitals for home, collection and product.'],
          ['App and script audit', 'What each app adds, and what to keep.'],
          ['Image optimization', 'Right sizes, modern formats and lazy loading.'],
          ['Theme code cleanup', 'Unused CSS and JS removed, critical parts first.'],
          ['Third-party tag control', 'Chat, reviews and tracking loaded later.'],
          ['Before and after report', 'Same tests, same pages, results side by side.'],
        ]}
      />

      <SpFit
        n="06"
        yes={['Your store feels slow on phones', 'You have many apps installed', 'Core Web Vitals fail in Search Console']}
        no={['You want speed and a new look (see Redesign)', 'You won’t remove any app or script', 'You need a guaranteed score']}
      />

      <SpFaq n="07" title={<>{'Speed '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="08" title={<>{'Check your '}<span className="it">store speed</span></>} lead="Send your store URL. We reply with the 3 biggest things slowing it down." goals={['Mobile speed', 'Core Web Vitals', 'App cleanup', 'Not sure']} />

      <SpRelated current={SLUG} n="09" pick={['seo', 'conversion-rate-optimization', 'theme-development', 'audit']} />

      <SpClose title={<>{'Make your store '}<span className="it">feel instant.</span></>} line="Send the link. We’ll tell you what’s slowing it down." />
      <SpSticky />
    </SvcPage>
  );
}

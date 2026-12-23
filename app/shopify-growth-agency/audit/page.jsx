import BtnIcon from '@/components/BtnIcon';
import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'audit';
const NAME = 'Shopify store audit';
const DESC = 'Shopify store audit by BUILDAZE: CRO, speed, SEO, UX, apps and tracking checked, with a ranked list of fixes. Start with 3 free fixes from a Shopify developer.';

export const metadata = {
  title: 'Shopify Store Audit: CRO, SEO & Speed Audit | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify Store Audit | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['What is a Shopify store audit?', 'A review of your store’s conversion, speed, SEO, design, apps and tracking, ending in a ranked list of what to fix first and why. It is the quickest way to know where your store loses money.'],
  ['Is the audit free?', 'The quick review is free: send your store URL and a Shopify developer replies with the 3 changes we would make first. The full audit is a paid project, except during seasonal offers such as Cyber Monday when we run it free.'],
  ['What do I get at the end?', 'A written report with each issue, why it matters, how to fix it and a priority score, plus a call to walk through it. You can fix things yourself or have us do it.'],
  ['How long does a full audit take?', 'Usually 5 to 10 working days, depending on store size and how much data we can access.'],
  ['What access do you need?', 'Staff access to Shopify with limited permissions, and read access to GA4 and Search Console if you have them. We never need your password.'],
];

const AREAS = [
  ['CRO', 'Funnel drop-off, product pages, cart, checkout and offers.', 14],
  ['Speed', 'Lighthouse, Core Web Vitals, images, apps and scripts.', 10],
  ['SEO', 'Indexing, duplicates, collections, content and schema.', 12],
  ['UX & design', 'Navigation, search, mobile layout and trust.', 9],
  ['Apps & theme', 'App overlap, theme code, Online Store 2.0 readiness.', 8],
  ['Tracking', 'GA4, pixels, conversions and consent set up correctly.', 7],
];

function Stage() {
  const marks = [['High', 18, 22], ['Med', 64, 30], ['High', 30, 62], ['Low', 72, 70], ['Med', 50, 46]];
  return (
    <div className="sp-au">
      <div className="sp-win sp-au__win">
        <div className="sp-win__bar"><i></i><i></i><i></i><span className="mono">yourstore.com · audit</span></div>
        <div className="sp-au__body">
          <img src="/assets/img/shopify/p09-desktop.jpg" alt="" width="1440" height="900" />
          <span className="sp-au__scan" aria-hidden="true"></span>
          {marks.map(([s, x, y], i) => (
            <span key={i} className={`sp-au__mk sp-au__mk--${s.toLowerCase()} mono`} style={{ left: `${x}%`, top: `${y}%`, '--d': `${0.6 + i * 0.5}s` }}>{s}</span>
          ))}
        </div>
      </div>
      <div className="sp-au__sum">
        <span className="mono">Found</span>
        <div><b className="sp-au__h">2</b><span className="mono">High</span></div>
        <div><b className="sp-au__m">2</b><span className="mono">Med</span></div>
        <div><b className="sp-au__l">1</b><span className="mono">Low</span></div>
      </div>
      <div className="sp-float sp-float--lime sp-float--a"><span className="mono">Free</span>3 quick fixes</div>
    </div>
  );
}

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero secondaryHref="/work#shopify"
        name="Store audit"
        kicker="Shopify CRO, SEO + speed audit"
        title={<>{'Know exactly '}<span className="it">what to fix first.</span></>}
        lead="A Shopify store audit across conversion, speed, SEO, UX, apps and tracking, ranked by impact. Start free with the 3 changes we would make first."
        stage={<Stage />}
        chips={['CRO audit', 'SEO audit', 'Speed audit', 'App audit']}
      />

      <SpAnswer
        q="What does a Shopify audit check?"
        a="A Shopify audit checks six areas: conversion, speed, SEO, UX and design, apps and theme code, and tracking. BUILDAZE ranks every issue by impact and effort, so you know what to fix first. The quick version, 3 fixes from a developer, is free."
        facts={[['6', 'Areas checked'], ['60', 'Checks in the full audit'], ['Free', '3 quick fixes, any time']]}
      />

      {/* Signature: six audit areas as a scanner board. */}
      <section className="section wrap">
        <SpHead n="01" label="What we check" title={<>{'Six areas, '}<span className="it">60 checks</span></>} lead="Each area has its own checklist. The report scores every issue so the fix list writes itself." />
        <div className="sp-areas">
          {AREAS.map(([t, p, n], i) => (
            <div key={t} className="sp-areas__c" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
              <div className="sp-areas__top"><b>{t}</b><span className="mono">{n} checks</span></div>
              <p>{p}</p>
              <span className="sp-areas__bar" aria-hidden="true"><i style={{ '--w': `${(n / 14) * 100}%` }}></i></span>
            </div>
          ))}
        </div>
      </section>

      {/* Free vs full. */}
      <section className="section wrap">
        <SpHead n="02" label="Two ways to start" title={<>{'Free fixes or '}<span className="it">full audit</span></>} center />
        <div className="sp-tiers">
          <div className="sp-tiers__c" data-reveal="">
            <span className="mono">Free · any time</span>
            <b>3 quick fixes</b>
            <ul><li>A Shopify developer looks at your store</li><li>The 3 changes we would make first</li><li>Reply within 2 working hours</li></ul>
            <a className="btn btn--sun" href="#brief">Get 3 free fixes <BtnIcon /></a>
          </div>
          <div className="sp-tiers__c sp-tiers__c--full" data-reveal="" style={{ '--d': '.08s' }}>
            <span className="mono">Full audit · quoted</span>
            <b>Complete store audit</b>
            <ul><li>All 6 areas, 60 checks</li><li>Ranked report with how to fix each issue</li><li>Walkthrough call with your team</li><li>Free during seasonal offers such as Cyber Monday</li></ul>
            <a className="sp-ghost mono" href="#brief">Ask about the full audit ↗</a>
          </div>
        </div>
      </section>

      <SpCheckout
        n="03"
        title={<>{'How the full '}<span className="it">audit runs</span></>}
        steps={[
          ['Access', 'Day 1', 'Limited staff access, GA4 and Search Console.'],
          ['Review', 'Days 2–6', 'All six areas checked against the checklist.'],
          ['Score', 'Days 6–8', 'Each issue ranked by impact and effort.'],
          ['Report', 'Days 8–10', 'Written report and a walkthrough call.'],
        ]}
      />

      <SpReceipts n="04" title={<>{'What audits '}<span className="it">lead to</span></>} pick={['speed', 'cart', 'stores']} />

      <SpFit
        n="05"
        yes={['Sales are flat and you don’t know why', 'You get conflicting advice from apps and agencies', 'You want a plan before spending on fixes']}
        no={['You already know exactly what to fix', 'Your store isn’t live yet (see Store setup)', 'You want the fixes, not the report (see CRO)']}
      />

      <SpFaq n="06" title={<>{'Audit '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="07" title={<>{'Get your '}<span className="it">3 free fixes</span></>} lead="Send the store URL. A developer replies within 2 working hours." goals={['3 free fixes', 'Full audit', 'Not sure']} />

      <SpRelated current={SLUG} n="08" pick={['conversion-rate-optimization', 'seo', 'performance', 'consulting']} />

      <SpClose title={<>{'See what your store '}<span className="it">is missing.</span></>} line="Three fixes, free, from a Shopify developer." />
      <SpSticky />
    </SvcPage>
  );
}

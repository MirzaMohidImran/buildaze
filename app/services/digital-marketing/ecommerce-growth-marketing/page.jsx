import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvProof, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { MkCrumb, MkNav, MkSiblings, MkModels, MkHonest, MkIsYou, MK_PROOF } from '@/components/svc/mkt/MkKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { MKT_SEO } from '@/components/svc/mkt/mktSeo';

const SEO = MKT_SEO['ecommerce-growth-marketing'];
export const metadata = seoMeta(SEO);

const T = '08';

const PROBLEMS = [
  ['Revenue is up, but profit isn’t.', 'We plan around margin and customer value, not just top-line sales.'],
  ['Ads bring first orders, then customers vanish.', 'Retention flows and offers that turn first orders into second and third.'],
  ['Every channel has a different agency.', 'One team and one plan across ads, store, email and tracking.'],
  ['Our store is slow and hard to buy from.', 'Our Shopify and dev teams fix speed and checkout as part of the plan.'],
];

const LEVERS = [
  ['Acquire', 'Bring the right new customers at a cost you can afford.', [['Meta Ads', 'meta-ads'], ['Google Shopping', 'google-ads'], ['TikTok Ads', 'tiktok-ads'], ['SEO', 'seo']]],
  ['Convert', 'Turn more visits into orders, and bigger orders.', [['CRO', 'conversion-rate-optimization'], ['Landing pages', 'conversion-rate-optimization'], ['Store speed', null]]],
  ['Retain', 'Bring buyers back for the second, third and tenth order.', [['Email & SMS', 'email-sms-marketing'], ['Loyalty & reviews', null], ['Subscriptions', null]]],
];

const MATH = [
  ['Cost to get a customer', 'What you pay in ads and offers for one new buyer', 'CAC'],
  ['Value of a customer', 'Profit from their orders over 12 months', 'LTV'],
  ['Healthy ratio', 'Customer value comfortably above the cost to get them', 'LTV : CAC'],
];

const FAQ = [
  ['Is this only for Shopify stores?', 'No, but most of our clients are on Shopify. We also work with WooCommerce and custom stores. For store builds and fixes, our Shopify team works alongside us.'],
  ['How is this different from hiring separate agencies?', 'One plan and one budget across ads, store, email and tracking, with one report. No finger-pointing between agencies.'],
  ['Do you focus on revenue or profit?', 'Profit. We look at margins, return rates and customer value, so we don’t scale ads that lose money on every order.'],
  ['What size of store do you work with?', 'Stores that already sell and want to grow steadily. If you’re pre-launch, we’ll suggest a lighter starting plan.'],
  ['How quickly will we see growth?', 'Retention and conversion fixes can show within weeks. Paid acquisition needs a few weeks of testing to find what scales.'],
  ['Do you guarantee growth targets?', 'No. We guarantee a clear plan, steady testing and honest reporting against your own numbers.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function EcomGrowthPage() {
  return (
    <SvcPage body="page-dv page-mk page-eg">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Digital marketing', '/services/digital-marketing'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — the growth loop: acquire → convert → retain, around profit. */}
      <section className="dv-hero">
        <MkCrumb current="Ecommerce growth marketing" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'Ecommerce marketing that grows the store, '}<span className="it">not just the traffic.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Acquisition, conversion and retention planned as one system for Shopify and online stores — run by one team, aimed at profit and reported against your real orders.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a free growth plan</DvBtn>
              <DvBtn href="#levers" ghost>The three levers ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Shopify team in-house', 'Profit-first planning', 'One plan, one report']} />
          </div>
          <div className="eg-loop" data-reveal="scale" aria-label="The growth loop: acquire, convert, retain">
            <span className="eg-loop__tag mono">How growth compounds</span>
            <div className="eg-ring" aria-hidden="true"><i className="eg-ring__dot"></i></div>
            <div className="eg-core"><span className="mono">Aim</span><b>Profit, not just revenue</b></div>
            <span className="eg-node eg-node--1"><b>Acquire</b><span className="mono">ads · SEO</span></span>
            <span className="eg-node eg-node--2"><b>Convert</b><span className="mono">CRO · speed</span></span>
            <span className="eg-node eg-node--3"><b>Retain</b><span className="mono">email · loyalty</span></span>
          </div>
        </div>
      </section>

      <MkNav current="ecommerce-growth-marketing" />


      <SeoAnswer s={SEO} />

      <MkIsYou n="01" total={T} title={<>{'Growth that '}<span className="it">pays for itself</span></>} lead="What store owners tell us before we start, and what changes." items={PROBLEMS} />

      {/* 02 — Three levers. */}
      <section className="section wrap" id="levers">
        <DvHead n="02" total={T} label="The three levers" title={<>{'Pull all three, '}<span className="it">together</span></>} lead="Most stores over-invest in one lever. We balance all three, because each makes the others cheaper." />
        <div className="eg-levers">
          {LEVERS.map(([t, p, list], i) => (
            <div key={t} className="eg-lev" data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <span className="eg-lev__n mono">{String(i + 1).padStart(2, '0')}</span>
              <h3>{t}</h3><p>{p}</p>
              <div className="eg-lev__list">
                {list.map(([l, s]) => s ? <a key={l} href={`/services/digital-marketing/${s}`}>{l} ↗</a> : <span key={l}>{l}</span>)}
              </div>
            </div>
          ))}
        </div>
        <p className="eg-shop mono">Need the store itself rebuilt or sped up? <a href="/shopify-growth-agency">See our Shopify services ↗</a></p>
      </section>

      {/* 03 — Store maths. */}
      <section className="section wrap">
        <DvHead n="03" total={T} label="The numbers we plan around" title={<>{'Know what a customer '}<span className="it">is worth</span></>} lead="Before we scale spend, we work out what you can afford to pay for a customer and still make money." />
        <div className="eg-math" data-reveal="">
          {MATH.map(([t, p, k], i) => (
            <div key={t} className="eg-math__c" style={{ '--i': i }}>
              <span className="eg-math__k">{k}</span><b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <MkHonest n="04" total={T} />

      <DvProof n="05" total={T} title={<>{'Store results, '}<span className="it">measured</span></>} lead="Results from our ecommerce work, each measured against a stated baseline." items={MK_PROOF} />

      <MkModels n="06" total={T} title={<>{'Audit, plan, '}<span className="it">then grow</span></>} />

      <SeoGuide s={SEO} />


      <DvFaq n="07" total={T} title={<>{'Ecommerce growth '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="Ecommerce growth marketing" title={<>{'Get a free '}<span className="it">growth plan</span></>} lead="Tell us about your store. We’ll reply with the lever we’d pull first and a time for a free call." ask="What’s holding growth back?" extra={['site', 'Your store URL']}
        groups={[
          ['Platform', 'platform', 'radio', [['shopify', 'Shopify', true], ['plus', 'Shopify Plus'], ['woo', 'WooCommerce'], ['other', 'Other']]],
          ['Monthly revenue', 'rev', 'radio', [['lt50k', 'Under £50k', true], ['50-250k', '£50k–250k'], ['250k+', '£250k+']]],
        ]} cta="Get my plan" />

      <MkSiblings pick={['meta-ads', 'email-sms-marketing', 'conversion-rate-optimization', 'google-ads', 'tiktok-ads', 'web-analytics-data-tracking']} />

      <CtaBand title={<>{'Grow the profit, '}<span className="it">not the chaos.</span></>} text="Book a free 30-minute call. We’ll review your store and channels and show where growth would come from first." cta="Get a free growth plan" />
      <DvSticky label="Get a free growth plan" />
    </SvcPage>
  );
}

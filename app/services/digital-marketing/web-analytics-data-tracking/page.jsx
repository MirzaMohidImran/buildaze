import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { MkCrumb, MkNav, MkSiblings, MkModels, MkHonest, MkProve, MkIsYou } from '@/components/svc/mkt/MkKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { MKT_SEO } from '@/components/svc/mkt/mktSeo';

const SEO = MKT_SEO['web-analytics-data-tracking'];
export const metadata = seoMeta(SEO);

const T = '08';

const EVENTS = [
  ['page_view', '/boots/ridge-trail', ['GA4']],
  ['view_item', 'Ridge Trail GTX · £129', ['GA4', 'Meta']],
  ['add_to_cart', '1 item · £129', ['GA4', 'Meta', 'Ads']],
  ['begin_checkout', 'cart · £129', ['GA4', 'Meta']],
  ['purchase', 'order #4821 · £129', ['GA4', 'Meta', 'Ads']],
];

const PROBLEMS = [
  ['GA4, Meta and our store all show different numbers.', 'One tracking plan, set up the same way everywhere, checked against real orders.'],
  ['We don’t know which channel brings sales.', 'Conversions tied to source and campaign, so budget follows results.'],
  ['Cookie banners broke our tracking.', 'Consent mode set up properly, so you stay compliant and keep modelled data.'],
  ['Nobody looks at the reports.', 'One simple dashboard with the five numbers that matter, updated automatically.'],
];

const STACK = [
  ['Dashboards', 'Looker Studio or your BI tool — the numbers that matter, in one place'],
  ['Platforms', 'GA4, Google Ads, Meta, TikTok and LinkedIn, all fed the same events'],
  ['Server-side', 'Server-side tagging and Conversions APIs for accuracy and speed'],
  ['Tag manager', 'Google Tag Manager, organised and documented'],
  ['Consent', 'Consent banner and consent mode v2, set up to the rules'],
];

const PLAN = [
  ['generate_lead', 'Quote form sent', 'form_name, service', 'GA4 · Ads · Meta'],
  ['book_call', 'Calendar booking done', 'call_type', 'GA4 · Ads'],
  ['purchase', 'Order confirmed', 'value, items, order_id', 'GA4 · Ads · Meta · TikTok'],
  ['sign_up', 'Trial started', 'plan', 'GA4 · LinkedIn'],
];

const FAQ = [
  ['Why don’t our numbers match?', 'Usually duplicate tags, missing events, blocked cookies or different attribution rules. We audit everything and fix it at the source.'],
  ['Do we need server-side tracking?', 'If you spend meaningfully on ads, often yes. It improves accuracy and lets platforms like Meta optimise better. We’ll tell you if it’s worth it for you.'],
  ['Is our tracking GDPR-compliant?', 'We set up a proper consent banner and consent mode so tags respect each visitor’s choice. We’re not lawyers, so we’ll flag anything your legal team should check.'],
  ['Can you build us a dashboard?', 'Yes, usually in Looker Studio, showing leads or sales by channel against your goals, updated automatically.'],
  ['Do you work with Shopify?', 'Yes. We set up GA4, Meta and Google Ads tracking on Shopify properly, including checkout events.'],
  ['How long does a tracking setup take?', 'An audit takes about a week. Most setups are done in two to four weeks, depending on how many platforms are involved.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function AnalyticsPage() {
  return (
    <SvcPage body="page-dv page-mk page-an">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Digital marketing', '/services/digital-marketing'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — a live event stream: every step tracked, consented and sent to each platform. */}
      <section className="dv-hero">
        <MkCrumb current="Analytics & tracking" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'Analytics and tracking: numbers you '}<span className="it">can trust.</span></h1>
            <p className="dv-hero__lead" data-reveal="">GA4, tag manager, server-side tracking and consent set up properly — so every lead and sale is tied to the channel that earned it.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a free tracking audit</DvBtn>
              <DvBtn href="#plan" ghost>See a tracking plan ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'GA4 · GTM · server-side', 'Consent mode v2', 'Shopify checkout tracking']} />
          </div>
          <div className="an-con mono" data-reveal="scale" aria-label="Sample event stream from a store visit to a purchase">
            <div className="an-con__hd"><span><i className="an-live"></i>Live events</span><em>Sample</em></div>
            <div className="an-con__consent">✓ Consent given · analytics + ads</div>
            {EVENTS.map(([e, d, to], i) => (
              <div key={e} className={`an-ev${e === 'purchase' ? ' an-ev--buy' : ''}`} style={{ '--i': i }}>
                <span className="an-ev__t">{`0${i}:1${i * 2}`}</span>
                <b>{e}</b>
                <span className="an-ev__d">{d}</span>
                <span className="an-ev__to">{to.map((x) => <i key={x}>{x}</i>)}</span>
              </div>
            ))}
            <div className="an-con__ft"><span>Matched to store order</span><b>✓ 1 : 1</b></div>
          </div>
        </div>
      </section>

      <MkNav current="web-analytics-data-tracking" />


      <SeoAnswer s={SEO} />

      <MkIsYou n="01" total={T} title={<>{'Stop guessing '}<span className="it">what works</span></>} lead="If your numbers don’t agree, every marketing decision is a guess. These are the usual causes." items={PROBLEMS} />

      {/* 02 — The stack. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="The tracking stack" title={<>{'Built from '}<span className="it">the ground up</span></>} lead="Five layers, set up in order. Get the bottom right and everything above it can be trusted." />
        <div className="an-stack">
          {STACK.map(([t, p], i) => (
            <div key={t} className="an-layer" data-reveal="" style={{ '--i': i, '--d': `${i * 0.06}s` }}>
              <b>{t}</b><p>{p}</p><span className="mono">L{STACK.length - i}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Tracking plan. */}
      <section className="section wrap" id="plan">
        <DvHead n="03" total={T} label="The tracking plan" title={<>{'Every event, '}<span className="it">written down</span></>} lead="You get a tracking plan: each action we measure, when it fires, what it records and where it goes. No more mystery tags." />
        <div className="an-plan dv-card" data-reveal="">
          <div className="an-plan__hd mono"><span>Event</span><span>Fires when</span><span>Records</span><span>Sent to</span></div>
          {PLAN.map(([e, w, r, s], i) => (
            <div key={e} className="an-plan__r" style={{ '--i': i }}>
              <code className="mono">{e}</code><span>{w}</span><span className="mono">{r}</span><span className="mono">{s}</span>
            </div>
          ))}
          <p className="an-plan__note mono">Sample tracking plan.</p>
        </div>
      </section>

      <MkHonest n="04" total={T} />

      <MkProve n="05" total={T} title={<>{'Checked against '}<span className="it">real orders</span></>} kpis={['Tracked vs. real orders or leads', 'Events firing correctly', 'Consent rate', 'Conversions sent to ad platforms', 'Dashboard updated automatically']} />

      <MkModels n="06" total={T} title={<>{'Audit first, '}<span className="it">then fix</span></>} />

      <SeoGuide s={SEO} />


      <DvFaq n="07" total={T} title={<>{'Tracking '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="Analytics & tracking" title={<>{'Get a free '}<span className="it">tracking audit</span></>} lead="Tell us your site and the tools you use. We’ll check your setup and reply with what’s broken or missing." ask="What’s wrong with your numbers today?" extra={['site', 'Your website']}
        groups={[
          ['Tools in use', 'tools', 'checkbox', [['ga4', 'GA4'], ['gtm', 'Tag Manager'], ['meta', 'Meta pixel'], ['ads', 'Google Ads'], ['shopify', 'Shopify'], ['unsure', 'Not sure']]],
        ]} cta="Audit my tracking" />

      <MkSiblings pick={['conversion-rate-optimization', 'google-ads', 'meta-ads', 'ecommerce-growth-marketing', 'seo', 'linkedin-ads']} />

      <CtaBand title={<>{'Decide with data, '}<span className="it">not hunches.</span></>} text="Book a free 30-minute call. We’ll review your tracking and show what to fix first." cta="Get a free tracking audit" />
      <DvSticky label="Get a free tracking audit" />
    </SvcPage>
  );
}

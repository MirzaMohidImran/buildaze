import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { MkCrumb, MkNav, MkSiblings, MkModels, MkHonest, MkProve } from '@/components/svc/mkt/MkKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { MKT_SEO } from '@/components/svc/mkt/mktSeo';

const SEO = MKT_SEO['tiktok-ads'];
export const metadata = seoMeta(SEO);

const T = '08';

const BEATS = [
  ['0–3s', 'Hook', 'Stop the thumb'],
  ['3–10s', 'Show it', 'The product in use'],
  ['10–20s', 'Proof', 'Review, result, reaction'],
  ['20s+', 'Ask', 'One clear next step'],
];

const FIT = [
  ['Good fit', ['You sell a product people can see in action', 'Your buyers are roughly 18–40', 'You can film or send product for creators', 'You run a Shopify or online store']],
  ['Not yet', ['Your product needs a long explanation', 'Your buyers are mostly senior B2B decision-makers', 'You can’t produce any video at all', 'You have no way to track sales yet']],
];

const SYSTEM = [
  ['Hook library', 'We write and test dozens of opening lines and first frames. The hook decides most of the result.'],
  ['Creator content', 'We brief creators to film natural, honest videos with your product, then edit them into ads.'],
  ['Spark Ads', 'Promote real posts from your account or creators, keeping the likes and comments.'],
  ['Catalogue & Shop', 'Your Shopify catalogue connected for product ads and TikTok Shop, where it fits.'],
];

const FAQ = [
  ['Is TikTok only for young people?', 'Its audience is younger than Facebook’s on average, but it’s broad. We check whether your buyers are there before recommending it.'],
  ['Do we need to dance or follow trends?', 'No. The best ads look native to the platform: honest, quick, product-led videos. Trends are optional.'],
  ['Who makes the videos?', 'We plan hooks and scripts, brief creators or your team, and edit the final ads. You approve everything before it runs.'],
  ['Does TikTok work with Shopify?', 'Yes. We connect your Shopify catalogue for product ads, set up the TikTok pixel and Events API, and can help with TikTok Shop.'],
  ['What budget do we need?', 'Enough to test several creatives at once. We recommend a starting budget in your plan. Ad spend is paid straight to TikTok.'],
  ['Do you guarantee sales?', 'No. We guarantee steady creative testing, clean tracking and honest reporting against your baseline.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function TiktokAdsPage() {
  return (
    <SvcPage body="page-dv page-mk page-tt">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Digital marketing', '/services/digital-marketing'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — a vertical video with a hook timeline playing through. */}
      <section className="dv-hero">
        <MkCrumb current="TikTok Ads" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'TikTok ads that win the first '}<span className="it">three seconds.</span></h1>
            <p className="dv-hero__lead" data-reveal="">TikTok Ads built around the hook: short, honest product videos made with creators, connected to your store and measured in tracked sales.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a free TikTok plan</DvBtn>
              <DvBtn href="#fit" ghost>Is TikTok right for us? ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Creator content & editing', 'Shopify catalogue ready', 'Pixel + Events API']} />
          </div>
          <div className="tt-hero" data-reveal="scale" aria-label="Sample vertical video ad with a four-part timeline">
            <div className="tt-phone">
              <div className="tt-phone__vid" aria-hidden="true"><i className="tt-blob"></i><i className="tt-blob tt-blob--2"></i></div>
              <div className="tt-phone__prog" aria-hidden="true"><i></i></div>
              <div className="tt-phone__cap">
                <b>@yourbrand</b>
                <p>POV: you finally found a water bottle that doesn’t leak in your bag</p>
                <span className="tt-phone__shop">Shop now</span>
              </div>
              <div className="tt-phone__side" aria-hidden="true"><i>♥</i><i>✎</i><i>↗</i></div>
            </div>
            <ol className="tt-beats">
              {BEATS.map(([t, k, p], i) => (
                <li key={k} style={{ '--i': i }}><span className="mono">{t}</span><b>{k}</b><em>{p}</em></li>
              ))}
            </ol>
            <span className="tt-hero__tag mono">Sample</span>
          </div>
        </div>
      </section>

      <MkNav current="tiktok-ads" />


      <SeoAnswer s={SEO} />

      {/* 01 — Fit. */}
      <section className="section wrap" id="fit">
        <DvHead n="01" total={T} label="Is it right for you?" title={<>{'Honest answer '}<span className="it">first</span></>} lead="TikTok can be brilliant or a waste of money. Here’s how we tell the difference before you spend." />
        <div className="tt-fit">
          {FIT.map(([t, list], i) => (
            <div key={t} className={`tt-fit__c${i === 0 ? ' tt-fit__c--yes' : ''}`} data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <h3>{t}</h3>
              <ul>{list.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — Creative system. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="The creative system" title={<>{'Content that '}<span className="it">doesn’t look like an ad</span></>} lead="On TikTok, the video is the targeting. These four pieces keep fresh, native ads coming." />
        <div className="tt-sys">
          {SYSTEM.map(([t, p], i) => (
            <div key={t} className="tt-sys__c" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
              <span className="tt-sys__n mono">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Hook tests. */}
      <section className="section wrap">
        <div className="tt-hooks">
          <div>
            <DvHead n="03" total={T} label="Hook testing" title={<>{'Same video, '}<span className="it">new first line</span></>} />
            <p className="tt-hooks__p">Often the fastest win is not a new video but a new opening. We test several hooks on the same footage and keep the one that holds attention.</p>
          </div>
          <div className="tt-hk dv-card" data-reveal="" aria-label="Sample hook test results">
            <span className="tt-hk__hd mono"><span>Hook test · same footage</span><em>Sample</em></span>
            {[['“Stop buying water bottles that leak”', 72], ['“I tested 6 bottles so you don’t have to”', 88], ['“This is why my bag is always wet”', 41]].map(([h, w], i) => (
              <div key={h} className={`tt-hk__r${w === 88 ? ' is-win' : ''}`} style={{ '--i': i, '--w': `${w}%` }}>
                <span>{h}</span><span className="tt-hk__bar" aria-hidden="true"><i></i></span><span className="mono">{w === 88 ? 'Keep' : 'Retire'}</span>
              </div>
            ))}
            <span className="tt-hk__ft mono">Bar = share of viewers still watching at 3 seconds</span>
          </div>
        </div>
      </section>

      <MkHonest n="04" total={T} />

      <MkProve n="05" total={T} kpis={['Cost per purchase', 'Return on ad spend (tracked orders)', '3-second view rate by hook', 'New customers from TikTok', 'Creative tested per month']} />

      <MkModels n="06" total={T} title={<>{'Test small, '}<span className="it">then scale</span></>} />

      <SeoGuide s={SEO} />


      <DvFaq n="07" total={T} title={<>{'TikTok Ads '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="TikTok Ads" title={<>{'Get a free '}<span className="it">TikTok plan</span></>} lead="Tell us what you sell and who buys it. We’ll reply honestly about whether TikTok fits and how we’d start." ask="What do you sell, and to whom?" extra={['site', 'Your store']}
        groups={[
          ['Store platform', 'platform', 'radio', [['shopify', 'Shopify', true], ['woo', 'WooCommerce'], ['other', 'Other'], ['none', 'No store']]],
          ['Video content now', 'video', 'radio', [['none', 'None', true], ['some', 'Some'], ['lots', 'Plenty']]],
        ]} cta="Get my plan" />

      <MkSiblings pick={['meta-ads', 'ecommerce-growth-marketing', 'social-media-marketing', 'email-sms-marketing', 'web-analytics-data-tracking', 'conversion-rate-optimization']} />

      <CtaBand title={<>{'Stop the scroll. '}<span className="it">Start the sale.</span></>} text="Book a free 30-minute call. We’ll tell you honestly if TikTok fits and show the first hooks we’d test." cta="Get a free TikTok plan" />
      <DvSticky label="Get a free TikTok plan" />
    </SvcPage>
  );
}

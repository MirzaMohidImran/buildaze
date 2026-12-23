import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { MkCrumb, MkNav, MkSiblings, MkModels, MkHonest, MkProve, MkIsYou } from '@/components/svc/mkt/MkKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { MKT_SEO } from '@/components/svc/mkt/mktSeo';

const SEO = MKT_SEO['meta-ads'];
export const metadata = seoMeta(SEO);

const T = '08';

// Sample creative test in the hero.
const CREATIVES = [
  ['A', 'Static · product photo', 38, 'ma-cr--a'],
  ['B', 'UGC video · unboxing', 82, 'ma-cr--b', true],
  ['C', 'Carousel · 3 benefits', 54, 'ma-cr--c'],
];

const PROBLEMS = [
  ['Our ads worked for a month, then died.', 'A steady pipeline of new creative, so winners are replaced before they wear out.'],
  ['Meta says one number, our store says another.', 'Pixel and Conversions API set up properly, checked against real orders.'],
  ['We boost posts and hope.', 'A planned account: new audiences, retargeting and repeat buyers, each with its own message.'],
  ['We don’t have time to make ads.', 'We plan hooks, brief creators and edit ads, so you only approve.'],
];

const HOOKS = ['Problem first', 'Before / after', 'Customer review', 'Founder story'];
const FORMATS = ['Static', 'Short video', 'UGC', 'Carousel'];
const WIN = [[1, 2], [3, 1], [0, 3]];

const STAGES = [
  ['New people', 'Broad and lookalike audiences meet the brand', 'Hook-led video, UGC'],
  ['Warm visitors', 'Viewers and site visitors who didn’t buy', 'Reviews, offers, objections answered'],
  ['Customers', 'Past buyers, ready for the next order', 'New arrivals, bundles, loyalty'],
];

const FAQ = [
  ['How much should we spend on Meta Ads?', 'Enough for the algorithm to learn, which depends on your product price and goal. We suggest a starting budget in your plan. Ad spend is paid straight to Meta.'],
  ['Do you make the ads too?', 'Yes. We plan the angles and hooks, write scripts, brief creators and edit the final ads. You approve before anything goes live.'],
  ['Why don’t Meta’s numbers match our sales?', 'Usually because tracking is incomplete. We set up the pixel and Conversions API properly and compare results with your real orders.'],
  ['How often do you test new creative?', 'Every month at minimum, and more often for bigger budgets. Creative is the biggest lever on Meta today.'],
  ['Do you guarantee a return on ad spend?', 'No. We guarantee steady testing, clean tracking and honest reporting against your own numbers.'],
  ['Will we own the ad account?', 'Yes. The ad account, pixel and audiences stay in your Business Manager.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function MetaAdsPage() {
  return (
    <SvcPage body="page-dv page-mk page-ma">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Digital marketing', '/services/digital-marketing'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — a phone feed with three creatives tested; one wins. */}
      <section className="dv-hero">
        <MkCrumb current="Meta Ads" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'Facebook and Instagram ads they stop '}<span className="it">scrolling for.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Facebook and Instagram ads built on steady creative testing and clean tracking — so you know which ad sold, and always have the next one ready.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a free ads review</DvBtn>
              <DvBtn href="#tests" ghost>How we test ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Creative made in-house', 'Pixel + Conversions API', 'Account stays yours']} />
          </div>
          <div className="ma-stage" data-reveal="scale" aria-label="Sample creative test: three ads, one winner">
            <span className="ma-stage__tag mono">Sample test</span>
            <div className="ma-cards">
              {CREATIVES.map(([k, t, w, c, win], i) => (
                <div key={k} className={`ma-cr ${c}${win ? ' ma-cr--win' : ''}`} style={{ '--i': i }}>
                  <div className="ma-cr__top mono"><span className="ma-cr__av"></span>yourbrand · Sponsored</div>
                  <div className="ma-cr__img" aria-hidden="true">{win && <span className="ma-cr__play">▶</span>}<i></i></div>
                  <div className="ma-cr__ft"><span className="mono">Ad {k}</span><b>{t}</b><span className="ma-cr__bar"><i style={{ '--w': `${w}%` }}></i></span></div>
                  {win && <span className="ma-cr__badge mono">Winner · scale it</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MkNav current="meta-ads" />


      <SeoAnswer s={SEO} />

      <MkIsYou n="01" total={T} title={<>{'Ads that keep '}<span className="it">working</span></>} lead="What we hear most from brands before they move their Meta account to us." items={PROBLEMS} />

      {/* 02 — Creative test board. */}
      <section className="section wrap" id="tests">
        <div className="ma-board">
          <div>
            <DvHead n="02" total={T} label="Creative testing" title={<>{'Test the idea, '}<span className="it">then the format</span></>} />
            <p className="ma-board__p">Creative is the biggest lever on Meta. Every month we test new angles against new formats, keep the winners and retire the rest.</p>
            <ul className="ma-board__list">
              <li><b>New ads</b> tested every month, scaled to your budget</li>
              <li><b>One change at a time</b>, so we know what worked</li>
              <li><b>Winners recut</b> into new sizes and lengths</li>
            </ul>
          </div>
          <div className="ma-grid dv-card" data-reveal="" aria-label="Sample test board of hooks against formats">
            <span className="ma-grid__c ma-grid__c--hd mono">Angle ↓ / Format →</span>
            {FORMATS.map((f) => <span key={f} className="ma-grid__c ma-grid__c--hd mono">{f}</span>)}
            {HOOKS.map((h, r) => (
              <div key={h} className="ma-grid__row" style={{ display: 'contents' }}>
                <span className="ma-grid__c ma-grid__c--h">{h}</span>
                {FORMATS.map((f, c) => {
                  const win = WIN.some(([a, b]) => a === r && b === c);
                  return <span key={f} className={`ma-grid__c ma-grid__cell${win ? ' is-win' : ''}`} style={{ '--k': r * 4 + c }}><i></i></span>;
                })}
              </div>
            ))}
            <span className="ma-grid__note mono">Sample board · ● winning combinations</span>
          </div>
        </div>
      </section>

      {/* 03 — Audience stages. */}
      <section className="section wrap">
        <DvHead n="03" total={T} label="The account plan" title={<>{'Right message, '}<span className="it">right moment</span></>} lead="Three stages, three kinds of ad. Budget moves between them as results come in." />
        <div className="ma-stages">
          {STAGES.map(([t, p, c], i) => (
            <div key={t} className="ma-stg" data-reveal="" style={{ '--d': `${i * 0.08}s`, '--i': i }}>
              <span className="ma-stg__ring" aria-hidden="true"></span>
              <span className="mono">Stage {i + 1}</span>
              <h3>{t}</h3><p>{p}</p>
              <span className="ma-stg__c mono">Ads · {c}</span>
            </div>
          ))}
        </div>
      </section>

      <MkHonest n="04" total={T} />

      <MkProve n="05" total={T} kpis={['Cost per purchase or lead', 'Return on ad spend (tracked orders)', 'New vs returning customers', 'Click-through rate by creative', 'Ad frequency and fatigue']} />

      <MkModels n="06" total={T} title={<>{'Review, '}<span className="it">then scale</span></>} />

      <SeoGuide s={SEO} />


      <DvFaq n="07" total={T} title={<>{'Meta Ads '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="Meta Ads" title={<>{'Get a free '}<span className="it">ads review</span></>} lead="Tell us what you sell and your rough monthly ad budget. We’ll look at your account and creative and reply with what we’d change first." ask="What do you sell, and to whom?" extra={['site', 'Your website or store']}
        groups={[
          ['Monthly ad budget', 'budget', 'radio', [['lt2k', 'Under £2k', true], ['2-10k', '£2k–10k'], ['10k+', '£10k+'], ['none', 'Not running yet']]],
          ['Need creative?', 'creative', 'radio', [['yes', 'Yes', true], ['some', 'Some'], ['no', 'We have it']]],
        ]} cta="Review my ads" />

      <MkSiblings pick={['tiktok-ads', 'email-sms-marketing', 'ecommerce-growth-marketing', 'web-analytics-data-tracking', 'conversion-rate-optimization', 'google-ads']} />

      <CtaBand title={<>{'New ads. '}<span className="it">Every month.</span></>} text="Book a free 30-minute call. We’ll review your account and creative and show what we’d test first." cta="Get a free ads review" />
      <DvSticky label="Get a free ads review" />
    </SvcPage>
  );
}

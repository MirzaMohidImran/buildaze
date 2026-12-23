import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { MkCrumb, MkNav, MkSiblings, MkModels, MkHonest, MkProve, MkIsYou } from '@/components/svc/mkt/MkKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { MKT_SEO } from '@/components/svc/mkt/mktSeo';

const SEO = MKT_SEO['google-ads'];
export const metadata = seoMeta(SEO);

const T = '08';

const PROBLEMS = [
  ['We spend a lot and get very few leads.', 'We rebuild around high-intent searches and cut the terms that never convert.'],
  ['We can’t tell which keywords actually work.', 'Conversion tracking fixed first, so every lead and sale is tied to a keyword.'],
  ['Our agency set it up and disappeared.', 'Weekly search-term reviews, bid checks and ad tests — and a monthly call.'],
  ['Our ads bring the wrong people.', 'Tighter match types, negative keywords, locations and schedules.'],
];

const TYPES = [
  ['Search', 'Text ads for people typing what you sell.', 'Lead gen · services'],
  ['Shopping', 'Product ads with image and price, from your catalogue.', 'Online stores'],
  ['Performance Max', 'One campaign across Search, YouTube, Display and Maps.', 'Stores with good data'],
  ['Demand Gen & YouTube', 'Video and image ads that create demand before people search.', 'New products · brands'],
  ['Remarketing', 'Bring back visitors who didn’t buy or enquire.', 'Everyone'],
];

// Sample search terms report.
const TERMS = [
  ['emergency plumber manchester', '£84', '6', 'keep'],
  ['plumber jobs manchester', '£41', '0', 'neg'],
  ['how to fix a leaking tap diy', '£27', '0', 'neg'],
  ['boiler repair near me', '£66', '4', 'keep'],
  ['free plumbing course', '£19', '0', 'neg'],
];

const FAQ = [
  ['How much should we spend on Google Ads?', 'Enough to get meaningful data in your market, which depends on cost per click and your goals. We suggest a starting budget in your plan and adjust as results come in. Ad spend is paid straight to Google.'],
  ['How fast will we see results?', 'Ads can bring traffic within days. It usually takes a few weeks of data to tune bids, keywords and ads properly.'],
  ['Do you guarantee a return on ad spend?', 'No. Anyone who guarantees ROAS is guessing. We guarantee clean tracking, weekly optimisation and honest reporting.'],
  ['Will we own the Google Ads account?', 'Yes. The account and all data stay in your name. We work inside it with access you can remove any time.'],
  ['Do you also build landing pages?', 'Yes. Our design and development teams build fast, focused landing pages when the current site is holding ads back.'],
  ['Is PPC management the same as Google Ads?', 'PPC means pay-per-click advertising in general. Google Ads is the biggest PPC platform, and it’s where most of our PPC work happens.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function GoogleAdsPage() {
  return (
    <SvcPage body="page-dv page-mk page-ga">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Digital marketing', '/services/digital-marketing'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — query → ad → landing page → tracked conversion. */}
      <section className="dv-hero">
        <MkCrumb current="Google Ads (PPC)" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'Google Ads that show up the moment '}<span className="it">they search.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Google Ads and PPC management for buyers already looking for what you sell. Clean tracking, tight keywords and wasted spend cut every week.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a free ads audit</DvBtn>
              <DvBtn href="#waste" ghost>How we cut waste ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Search · Shopping · PMax', 'Account stays yours', 'Weekly optimisation']} />
          </div>
          <div className="ga-flow" data-reveal="scale" aria-label="Sample path from a search to a tracked conversion">
            <span className="ga-flow__line" aria-hidden="true"><i></i></span>
            <div className="ga-st" style={{ '--i': 0 }}><span className="ga-st__n mono">01 · Search</span><div className="ga-q"><span aria-hidden="true">⌕</span>emergency plumber manchester</div></div>
            <div className="ga-st" style={{ '--i': 1 }}><span className="ga-st__n mono">02 · Your ad</span>
              <div className="ga-ad"><span className="mono">Sponsored · yourplumbing.co.uk</span><b>24/7 Emergency Plumber — Here in 60 Minutes</b><p>Fixed call-out fee. Gas Safe engineers. Call now.</p></div>
            </div>
            <div className="ga-st" style={{ '--i': 2 }}><span className="ga-st__n mono">03 · Landing page</span>
              <div className="ga-lp"><i className="ga-lp__h"></i><i></i><i className="s"></i><span className="ga-lp__btn">Call now</span></div>
            </div>
            <div className="ga-st ga-st--on" style={{ '--i': 3 }}><span className="ga-st__n mono">04 · Tracked</span>
              <div className="ga-conv"><b>✓ Call · 3m 12s</b><span className="mono">keyword · ad · campaign recorded</span></div>
            </div>
            <span className="ga-flow__tag mono">Sample</span>
          </div>
        </div>
      </section>

      <MkNav current="google-ads" />


      <SeoAnswer s={SEO} />

      <MkIsYou n="01" total={T} title={<>{'Pay for clicks '}<span className="it">that buy</span></>} lead="Most accounts we audit leak budget in the same four ways." items={PROBLEMS} />

      {/* 02 — Campaign types. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="Campaigns we run" title={<>{'The right campaign '}<span className="it">for the job</span></>} lead="We pick campaign types by goal and data, not by what’s new. Most accounts need two or three." />
        <div className="ga-types">
          {TYPES.map(([t, p, f], i) => (
            <div key={t} className="ga-type" data-reveal="" style={{ '--d': `${i * 0.05}s` }}>
              <span className="ga-type__n mono">{String(i + 1).padStart(2, '0')}</span>
              <b>{t}</b><p>{p}</p><span className="ga-type__f mono">Best for · {f}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Wasted spend: search terms report. */}
      <section className="section wrap" id="waste">
        <div className="ga-waste">
          <div>
            <DvHead n="03" total={T} label="Cutting wasted spend" title={<>{'Every week, '}<span className="it">we read the search terms</span></>} />
            <p className="ga-waste__p">Google shows your ads for searches you never chose. We read the real search terms every week and block the ones that cost money and never convert.</p>
          </div>
          <div className="ga-terms dv-card" data-reveal="" aria-label="Sample search terms report">
            <div className="ga-terms__hd mono"><span>Search term</span><span>Cost</span><span>Leads</span><span>Action</span></div>
            {TERMS.map(([t, c, l, a], i) => (
              <div key={t} className={`ga-terms__r is-${a}`} style={{ '--i': i }}>
                <span className="ga-terms__t">{t}</span><span className="mono">{c}</span><span className="mono">{l}</span>
                <span className="ga-terms__a mono">{a === 'neg' ? 'Blocked' : 'Keep'}</span>
              </div>
            ))}
            <div className="ga-terms__ft mono"><span>Sample report · one week</span><b>£87 of waste blocked</b></div>
          </div>
        </div>
      </section>

      <MkHonest n="04" total={T} />

      <MkProve n="05" total={T} kpis={['Cost per lead or sale', 'Conversion rate', 'Search impression share', 'Wasted spend blocked', 'Revenue from tracked conversions']} />

      <MkModels n="06" total={T} title={<>{'Audit, '}<span className="it">then manage</span></>} />

      <SeoGuide s={SEO} />


      <DvFaq n="07" total={T} title={<>{'Google Ads '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="Google Ads" title={<>{'Get a free '}<span className="it">ads audit</span></>} lead="Tell us your goal and rough monthly ad budget. We’ll look at your account and reply with where money is leaking." ask="What do you want ads to bring in?" extra={['site', 'Your website']}
        groups={[
          ['Monthly ad budget', 'budget', 'radio', [['lt2k', 'Under £2k', true], ['2-10k', '£2k–10k'], ['10k+', '£10k+'], ['none', 'Not running yet']]],
        ]} cta="Audit my ads" />

      <MkSiblings pick={['web-analytics-data-tracking', 'conversion-rate-optimization', 'seo', 'meta-ads', 'local-seo', 'linkedin-ads']} />

      <CtaBand title={<>{'Less waste. '}<span className="it">More leads.</span></>} text="Book a free 30-minute call. We’ll review your account, show where budget is leaking and send a fixed quote." cta="Get a free ads audit" />
      <DvSticky label="Get a free ads audit" />
    </SvcPage>
  );
}

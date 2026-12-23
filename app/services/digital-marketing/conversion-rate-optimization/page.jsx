import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvProof, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { MkCrumb, MkNav, MkSiblings, MkModels, MkHonest, MkIsYou, MK_PROOF } from '@/components/svc/mkt/MkKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { MKT_SEO } from '@/components/svc/mkt/mktSeo';

const SEO = MKT_SEO['conversion-rate-optimization'];
export const metadata = seoMeta(SEO);

const T = '08';

const PROBLEMS = [
  ['We get traffic, but hardly any enquiries.', 'We find exactly where visitors drop off, then fix those pages first.'],
  ['Our ads are getting more expensive.', 'A better-converting site makes every click cheaper, across every channel.'],
  ['We redesigned the site and nothing changed.', 'Changes based on research and tested against the old version, not opinions.'],
  ['Our landing pages are slow and generic.', 'Fast, focused landing pages for each campaign, built by our own developers.'],
];

const FUNNEL = [
  ['Landing page', 100], ['Product or service page', 58], ['Form or cart', 21], ['Thank you', 6],
];

const RESEARCH = [
  ['Analytics', 'Where people drop off, by page and device'],
  ['Heatmaps & recordings', 'What they click, skip and struggle with'],
  ['Surveys', 'Why they didn’t buy, in their own words'],
  ['User tests', 'Real people trying to complete a task'],
  ['Speed & bugs', 'Slow pages, broken forms, mobile issues'],
];

const BACKLOG = [
  ['Shorter quote form (6 → 3 fields)', 'High', 'Low', 'Test 1'],
  ['Prices shown on service pages', 'High', 'Low', 'Test 2'],
  ['Reviews above the fold on mobile', 'Medium', 'Low', 'Test 3'],
  ['New checkout delivery options', 'High', 'High', 'Later'],
];

const FAQ = [
  ['How much traffic do we need for A/B testing?', 'Enough to reach a clear result in a few weeks. With lower traffic, we focus on research-led fixes and measure before and after instead of formal tests.'],
  ['What tools do you use?', 'GA4 for numbers, heatmap and recording tools like Microsoft Clarity or Hotjar, survey tools and an A/B testing tool that suits your site and budget.'],
  ['Do you design and build the changes?', 'Yes. Our designers and developers build the test variants and landing pages, so ideas don’t wait in a queue.'],
  ['Is CRO only for online stores?', 'No. We improve lead forms, booking flows, SaaS sign-ups and service pages too. For Shopify stores, we also have a dedicated Shopify CRO service.'],
  ['How long until we see results?', 'Quick fixes can show within weeks. A steady testing programme compounds over months.'],
  ['Do you guarantee a conversion lift?', 'No. Some tests lose, and that’s useful too. We guarantee careful research, honest results and a steady pace of tests.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function CroPage() {
  return (
    <SvcPage body="page-dv page-mk page-cr">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Digital marketing', '/services/digital-marketing'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — an A/B test: version A vs version B, B pulls ahead. */}
      <section className="dv-hero">
        <MkCrumb current="Conversion rate optimization" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'Conversion rate optimization: more customers from '}<span className="it">the same traffic.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Research, A/B tests and landing pages that turn more of your visitors into leads and sales. Every change designed and built by our own team, then measured.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a free CRO review</DvBtn>
              <DvBtn href="#leak" ghost>Find the leak ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Design & dev in-house', 'Research before changes', 'Every test reported']} />
          </div>
          <div className="cr-ab" data-reveal="scale" aria-label="Sample A/B test where version B converts better">
            <div className="cr-ab__hd mono"><span>A/B test · quote page</span><em>Sample</em></div>
            <div className="cr-ab__pair">
              <div className="cr-v">
                <span className="cr-v__k mono">A · current</span>
                <div className="cr-pg"><i className="h"></i><i></i><i className="s"></i><span className="cr-pg__form"><i></i><i></i><i></i><i></i><i></i><i></i></span><span className="cr-pg__btn">Submit</span></div>
                <div className="cr-v__res"><span className="mono">Conversion</span><span className="cr-v__bar"><i style={{ '--w': '42%' }}></i></span></div>
              </div>
              <div className="cr-v cr-v--b">
                <span className="cr-v__k mono">B · new</span>
                <div className="cr-pg"><i className="h"></i><span className="cr-pg__stars">★★★★★ 212 reviews</span><span className="cr-pg__form"><i></i><i></i><i></i></span><span className="cr-pg__btn">Get my free quote</span></div>
                <div className="cr-v__res"><span className="mono">Conversion</span><span className="cr-v__bar"><i style={{ '--w': '74%' }}></i></span></div>
                <span className="cr-v__win mono">B ahead · keep testing to confirm</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MkNav current="conversion-rate-optimization" />


      <SeoAnswer s={SEO} />

      <MkIsYou n="01" total={T} title={<>{'Fix the site, '}<span className="it">every channel wins</span></>} lead="CRO makes SEO, ads and email all work harder, because more of their visitors turn into customers." items={PROBLEMS} />

      {/* 02 — Find the leak. */}
      <section className="section wrap" id="leak">
        <div className="cr-leak">
          <div>
            <DvHead n="02" total={T} label="Find the leak" title={<>{'Research first, '}<span className="it">then change</span></>} />
            <ul className="cr-res">
              {RESEARCH.map(([t, p], i) => <li key={t} style={{ '--i': i }}><b>{t}</b><span>{p}</span></li>)}
            </ul>
          </div>
          <div className="cr-fun dv-card" data-reveal="" aria-label="Sample funnel showing where visitors drop off">
            <span className="cr-fun__hd mono"><span>Funnel · last 30 days</span><em>Sample</em></span>
            {FUNNEL.map(([t, v], i) => (
              <div key={t} className={`cr-fun__r${i === 2 ? ' is-leak' : ''}`} style={{ '--v': `${v}%`, '--i': i }}>
                <span>{t}</span><span className="cr-fun__bar"><i></i></span><span className="mono">{v}</span>
              </div>
            ))}
            <span className="cr-fun__note mono">Biggest drop: product page → form. Fix this first.</span>
          </div>
        </div>
      </section>

      {/* 03 — Test backlog. */}
      <section className="section wrap">
        <DvHead n="03" total={T} label="The test roadmap" title={<>{'Biggest wins, '}<span className="it">smallest effort, first</span></>} lead="Every idea is scored on likely impact and effort, then tested in order. You always know what’s running and what’s next." />
        <div className="cr-back dv-card" data-reveal="">
          <div className="cr-back__hd mono"><span>Idea</span><span>Impact</span><span>Effort</span><span>Status</span></div>
          {BACKLOG.map(([t, imp, eff, st], i) => (
            <div key={t} className="cr-back__r" style={{ '--i': i }}>
              <span>{t}</span>
              <span className={`cr-back__t mono is-${imp.toLowerCase()}`}>{imp}</span>
              <span className={`cr-back__t mono is-e${eff.toLowerCase()}`}>{eff}</span>
              <span className={`cr-back__s mono${st === 'Test 1' ? ' is-live' : ''}`}>{st === 'Test 1' ? '● Running' : st}</span>
            </div>
          ))}
          <p className="cr-back__note mono">Sample roadmap for a home services company.</p>
        </div>
      </section>

      <MkHonest n="04" total={T} />

      <DvProof n="05" total={T} title={<>{'Small changes, '}<span className="it">measured</span></>} lead="Results from our store and product work, each measured against a stated baseline." items={MK_PROOF} />

      <MkModels n="06" total={T} title={<>{'Review, '}<span className="it">then test</span></>} />

      <SeoGuide s={SEO} />


      <DvFaq n="07" total={T} title={<>{'CRO '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="Conversion rate optimization" title={<>{'Get a free '}<span className="it">CRO review</span></>} lead="Send the page that matters most. We’ll reply with the three changes we’d test first and a time for a free call." ask="Which page or step loses the most people?" extra={['site', 'Page URL']}
        groups={[
          ['Site type', 'type', 'radio', [['leads', 'Lead gen', true], ['store', 'Online store'], ['saas', 'SaaS sign-up'], ['booking', 'Bookings']]],
          ['Monthly visitors', 'traffic', 'radio', [['lt10k', 'Under 10k', true], ['10-100k', '10k–100k'], ['100k+', '100k+']]],
        ]} cta="Review my page" />

      <MkSiblings pick={['web-analytics-data-tracking', 'google-ads', 'meta-ads', 'ecommerce-growth-marketing', 'seo', 'email-sms-marketing']} />

      <CtaBand title={<>{'Same traffic. '}<span className="it">More sales.</span></>} text="Book a free 30-minute call. We’ll look at your key page and show what we’d test first." cta="Get a free CRO review" />
      <DvSticky label="Get a free CRO review" />
    </SvcPage>
  );
}

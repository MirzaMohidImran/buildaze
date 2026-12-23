import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { MkCrumb, MkNav, MkSiblings, MkModels, MkHonest, MkProve, MkIsYou } from '@/components/svc/mkt/MkKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { MKT_SEO } from '@/components/svc/mkt/mktSeo';

const SEO = MKT_SEO['content-strategy'];
export const metadata = seoMeta(SEO);

const T = '08';

const NODES = [
  ['Pricing guide', 22, 20], ['vs. competitors', 76, 18], ['How it works', 82, 56], ['Case studies', 70, 88],
  ['Buyer FAQ', 26, 84], ['Getting started', 17, 56],
];

const PROBLEMS = [
  ['We publish blogs, but nobody reads them.', 'Every piece starts from a real search or buyer question, with a clear reason to exist.'],
  ['Our content doesn’t lead to sales.', 'We plan from the bottom of the funnel up: pricing, comparison and proof pages first.'],
  ['Topics are random and repeat each other.', 'Topic clusters, so each page has one job and supports the others.'],
  ['AI writing made our content sound generic.', 'Briefs built on your expertise, written and edited by people who know the subject.'],
];

const FUNNEL = [
  ['Ready to buy', 'Pricing, service and comparison pages', ['“X vs Y”', 'Pricing explained', 'Service pages'], 'Plan first'],
  ['Comparing options', 'Proof and detail that build confidence', ['Case studies', 'Buyer guides', 'Objection FAQs'], 'Plan second'],
  ['Learning', 'Helpful guides that earn trust and links', ['How-to guides', 'Checklists', 'Glossaries'], 'Plan third'],
];

const FAQ = [
  ['What’s the difference between content strategy and SEO?', 'SEO decides which searches matter and fixes the site. Content strategy decides what to publish, in what order, and how each piece leads to a sale. They work best together.'],
  ['Do you write the content?', 'Yes. Our writers create it from detailed briefs and interviews with your experts. You can also hand briefs to your own team.'],
  ['Do you use AI to write?', 'We use AI for research and outlines, never as the final writer. Every piece is written and edited by a person and checked for accuracy.'],
  ['How much content do we need?', 'Fewer, better pieces usually win. We plan a realistic number based on your goals and budget, starting with pages closest to a sale.'],
  ['How long until content brings results?', 'Pages that target ready-to-buy searches can show within weeks. Broader content usually builds over 3–6 months.'],
  ['Can you refresh our old content?', 'Yes. Updating and merging existing pages is often the fastest win, and it’s part of every audit.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function ContentStrategyPage() {
  return (
    <SvcPage body="page-dv page-mk page-ct">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Digital marketing', '/services/digital-marketing'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — a topic cluster: one pillar page with supporting pages lighting up. */}
      <section className="dv-hero">
        <MkCrumb current="Content strategy" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'Content marketing with '}<span className="it">a job to do.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Topic clusters, briefs and pages that answer what your buyers search and ask — planned around sales, written by people and built to show up in search and AI answers.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a free content plan</DvBtn>
              <DvBtn href="#funnel" ghost>What we publish first ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Written by people', 'Built with SEO', 'Planned around sales']} />
          </div>
          <div className="ct-map" data-reveal="scale" aria-label="Sample topic cluster around one pillar page">
            <span className="ct-map__tag mono">Sample cluster</span>
            <svg className="ct-map__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {NODES.map(([, x, y], i) => <line key={i} x1="50" y1="52" x2={x} y2={y} pathLength="1" className={i === 2 || i === 5 ? 'is-side' : undefined} style={{ '--i': i }} />)}
            </svg>
            <div className="ct-pillar"><span className="mono">Pillar page</span><b>Accounting software for small business</b></div>
            {NODES.map(([t, x, y], i) => (
              <span key={t} className={`ct-node${i === 2 || i === 5 ? ' ct-node--side' : ''}`} style={{ left: `${x}%`, top: `${y}%`, '--i': i }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      <MkNav current="content-strategy" />


      <SeoAnswer s={SEO} />

      <MkIsYou n="01" total={T} title={<>{'Less content, '}<span className="it">more results</span></>} lead="Most content problems come down to these four. Each has a clear fix." items={PROBLEMS} />

      {/* 02 — Bottom-up funnel. */}
      <section className="section wrap" id="funnel">
        <DvHead n="02" total={T} label="What we publish first" title={<>{'Start close '}<span className="it">to the sale</span></>} lead="Most agencies start with blog posts. We start with the pages buyers read right before they decide." />
        <div className="ct-fun">
          {FUNNEL.map(([t, p, ex, o], i) => (
            <div key={t} className="ct-fun__c" data-reveal="" style={{ '--d': `${i * 0.08}s`, '--i': i }}>
              <span className="ct-fun__o mono">{o}</span>
              <h3>{t}</h3><p>{p}</p>
              <div className="ct-fun__ex">{ex.map((x) => <span key={x} className="mono">{x}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — The brief. */}
      <section className="section wrap">
        <div className="ct-brief">
          <div>
            <DvHead n="03" total={T} label="Every piece starts with a brief" title={<>{'Planned before '}<span className="it">it’s written</span></>} />
            <p className="ct-brief__p">Each page gets a one-page brief: who it’s for, what they searched, what they need to know and where it should lead. That’s why our content doesn’t sound generic.</p>
          </div>
          <div className="ct-doc" data-reveal="" aria-label="Example content brief">
            <div className="ct-doc__hd mono"><span>Content brief</span><em>Example</em></div>
            <h4>Xero vs. YourBrand: which is better for freelancers?</h4>
            {[['Reader', 'Freelancer comparing tools, close to buying'], ['Search', 'xero alternative for freelancers'], ['Must answer', 'Price, VAT returns, bank feeds, switching'], ['Proof', 'Customer quote, feature table'], ['Leads to', 'Free trial page']].map(([k, v], i) => (
              <div key={k} className="ct-doc__r" style={{ '--i': i }}><span className="mono">{k}</span><span>{v}</span></div>
            ))}
          </div>
        </div>
      </section>

      <MkHonest n="04" total={T} />

      <MkProve n="05" total={T} kpis={['Organic clicks to new pages', 'Enquiries influenced by content', 'Pages ranking in the top 10', 'Mentions in AI answers', 'Time on page and scroll depth']} />

      <MkModels n="06" total={T} title={<>{'Plan first, '}<span className="it">then publish</span></>} />

      <SeoGuide s={SEO} />


      <DvFaq n="07" total={T} title={<>{'Content '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="Content strategy" title={<>{'Get a free '}<span className="it">content plan</span></>} lead="Tell us who you sell to and what you publish today. We’ll reply with the first five pages we’d create." ask="Who do you sell to?" extra={['site', 'Your website']}
        groups={[
          ['Content today', 'now', 'radio', [['none', 'Very little', true], ['blog', 'A blog'], ['lots', 'Lots, not working']]],
          ['Need writing?', 'writing', 'radio', [['yes', 'Yes', true], ['plan', 'Plan only']]],
        ]} cta="Get my plan" />

      <MkSiblings pick={['seo', 'ai-search-optimization', 'linkedin-ads', 'social-media-marketing', 'email-sms-marketing', 'conversion-rate-optimization']} />

      <CtaBand title={<>{'Publish less. '}<span className="it">Sell more.</span></>} text="Book a free 30-minute call. We’ll review your content and show the first pages we’d create or fix." cta="Get a free content plan" />
      <DvSticky label="Get a free content plan" />
    </SvcPage>
  );
}

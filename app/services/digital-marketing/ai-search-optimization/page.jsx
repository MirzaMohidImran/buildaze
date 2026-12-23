import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { MkCrumb, MkNav, MkSiblings, MkModels, MkHonest, MkProve } from '@/components/svc/mkt/MkKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { MKT_SEO } from '@/components/svc/mkt/mktSeo';

const SEO = MKT_SEO['ai-search-optimization'];
export const metadata = seoMeta(SEO);

const T = '08';

const ENGINES = ['ChatGPT', 'Gemini', 'Perplexity', 'AI Overviews', 'Copilot'];

const COMPARE = [
  ['Goal', 'Rank a page in the top 10', 'Be named and cited in the answer'],
  ['What wins', 'Keywords, links, page speed', 'Clear facts, consistent brand info, trusted mentions'],
  ['Where it shows', 'A list of ten blue links', 'One answer, a few sources'],
  ['How it’s measured', 'Rankings and clicks', 'Mentions, citations and AI referral visits'],
];

const WORK = [
  ['AI visibility audit', 'We test the questions your buyers ask AI tools and record who gets mentioned today.'],
  ['Brand facts clean-up', 'One clear, consistent story about what you do, for whom and where, across your site and profiles.'],
  ['Answer-ready pages', 'Comparison, pricing, FAQ and “best for” pages written so AI can quote them accurately.'],
  ['Mentions on trusted sites', 'Reviews, directories, lists and partner pages that AI tools already rely on.'],
  ['Technical access', 'Structured data, clean HTML and crawler settings so AI systems can read your pages.'],
];

// Sample prompt tracker.
const PROMPTS = [
  ['best accounting software for freelancers', [1, 1, 0, 1, 0]],
  ['xero alternatives for small business', [1, 0, 1, 1, 1]],
  ['cheapest invoicing tool uk', [0, 1, 1, 0, 0]],
  ['accounting app with bank feeds', [1, 1, 1, 1, 0]],
];

const HONEST = [
  ['Nobody controls AI answers', 'Answers change by model, user and day. We improve your odds and track them honestly, prompt by prompt.'],
  ['Built on real SEO', 'AI tools lean on the same trusted pages search engines do. No tricks, no hidden text, no spam.'],
  ['Your brand, your accounts', 'Profiles, content and tracking stay in your name. Leave any time and keep everything.'],
  ['Plain-language reports', 'Which prompts mention you, which don’t, what we changed and what’s next.'],
];

const FAQ = [
  ['What are GEO and AEO?', 'Generative engine optimization and answer engine optimization. Both mean the same thing in practice: making your brand easy for AI tools to understand, trust and mention in their answers.'],
  ['Is this different from SEO?', 'It builds on SEO. Strong, crawlable pages still matter, but AI answers also weigh clear facts, consistent brand information and mentions on sites they trust.'],
  ['Can you guarantee ChatGPT will recommend us?', 'No. Nobody controls AI answers. We track a fixed set of prompts every month so you can see your share of mentions move.'],
  ['How do you measure results?', 'Mentions and citations across a fixed set of buyer prompts in several AI tools, plus AI referral visits and leads in your analytics.'],
  ['How long does it take?', 'Brand facts and page fixes can be picked up within weeks. Mentions on other sites and broader visibility usually build over a few months.'],
  ['Do we need this if we already do SEO?', 'If your buyers ask AI tools for recommendations, yes. It’s usually an add-on to SEO work rather than a separate project.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function AiSearchPage() {
  return (
    <SvcPage body="page-dv page-mk page-as">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Digital marketing', '/services/digital-marketing'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — an AI answer that cites your brand. */}
      <section className="dv-hero">
        <MkCrumb current="AI search optimization" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'AI SEO: be the brand '}<span className="it">AI recommends.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Buyers now ask ChatGPT, Gemini and Google’s AI Overviews what to buy. We help those tools understand, trust and cite your brand — and track it prompt by prompt.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a free AI visibility check</DvBtn>
              <DvBtn href="#tracker" ghost>See how we track it ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'SEO + AI under one roof', 'Prompt-level tracking', 'No tricks, no spam']} />
          </div>
          <div className="as-chat" data-reveal="scale" aria-label="Sample AI answer that mentions and cites your brand">
            <div className="as-chat__hd mono"><span>AI assistant</span><em>Sample</em></div>
            <div className="as-chat__q">What’s the best accounting software for a small UK business?</div>
            <div className="as-chat__a">
              <span className="as-chat__think mono"><i></i><i></i><i></i> Searching 14 sources</span>
              <p>For most small UK businesses, <mark>YourBrand</mark> is a strong pick: it handles invoices, VAT returns and bank feeds in one place, and has a free trial <sup>1</sup>. Larger teams often compare it with two bigger suites <sup>2</sup>.</p>
              <div className="as-chat__src">
                <span className="as-src as-src--you mono"><b>1</b>yourbrand.com</span>
                <span className="as-src mono"><b>2</b>review-site.com</span>
                <span className="as-src mono"><b>3</b>forum.example</span>
              </div>
            </div>
            <div className="as-chat__eng">
              {ENGINES.map((e, i) => <span key={e} className="as-eng mono" style={{ '--i': i }}>{e}</span>)}
            </div>
          </div>
        </div>
      </section>

      <MkNav current="ai-search-optimization" />


      <SeoAnswer s={SEO} />

      {/* 01 — Classic SEO vs AI search. */}
      <section className="section wrap">
        <DvHead n="01" total={T} label="Why it matters now" title={<>{'Search became '}<span className="it">an answer</span></>} lead="More buyers skip the list of links and read one AI answer. If you aren’t in it, you aren’t on the shortlist." />
        <div className="as-cmp" data-reveal="">
          <div className="as-cmp__hd"><span></span><span className="mono">Classic SEO</span><span className="mono as-cmp__on">AI search</span></div>
          {COMPARE.map(([k, a, b], i) => (
            <div key={k} className="as-cmp__r" style={{ '--i': i }}>
              <span className="mono">{k}</span><span>{a}</span><span className="as-cmp__on">{b}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — What we do. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="What we do" title={<>{'Make your brand '}<span className="it">easy to cite</span></>} lead="Five pieces of work that make AI tools more likely to mention you, and to describe you correctly." />
        <div className="as-work">
          {WORK.map(([t, p], i) => (
            <div key={t} className={`as-work__c${i === 0 ? ' as-work__c--lead' : ''}`} data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Prompt tracker. */}
      <section className="section wrap" id="tracker">
        <DvHead n="03" total={T} label="Prompt tracker" title={<>{'See exactly '}<span className="it">where you show up</span></>} lead="We agree a fixed set of buyer prompts with you, then check them across AI tools every month." />
        <div className="as-track dv-card" data-reveal="" aria-label="Sample prompt tracker table">
          <div className="as-track__hd mono"><span>Buyer prompt</span>{ENGINES.map((e) => <span key={e}>{e}</span>)}</div>
          {PROMPTS.map(([q, hits], i) => (
            <div key={q} className="as-track__r" style={{ '--i': i }}>
              <span className="as-track__q">“{q}”</span>
              {hits.map((h, j) => <span key={j} className={`as-track__c${h ? ' is-yes' : ''}`} style={{ '--j': j }} aria-label={`${ENGINES[j]}: ${h ? 'mentioned' : 'not mentioned'}`}><i></i></span>)}
            </div>
          ))}
          <div className="as-track__ft mono"><span>Sample data · ● mentioned ○ not yet</span><b>Share of mentions · 60%</b></div>
        </div>
      </section>

      <MkHonest n="04" total={T} items={HONEST} />

      <MkProve n="05" total={T} kpis={['Mentions across tracked prompts', 'Citations linking to your site', 'Visits from AI tools (GA4)', 'Branded searches on Google', 'Leads from AI referrals']} />

      <MkModels n="06" total={T} title={<>{'Check first, '}<span className="it">then improve</span></>} />

      <SeoGuide s={SEO} />


      <DvFaq n="07" total={T} title={<>{'AI search '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="AI search optimization" title={<>{'Get a free '}<span className="it">AI visibility check</span></>} lead="Tell us your brand and three questions your buyers ask. We’ll test them in AI tools and reply with what we found." ask="Which questions do your buyers ask AI?" extra={['site', 'Your website']}
        groups={[
          ['Doing SEO already?', 'seo', 'radio', [['yes', 'Yes', true], ['no', 'No'], ['unsure', 'Not sure']]],
        ]} cta="Check my visibility" />

      <MkSiblings pick={['seo', 'content-strategy', 'local-seo', 'web-analytics-data-tracking', 'conversion-rate-optimization', 'social-media-marketing']} />

      <CtaBand title={<>{'Get on the '}<span className="it">AI shortlist.</span></>} text="Book a free 30-minute call. We’ll show which AI tools mention you today and what would change that." cta="Get a free AI visibility check" />
      <DvSticky label="Free AI visibility check" />
    </SvcPage>
  );
}

import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { MkCrumb, MkNav, MkSiblings, MkModels, MkHonest, MkProve, MkIsYou } from '@/components/svc/mkt/MkKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { MKT_SEO } from '@/components/svc/mkt/mktSeo';

const SEO = MKT_SEO['seo'];
export const metadata = seoMeta(SEO);

const T = '08';

// Sample search results; "yours" climbs from 4th to 1st.
const SERP = [
  ['competitor-one.com', 'Small business accounting software — compare plans'],
  ['bigdirectory.com', '10 best accounting tools for 2026'],
  ['competitor-two.io', 'Online bookkeeping for freelancers'],
];

const PROBLEMS = [
  ['Our most important pages barely get seen.', 'We map every money keyword to one page, then fix and strengthen those pages first.'],
  ['People land on the site but don’t get what we do.', 'Clearer page titles, headings and copy that match what the searcher wanted.'],
  ['Google isn’t indexing half our pages.', 'A technical audit finds crawl, speed and indexing blockers — and our developers fix them.'],
  ['We post blogs, but nothing moves.', 'A content plan built around buyer questions, not random topics.'],
];

const SCOPE = [
  ['Audit & priorities', 'Technical, on-page and content review with a ranked fix list.'],
  ['Keyword & intent map', 'Which searches matter, and which page should win each one.'],
  ['On-page improvements', 'Titles, headings, copy, internal links and structured data.'],
  ['Technical fixes', 'Speed, indexing, redirects and site structure, implemented by our devs.'],
  ['Content plan', 'New and refreshed pages, prioritised by how close they are to a sale.'],
];

const MAP = [
  ['accounting software for small business', 'Buy', '/product', 'Fix'],
  ['invoice software uk', 'Buy', '/invoicing', 'New'],
  ['how to do bookkeeping for a small business', 'Learn', '/guides/bookkeeping', 'New'],
  ['xero alternative', 'Compare', '/compare/xero', 'New'],
  ['accounting software pricing', 'Buy', '/pricing', 'Keep'],
];

const FAQ = [
  ['Can you guarantee first-page rankings?', 'No. Nobody controls Google’s results, and anyone who promises rankings is guessing. We guarantee the work, the tracking and honest reporting.'],
  ['Do we need an audit or ongoing SEO?', 'If you’ve never had a proper audit, start there. If the basics are solid and you want steady growth, a monthly plan makes more sense. We’ll tell you which fits after a look.'],
  ['How long does SEO take?', 'Technical fixes can show within weeks. Content and authority usually take 3–6 months to build. Your plan shows what to expect when.'],
  ['Do you implement the fixes or just recommend them?', 'We implement. Our developers handle technical changes, and our writers handle content, so the audit doesn’t sit in a drawer.'],
  ['Do you offer link-building packages?', 'Not as a fixed package. Where links will help, we scope digital PR and partnerships separately and never buy spammy links.'],
  ['Is SEO the same as Google Ads?', 'No. SEO earns free organic traffic over time; Google Ads buys traffic now. Many clients use both, and we plan them together.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function SeoPage() {
  return (
    <SvcPage body="page-dv page-mk page-se">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Digital marketing', '/services/digital-marketing'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — a results page where your site climbs to the top. */}
      <section className="dv-hero">
        <MkCrumb current="SEO" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'SEO services that rank you for '}<span className="it">what buyers search.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Technical fixes, the right page for every money keyword, and content that answers real buyer questions. Measured in clicks and enquiries, not just rankings.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a free SEO review</DvBtn>
              <DvBtn href="#map" ghost>See how we plan it ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Fixes implemented by our devs', 'No first-page guarantees', 'Search Console reporting']} />
          </div>
          <div className="se-serp" data-reveal="scale" aria-label="Sample search results where your site moves to the top">
            <div className="se-serp__q"><span aria-hidden="true">⌕</span>accounting software for small business</div>
            <div className="se-serp__hd mono"><span>Search results</span><em>Sample</em></div>
            <div className="se-serp__list">
              <div className="se-res se-res--you">
                <span className="se-res__pos mono"><i>4</i><i>1</i></span>
                <div><span className="se-res__u mono">yourbrand.com › product</span><b>Accounting software built for small businesses</b><p>Invoices, VAT and bank feeds in one place. Free 30-day trial.</p></div>
              </div>
              {SERP.map(([u, t], i) => (
                <div key={u} className="se-res" style={{ '--i': i }}>
                  <span className="se-res__pos mono"><i>{i + 1}</i><i>{i + 2}</i></span>
                  <div><span className="se-res__u mono">{u}</span><b>{t}</b></div>
                </div>
              ))}
            </div>
            <div className="se-serp__ft mono"><span>Clicks · last 28 days</span><span className="se-spark" aria-hidden="true">{[20, 24, 22, 30, 34, 41, 46, 55, 62].map((h, i) => <i key={i} style={{ '--h': `${h}%`, '--i': i }}></i>)}</span></div>
          </div>
        </div>
      </section>

      <MkNav current="seo" />


      <SeoAnswer s={SEO} />

      <MkIsYou n="01" total={T} title={<>{'Traffic should '}<span className="it">bring buyers</span></>} lead="Four situations we see most. Each one has a clear fix." items={PROBLEMS} />

      {/* 02 — Scope as five stacked layers. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="What we do" title={<>{'Five layers, '}<span className="it">one plan</span></>} lead="We work from the foundation up, so nothing we publish is held back by a technical problem." />
        <div className="se-layers">
          {SCOPE.map(([t, p], i) => (
            <div key={t} className="se-layer" data-reveal="" style={{ '--i': i, '--d': `${i * 0.06}s` }}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Keyword-to-page map: the core deliverable. */}
      <section className="section wrap" id="map">
        <DvHead n="03" total={T} label="The keyword map" title={<>{'One search, '}<span className="it">one winning page</span></>} lead="The heart of every SEO plan: each search your buyers make, matched to the page that should rank, and what that page needs." />
        <div className="se-map dv-card" data-reveal="">
          <div className="se-map__hd mono"><span>Search</span><span>Intent</span><span>Page</span><span>Action</span></div>
          {MAP.map(([k, it, pg, a], i) => (
            <div key={k} className="se-map__r" style={{ '--i': i }}>
              <span className="se-map__k">{k}</span>
              <span className={`se-map__it mono is-${it.toLowerCase()}`}>{it}</span>
              <span className="se-map__pg mono">{pg}</span>
              <span className={`se-map__a mono is-${a.toLowerCase()}`}>{a}</span>
            </div>
          ))}
          <p className="se-map__note mono">Sample map for an accounting software company.</p>
        </div>
      </section>

      <MkHonest n="04" total={T} />

      <MkProve n="05" total={T} kpis={['Clicks from Google (non-brand)', 'Pages indexed and healthy', 'Money pages in the top 10', 'Enquiries from organic search', 'Revenue from organic search']} />

      <MkModels n="06" total={T} title={<>{'Audit first, '}<span className="it">then grow</span></>} />

      <SeoGuide s={SEO} />


      <DvFaq n="07" total={T} title={<>{'SEO '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="SEO" title={<>{'Get a free '}<span className="it">SEO review</span></>} lead="Send your site and the searches you want to win. We’ll reply with the biggest blockers and a time for a free call." ask="Which searches do you want to win?" extra={['site', 'Your website']}
        groups={[
          ['Main goal', 'goal', 'radio', [['leads', 'More leads', true], ['sales', 'More sales'], ['fix', 'Fix a traffic drop'], ['new', 'New site launch']]],
        ]} cta="Get my SEO review" />

      <MkSiblings pick={['local-seo', 'ai-search-optimization', 'content-strategy', 'conversion-rate-optimization', 'web-analytics-data-tracking', 'google-ads']} />

      <CtaBand title={<>{'Be the answer '}<span className="it">they click.</span></>} text="Book a free 30-minute call. We’ll look at your site, show the biggest blockers and send a fixed quote within 3 working days." cta="Get a free SEO review" />
      <DvSticky label="Get a free SEO review" />
    </SvcPage>
  );
}

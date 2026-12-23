import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpCart, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';
import { SpSymptoms } from '@/components/svc/shop/ShopClient';

const SLUG = 'seo';
const NAME = 'Shopify SEO services';
const DESC = 'Shopify SEO agency: we fix duplicate URLs, collections, product content, speed and schema so your store ranks on Google and in AI answers.';

export const metadata = {
  title: 'Shopify SEO Agency & Shopify SEO Services | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify SEO Agency | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['What do Shopify SEO services include?', 'Technical fixes such as duplicate URLs, canonicals and speed; keyword research and a page map; collection and product page content; structured data; internal linking; and monthly reporting from Google Search Console and GA4.'],
  ['Is Shopify good for SEO?', 'Yes, with some known limits. Shopify handles hosting, SSL and sitemaps well, but creates duplicate product URLs through collections, fixed URL prefixes and tag pages. We work with those limits instead of against them.'],
  ['How long does Shopify SEO take to work?', 'Technical fixes can show in Search Console within weeks. Rankings for competitive terms usually take three to six months of steady work. We report progress monthly so you can see what is moving.'],
  ['Do you write product and collection descriptions?', 'Yes. We write collection intros and product copy around what buyers search, in your brand voice, and structure it so it also answers questions for AI search.'],
  ['Can you help us show up in ChatGPT and Google AI Overviews?', 'Yes. Clear answers, structured data, consistent brand facts across the web and citable content make it more likely AI tools mention your store. No one can guarantee AI citations.'],
  ['How is Shopify SEO priced?', 'Usually as a monthly retainer after a one-off technical fix project. We quote after reviewing your store and goals. Terms apply.'],
  ['Are you a Shopify SEO agency for US brands?', 'Yes. The US is our main market. We run Shopify SEO for US brands to rank on Google.com and show up in AI answers, with calls from Eastern to Pacific time. We also work with brands in New York, Los Angeles and Miami.'],
];

const SYMPTOMS = [
  { q: 'Our products don’t show up on Google', fix: 'Technical SEO fixes', why: 'We check indexing, canonicals, sitemaps and crawl waste, then fix what stops Google from seeing your best pages.', signs: ['Pages not indexed', 'Duplicate URLs', 'Crawl waste'] },
  { q: 'We rank, but only for our brand name', fix: 'Keyword map and collection pages', why: 'We find the non-brand searches your buyers make and build collection pages that target them.', signs: ['Brand-only traffic', 'Thin collections', 'No keyword plan'] },
  { q: 'Traffic dropped after a redesign or migration', fix: 'SEO recovery', why: 'We compare old and new URLs, restore lost redirects and content, and resubmit in Search Console.', signs: ['Sudden drop', 'Broken redirects', 'Lost pages'], href: spHref('migrations'), cta: 'See migrations' },
  { q: 'We’re invisible in AI answers', fix: 'AI search optimization', why: 'Direct answers, FAQ schema and consistent brand facts so ChatGPT, Claude and Google AI can understand and cite your store.', signs: ['No AI mentions', 'No schema', 'Vague content'] },
];

const SHOPIFY_ISSUES = [
  ['Duplicate product URLs', 'Products open at /products/x and /collections/y/products/x. We fix theme links so only the canonical URL is linked.'],
  ['Tag and filter pages', 'Tag and filter URLs can create thousands of thin pages. We control which ones Google crawls.'],
  ['Fixed URL prefixes', 'Shopify forces /products/ and /collections/. We plan names and structure around it.'],
  ['App bloat', 'Each app can add scripts that slow pages. We audit apps and remove what isn’t earning its keep.'],
  ['Thin collection pages', 'Many collections are just a grid. We add intros, FAQs and internal links that help them rank.'],
  ['Missing structured data', 'Product, review, breadcrumb and FAQ schema that themes often get wrong or skip.'],
];

function Stage() {
  return (
    <div className="sp-seo">
      <div className="sp-seo__panel">
        <div className="sp-seo__hd mono"><span>Shopify SEO health · sample</span><span>Live</span></div>
        <div className="sp-seo__body">
          <div className="sp-seo__gauge">
            <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" className="sp-seo__track" /><circle cx="60" cy="60" r="50" className="sp-seo__arc" pathLength="100" /></svg>
            <div><b className="sp-seo__score"><span>94</span></b><span className="mono">Site health</span></div>
          </div>
          <ul className="sp-seo__issues">
            <li style={{ '--d': '0s' }}><span>Duplicate product URLs</span><i className="mono">Fixed</i></li>
            <li style={{ '--d': '.6s' }}><span>Missing product schema</span><i className="mono">Fixed</i></li>
            <li style={{ '--d': '1.2s' }}><span>Thin collection pages</span><i className="mono">Fixed</i></li>
            <li style={{ '--d': '1.8s' }}><span>Slow mobile images</span><i className="mono">Fixed</i></li>
          </ul>
        </div>
        <div className="sp-seo__kw">
          <span className="mono">“organic face serum”</span>
          <div className="sp-seo__rank"><span className="mono">Position</span><b><em>18</em><em>9</em><em>4</em><em>2</em></b></div>
        </div>
      </div>
      <div className="sp-float sp-float--lime sp-float--a"><span className="mono">Schema</span>Product + FAQ</div>
      <div className="sp-float sp-float--b"><span className="mono">Cited in</span>AI answers</div>
    </div>
  );
}

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero secondaryHref="/work#shopify"
        name="Shopify SEO"
        kicker="Shopify SEO agency"
        title={<>{'Shopify SEO that brings '}<span className="it">buyers, not just visits.</span></>}
        lead="Shopify SEO services that fix the platform’s known problems, build collection pages around real searches and make your store easy for Google and AI tools to understand and cite."
        stage={<Stage />}
        chips={['Technical SEO', 'Collections', 'Product content', 'Schema', 'AI search']}
        tone="orange"
      />

      <SpAnswer
        q="What does a Shopify SEO agency do?"
        a="A Shopify SEO agency gets a store found on Google and in AI search. BUILDAZE fixes Shopify-specific technical issues such as duplicate product URLs and thin collections, maps keywords to pages, writes collection and product content, adds structured data and reports progress from Search Console every month."
        facts={[['6', 'Shopify-specific issues we fix first'], ['Monthly', 'Search Console reporting'], ['AEO', 'Answers built for AI search']]}
      />

      {/* Signature: Shopify-only SEO problems. */}
      <section className="section wrap">
        <SpHead n="01" label="Shopify-specific SEO" title={<>{'Six problems every '}<span className="it">Shopify store has</span></>} lead="General SEO advice misses these. They are built into how Shopify works, and fixing them is usually the fastest win." />
        <div className="sp-issues">
          {SHOPIFY_ISSUES.map(([t, p], i) => (
            <div key={t} className="sp-issues__c" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
              <span className="sp-issues__n mono">{String(i + 1).padStart(2, '0')}</span>
              <span className="sp-issues__bug mono" aria-hidden="true">issue</span>
              <b>{t}</b>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <SpSymptoms n="02" label="What’s happening?" title={<>{'Where your SEO is '}<span className="it">stuck</span></>} items={SYMPTOMS} />

      {/* Search + AI search split. */}
      <section className="section wrap">
        <div className="sp-ai">
          <div className="sp-ai__c">
            <span className="mono">Google search</span>
            <b>Rank for what buyers type</b>
            <ul><li>Keyword map for every collection and product type</li><li>Technical fixes and Core Web Vitals</li><li>Internal links from blog to collections</li><li>Links earned from real content</li></ul>
          </div>
          <div className="sp-ai__mid" aria-hidden="true"><span>+</span></div>
          <div className="sp-ai__c sp-ai__c--ai">
            <span className="mono">AI search</span>
            <b>Get named in AI answers</b>
            <ul><li>Direct 40–60 word answers on key pages</li><li>Product, FAQ and Organization schema</li><li>Same brand facts on every profile</li><li>Comparison and buying guides AI can cite</li></ul>
          </div>
        </div>
      </section>

      <SpCheckout
        n="03"
        title={<>{'Fix, build, '}<span className="it">grow</span></>}
        lead="Technical fixes first, because content can’t rank on a store Google can’t crawl properly."
        steps={[
          ['Audit', 'Week 1–2', 'Crawl, Search Console, speed and content review.'],
          ['Fix', 'Week 2–4', 'Duplicate URLs, canonicals, schema, speed and redirects.'],
          ['Map', 'Week 3–4', 'Keywords assigned to collections, products and guides.'],
          ['Build', 'Monthly', 'Collection copy, product content, guides and links.'],
          ['Report', 'Monthly', 'Rankings, clicks and revenue from organic in plain language.'],
        ]}
      />

      <SpReceipts n="04" title={<>{'Speed is '}<span className="it">SEO too</span></>} pick={['speed', 'stores', 'cart']} lead="Google measures page experience. Our fastest proof is a mobile rebuild that went from 28 to 91." />

      <SpCart
        n="05"
        name="Shopify SEO"
        title={<>{'What’s in the '}<span className="it">SEO plan</span></>}
        items={[
          ['Technical SEO audit', 'Indexing, duplicates, canonicals, sitemaps, robots and speed.'],
          ['Technical fixes', 'Theme and settings changes made for you, not just a report.'],
          ['Keyword research and page map', 'Every target search assigned to one page.'],
          ['Collection and product content', 'Copy written around what buyers search and ask.'],
          ['Structured data', 'Product, breadcrumb, FAQ and Organization schema.'],
          ['AI search readiness', 'Answer blocks and brand facts for ChatGPT, Claude and Google AI.'],
          ['Monthly reporting', 'Search Console and GA4 results explained.'],
        ]}
      />

      <SpFit
        n="06"
        yes={['You sell on Shopify and want organic sales, not just traffic', 'You can give SEO three to six months', 'You want fixes done, not a PDF of problems']}
        no={['You need sales this week (try Google Ads)', 'You want guaranteed #1 rankings (no honest agency can promise that)', 'You don’t plan to change any content']}
      />

      <SpFaq n="07" title={<>{'Shopify SEO '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="08" title={<>{'Get a free '}<span className="it">SEO check</span></>} lead="Send your store URL. We reply with the 3 SEO fixes we would make first." goals={['More organic sales', 'Fix technical SEO', 'Recover lost traffic', 'AI search', 'Not sure']} />

      <SpRelated current={SLUG} n="09" pick={['performance', 'migrations', 'audit', 'conversion-rate-optimization']} />

      <SpClose title={<>{'Get found by '}<span className="it">ready buyers.</span></>} line="Send your store. We’ll show you the first three SEO fixes." />
      <SpSticky />
    </SvcPage>
  );
}

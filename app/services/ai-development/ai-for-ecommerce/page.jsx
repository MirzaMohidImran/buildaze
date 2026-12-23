import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvProof, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { AiCrumb, AiNav, AiSiblings, AiModels, aiMeta, aiFaq, AiLd, AiAnswer, AiGuide } from '@/components/svc/ai/AiKit';

export const metadata = aiMeta('ai-for-ecommerce');

const T = '08';

// Sample, fictional store results used in the hero.
const RESULTS = [
  ['Ridge Trail GTX', '$129', ['Waterproof', 'Wide fit'], 'a'],
  ['Summit Wide Mid', '$142', ['Waterproof', 'Wide fit'], 'b'],
  ['Fell Runner Dry', '$118', ['Waterproof', 'Wide toe box'], 'c'],
  ['Moor Walker 2', '$135', ['Water-resistant', 'Wide fit'], 'd'],
];

const JOURNEY = [
  ['Find', 'AI search', 'Understands “a gift for a dad who hikes” as well as exact product names, and never shows an empty page.', '⌕'],
  ['Choose', 'Shopping assistant', 'Answers sizing, compatibility and “which one is better” questions from your own product data.', '❝'],
  ['Buy', 'Recommendations', '“Goes well with” and bundles based on what actually sells together, not random picks.', '◍'],
  ['After', 'Support & returns', 'Order status, returns and exchanges handled in chat, with a person for anything unusual.', '↺'],
];

const BEFORE = ['SKU 44821-BLK-10W', 'HIKING BOOT MENS BLK SZ10 WIDE WP', 'no description', 'tags: —'];
const AFTER = [
  ['Title', 'Ridge Trail waterproof hiking boot — wide fit'],
  ['Colour', 'Black'],
  ['Size', 'UK 10 · Wide'],
  ['Features', 'Waterproof membrane · grippy sole · padded collar'],
  ['Tags', 'hiking · waterproof · wide feet · men'],
];

const PLATFORMS = [
  ['Shopify & Shopify Plus', 'Apps, theme blocks and Shopify Flow, built to keep your store fast.', '/shopify-growth-agency', 'Shopify growth'],
  ['WooCommerce', 'Plugins and API integrations that work with your current theme and hosting.', '/services/development/ecommerce-development', 'Ecommerce development'],
  ['Headless & custom', 'Search, recommendation and assistant APIs for custom storefronts and apps.', '/services/development/ecommerce-development', 'Ecommerce development'],
];

const METRICS = [
  ['Search exits', 'Shoppers who search, then leave'],
  ['Zero-result searches', 'Searches that show nothing'],
  ['Add-to-cart rate', 'From search and product pages'],
  ['Average order value', 'With recommendations and bundles'],
  ['Support tickets', 'Questions the assistant answers'],
];

const FAQ = [
  ['Will AI search work with our product catalogue?', 'Usually yes. If product data is thin or messy, we clean and enrich it first, because good AI search depends on good product data.'],
  ['Does it work on Shopify?', 'Yes. We build on Shopify and Shopify Plus, WooCommerce and custom or headless stores, and keep page speed in check while doing it.'],
  ['Is this better than an off-the-shelf search app?', 'Sometimes an app is the right answer, and we’ll say so. Custom work makes sense when you have a large or technical catalogue, special rules, or want the assistant to know your products in depth.'],
  ['How do you prove it’s working?', 'We record your baseline first (search exits, zero-result searches, add-to-cart, order value) and compare after launch, ideally with an A/B test.'],
  ['Can the assistant make mistakes?', 'It only answers from your product data and policies, shows where answers come from, and hands over to your team for anything it isn’t sure about.'],
  ['What does it cost?', 'We start with a fixed-price audit or pilot on one area, usually search. Running costs are estimated upfront from your traffic and catalogue size.'],
];
const FAQS = aiFaq('ai-for-ecommerce', FAQ);

export default function AiEcommercePage() {
  return (
    <SvcPage body="page-dv page-ai page-ae">
      <AiLd page="ai-for-ecommerce" faq={FAQS} />
      {/* HERO — a natural-language search: keyword search finds nothing, AI finds the right products. */}
      <section className="dv-hero">
        <AiCrumb current="AI for ecommerce" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'AI for ecommerce: shoppers find it, '}<span className="it">then buy it.</span></h1>
            <p className="dv-hero__lead" data-reveal="">AI search, recommendations and shopping assistants for Shopify, WooCommerce and custom stores — built on your own product data and measured against your current numbers.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a store AI audit</DvBtn>
              <DvBtn href="#journey" ghost>Where AI helps ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Shopify · WooCommerce · custom', 'Fast pages kept fast', 'Measured against your baseline']} />
          </div>
          <div className="ae-shop" data-reveal="scale" aria-label="Sample store search: AI finds matching products for a natural-language query">
            <div className="ae-shop__hd mono"><span>yourstore.com</span><em>Sample</em></div>
            <div className="ae-search"><span className="ae-search__i" aria-hidden="true">⌕</span><span className="ae-search__q">waterproof boots for wide feet under $150</span></div>
            <div className="ae-old mono"><s>Keyword search · 0 results</s><b>AI search · 4 matches</b></div>
            <div className="ae-grid">
              {RESULTS.map(([n, p, tags, c], i) => (
                <div key={n} className={`ae-prod${i === 0 ? ' ae-prod--top' : ''}`} style={{ '--i': i }}>
                  <span className={`ae-prod__img ae-prod__img--${c}`} aria-hidden="true"><i></i></span>
                  {i === 0 && <span className="ae-prod__best mono">Best match</span>}
                  <b>{n}</b><span className="ae-prod__p">{p}</span>
                  <span className="ae-prod__tags">{tags.map((t) => <em key={t} className="mono">✓ {t}</em>)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AiNav current="ai-for-ecommerce" />


      <AiAnswer page="ai-for-ecommerce" />

      {/* 01 — Shopper journey. */}
      <section className="section wrap" id="journey">
        <DvHead n="01" total={T} label="Where AI helps" title={<>{'Every step from '}<span className="it">search to support</span></>} lead="We usually start with the step that leaks the most sales — most often search — then add the rest." />
        <div className="ae-journey">
          <div className="ae-journey__ln" aria-hidden="true"><i></i></div>
          {JOURNEY.map(([s, t, p, ic], i) => (
            <div key={s} className="ae-stop dv-card" data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <span className="ae-stop__i" aria-hidden="true">{ic}</span>
              <span className="mono">{String(i + 1).padStart(2, '0')} · {s}</span>
              <h3>{t}</h3><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — Catalogue intelligence: messy supplier data in, clean product data out. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="Behind the scenes" title={<>{'Better product data, '}<span className="it">better everything</span></>} lead="AI search and recommendations are only as good as your catalogue. We clean, tag and describe products at scale, with your team approving the changes." />
        <div className="ae-cat" data-reveal="">
          <div className="ae-cat__in">
            <span className="ae-cat__lbl mono">Supplier feed · before</span>
            {BEFORE.map((x) => <code key={x} className="mono">{x}</code>)}
          </div>
          <div className="ae-cat__arrow" aria-hidden="true"><span className="mono">AI + your rules</span><i></i></div>
          <div className="ae-cat__out">
            <span className="ae-cat__lbl mono">Your store · after <em>Sample</em></span>
            {AFTER.map(([k, v], i) => (
              <div key={k} className="ae-cat__row" style={{ '--i': i }}><span className="mono">{k}</span><b>{v}</b></div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — Platforms, linking to the Shopify and ecommerce development pages. */}
      <section className="section wrap">
        <DvHead n="03" total={T} label="Works with your store" title={<>{'No re-platforming '}<span className="it">needed</span></>} lead="We add AI to the store you have. If the store itself needs work, our Shopify and ecommerce teams sit next door." />
        <div className="ae-plats">
          {PLATFORMS.map(([t, p, href, l], i) => (
            <a key={t} href={href} className="ae-plat" data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <h3>{t}</h3><p>{p}</p>
              <span className="ae-plat__go mono">{l} ↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* 04 — What we measure. */}
      <section className="section wrap">
        <div className="ae-measure">
          <div>
            <DvHead n="04" total={T} label="Proof, not promises" title={<>{'Your baseline, '}<span className="it">then the lift</span></>} />
            <p className="ae-measure__p">Before we change anything, we record how your store performs today. After launch we compare the same numbers, ideally with an A/B test, so you see exactly what the AI earned.</p>
          </div>
          <ol className="ae-metrics dv-card" data-reveal="">
            {METRICS.map(([t, p], i) => (
              <li key={t} style={{ '--i': i }}>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <div><b>{t}</b><p>{p}</p></div>
                <span className="ae-metrics__ba mono" aria-hidden="true"><i>Before</i><em>After</em></span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <DvProof n="05" total={T} title={<>{'Store results, '}<span className="it">measured</span></>} lead="Results from Buildaze builds, each measured against a stated baseline."
        items={[
          { v: '+12%', label: 'Add-to-cart rate', where: 'Catalogue intelligence · product discovery' },
          { v: '28→91', label: 'Mobile Lighthouse score', where: 'Shopify store rebuild · mobile' },
          { v: '−38%', label: 'First-response time', where: 'Support copilot · SaaS support product' },
        ]} />

      <AiModels n="06" total={T} title={<>{'One area first, '}<span className="it">then the store</span></>} />

      <AiGuide page="ai-for-ecommerce" />

      <DvFaq n="07" total={T} title={<>{'Ecommerce AI '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="AI for ecommerce" title={<>{'Get a '}<span className="it">store AI audit</span></>} lead="Tell us about your store and where shoppers drop off. We’ll reply with where AI would pay first and a time for a free call."
        groups={[
          ['Platform', 'platform', 'radio', [['shopify', 'Shopify', true], ['woo', 'WooCommerce'], ['custom', 'Custom / headless'], ['other', 'Other']]],
          ['Interested in', 'areas', 'checkbox', [['search', 'AI search'], ['recs', 'Recommendations'], ['assistant', 'Shopping assistant'], ['catalogue', 'Product data'], ['support', 'Support & returns']]],
        ]} cta="Request my audit" />

      <AiSiblings current="ai-for-ecommerce" />

      <CtaBand title={<>{'Less searching. '}<span className="it">More buying.</span></>} text="Book a free 30-minute call. We’ll look at your store’s search and product pages and show where AI would pay first." cta="Get a store AI audit" />
      <DvSticky label="Get a store AI audit" />
    </SvcPage>
  );
}

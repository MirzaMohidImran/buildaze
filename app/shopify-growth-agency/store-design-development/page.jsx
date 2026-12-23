import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpWindow, SpAnswer, SpHead, SpCheckout, SpReceipts, SpCart, SpFit,
  SpWork, SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';
import { SpSymptoms, SpScrub } from '@/components/svc/shop/ShopClient';

const SLUG = 'store-design-development';
const NAME = 'Shopify store design & development';
const DESC = 'Shopify website design and development: Online Store 2.0 themes, mobile-first product pages and a store your team can edit. Fixed quote.';

export const metadata = {
  title: 'Shopify Development Services & Website Design Agency | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify Website Design & Development | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['How long does it take to build a Shopify store?', 'A focused custom store usually takes 4 to 8 weeks from agreed scope to launch. Larger catalogues, custom apps or many integrations take longer. You get a dated plan before work starts.'],
  ['Do you use a premium theme or build from scratch?', 'Both. A good premium theme can be the right base for a smaller budget. For brands that need a distinct look or special features, we build a custom Online Store 2.0 theme.'],
  ['Can my team edit the store after launch?', 'Yes. Every page is built from sections and blocks in the Shopify theme editor, and we hand over a short guide and a recorded walkthrough.'],
  ['Do you design for mobile first?', 'Yes. Most Shopify traffic is mobile, so product pages, menus and the cart are designed on a phone first and then scaled up.'],
  ['Will the store be fast?', 'We keep apps and scripts lean, size images properly and test with Lighthouse and Core Web Vitals before launch. On one rebuild the mobile Lighthouse score went from 28 to 91.'],
  ['What does it cost?', 'It depends on the number of templates, custom features, apps and the timeline. We quote after a short review. Fixed scope is preferred and hourly work is available. Terms apply.'],
  ['Do you offer Shopify development services in the US?', 'Yes. We design and build Shopify stores for US brands, set up with USD pricing, sales tax by state, US shipping and fast Shop Pay checkout, with calls from Eastern to Pacific time.'],
];

const SYMPTOMS = [
  { q: 'We’re launching a new brand', fix: 'Brand-first custom store', why: 'We plan the home, collection and product pages around how your buyers decide, then design and build them together.', signs: ['No store yet', 'Brand ready', 'Launch date set'] },
  { q: 'Our theme looks like everyone else’s', fix: 'Custom sections on your theme', why: 'Distinct sections, typography and product layouts that make the store feel like your brand, not a template.', signs: ['Template look', 'Low trust', 'Generic pages'] },
  { q: 'Mobile shoppers struggle', fix: 'Mobile-first product pages', why: 'Sticky add-to-cart, clear variants, fast images and a short path to checkout on small screens.', signs: ['High mobile bounce', 'Variant confusion', 'Tiny buttons'] },
  { q: 'We can’t edit anything ourselves', fix: 'Editor-ready Online Store 2.0 build', why: 'Every page made of sections and blocks, so your team updates content without a developer.', signs: ['Hard-coded pages', 'Dev for every change'] },
];

function Stage() {
  return (
    <div className="sp-sdd">
      <SpWindow url="yourbrand.com/products/serum">
        <div className="sp-sdd__pg">
          <span className="sp-sdd__grid" aria-hidden="true"></span>
          <div className="sp-sdd__img"><img src="/assets/img/shopify/n06-desktop.jpg" alt="" width="1440" height="900" /></div>
          <div className="sp-sdd__col">
            <span className="sp-sdd__ln sp-sdd__ln--s" style={{ '--d': '.4s' }}></span>
            <span className="sp-sdd__ln sp-sdd__ln--h" style={{ '--d': '.7s' }}></span>
            <span className="sp-sdd__ln sp-sdd__ln--h2" style={{ '--d': '.9s' }}></span>
            <span className="sp-sdd__ln sp-sdd__ln--p" style={{ '--d': '1.1s' }}></span>
            <span className="sp-sdd__ln sp-sdd__ln--p2" style={{ '--d': '1.2s' }}></span>
            <span className="sp-sdd__ln sp-sdd__ln--p" style={{ '--d': '1.3s' }}></span>
            <div className="sp-sdd__sw">
              <i style={{ '--c': 'var(--primary)', '--d': '1.4s' }}></i>
              <i style={{ '--c': 'var(--accent)', '--d': '1.5s' }}></i>
              <i style={{ '--c': 'var(--paper)', '--d': '1.6s' }}></i>
            </div>
            <span className="sp-sdd__btn">Add to cart</span>
          </div>
        </div>
      </SpWindow>
      <div className="sp-float sp-float--a"><span className="mono">Built on</span>Online Store 2.0</div>
      <div className="sp-float sp-float--lime sp-float--b"><span className="mono">Designed</span>Mobile first</div>
    </div>
  );
}

const ANATOMY = [
  ['01', 'Clear headline and price', 'What it is, who it’s for and what it costs, readable in two seconds.'],
  ['02', 'Gallery that sells', 'Real-use photos and video, zoom and swipe that work on a phone.'],
  ['03', 'Variants without guesswork', 'Swatches, sizes and stock shown plainly, so nobody picks the wrong one.'],
  ['04', 'Trust next to the button', 'Reviews, delivery dates and returns placed where the buyer decides.'],
  ['05', 'Sticky add-to-cart', 'On mobile the button follows the shopper down the page.'],
  ['06', 'Cross-sell that helps', 'Bundles and “goes with” products that raise order value without clutter.'],
];

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero
        name="Store design & development"
        kicker="Shopify design + development, one team"
        title={<>{'A Shopify store '}<span className="it">designed to sell.</span></>}
        lead="Custom Shopify store design and development for brands that want to look premium and convert on mobile. Planned around your buyers, built on Online Store 2.0, easy for your team to run."
        stage={<Stage />}
        chips={['Custom themes', 'Mobile-first', 'Theme editor ready', 'Speed tested']}
      />

      <SpAnswer
        q="What are Shopify website design and development services?"
        a="Shopify store design and development is planning, designing and building the pages of a Shopify store: home, collections, product pages, cart and content. BUILDAZE does both in one team, so what is designed is what ships, and every page is built from editable sections."
        facts={[['4–8 wks', 'Typical custom build'], ['OS 2.0', 'Sections everywhere'], ['28→91', 'Mobile Lighthouse, one rebuild']]}
      />

      <SpSymptoms n="01" label="Where are you now?" title={<>{'Start from '}<span className="it">your situation</span></>} items={SYMPTOMS} />

      {/* Signature: product page anatomy. */}
      <section className="section wrap">
        <SpHead n="02" label="Product page anatomy" title={<>{'Six things every '}<span className="it">product page</span>{' needs'}</>} lead="The product page is where the sale happens. This is the checklist every BUILDAZE product template is built against." />
        <div className="sp-anat">
          <div className="sp-anat__ph" data-reveal="">
            <div className="sp-anat__screen">
              <img src="/assets/img/shopify/n06-mobile.jpg" alt="Mobile product page from a skincare store built by BUILDAZE" width="390" height="844" />
              {ANATOMY.map(([n], i) => <span key={n} className={`sp-anat__pin sp-anat__pin--${i + 1} mono`}>{n}</span>)}
            </div>
          </div>
          <ol className="sp-anat__list">
            {ANATOMY.map(([n, t, p], i) => (
              <li key={n} data-reveal="" style={{ '--d': `${i * 0.05}s` }}><span className="mono">{n}</span><div><b>{t}</b><p>{p}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <SpScrub
        n="03"
        title={<>{'Template look vs '}<span className="it">brand look</span></>}
        lead="Same products, same platform. The difference is design decisions made for your buyer."
        labels={['Generic theme', 'BUILDAZE build']}
        note="Illustration, not a client store."
        before={<div className="sp-mock sp-mock--old"><div className="sp-mock__nav"><span>STORE NAME</span><span>Home · Shop · About · Contact</span></div><div className="sp-mock__body"><div className="sp-mock__img"></div><div><div className="sp-mock__t">Product Title Here</div><p className="sp-mock__p">Lorem ipsum product description that says little about the benefit and nothing about delivery or returns.</p><span className="sp-mock__btn">Add to cart</span></div></div></div>}
        after={<div className="sp-mock sp-mock--new"><div className="sp-mock__nav"><b>YOURBRAND</b><span>Shop · Bundles · Reviews</span></div><div className="sp-mock__body"><div className="sp-mock__img"></div><div><span className="sp-mock__badge">Bestseller</span><div className="sp-mock__t">Glow serum, 30 ml</div><span className="sp-mock__stars">★★★★★ Reviews shown here</span><p className="sp-mock__p">Brightens dull skin in two weeks. Free delivery in 2–3 days, 30-day returns.</p><span className="sp-mock__btn">Add to cart · Ships today</span></div></div></div>}
      />

      <SpCheckout
        n="04"
        title={<>{'Five steps to a '}<span className="it">live store</span></>}
        lead="Design and development run together, so there is no hand-off gap between them."
        steps={[
          ['Discovery', 'Week 1', 'Your buyers, products, competitors and must-have features.'],
          ['Wireframes', 'Week 1–2', 'Page structure for home, collection, product and cart.'],
          ['Design', 'Week 2–4', 'Mobile-first designs in your brand, approved page by page.'],
          ['Build', 'Week 3–7', 'Online Store 2.0 theme, apps, content and tracking on staging.'],
          ['Launch', 'Week 6–8', 'Device testing, speed checks, go-live and 30 days of support.'],
        ]}
      />

      <SpReceipts n="05" title={<>{'Proof from '}<span className="it">real builds</span></>} pick={['stores', 'speed', 'cart']} />

      <SpWork n="06" title={<>{'Stores we '}<span className="it">designed and built</span></>} ids={['n06', 'n04', 'n07', 'n01', 'p15', 'p16', 'n02', 'p13', 'n08', 'p14']} />

      <SpCart
        n="07"
        name="Store build"
        title={<>{'Everything in '}<span className="it">the build</span></>}
        lead="One scope, one team. Every item below is included in a standard custom store project."
        items={[
          ['UX plan and wireframes', 'Page structure for every template, based on your buyers.'],
          ['Custom design', 'Mobile and desktop designs for home, collection, product, cart and content pages.'],
          ['Online Store 2.0 theme', 'Sections and blocks your team can edit in the theme editor.'],
          ['Apps and integrations', 'Reviews, email, subscriptions or search set up and styled.'],
          ['SEO and tracking basics', 'Clean URLs, meta tags, schema, GA4 and pixels in place.'],
          ['Speed and device testing', 'Lighthouse and Core Web Vitals checks, tested on real phones.'],
          ['Handover and 30 days support', 'Recorded walkthrough, guide, and fixes after launch.'],
        ]}
      />

      <SpFit
        n="08"
        yes={['You sell physical products and want a brand-level store', 'You care about mobile conversion, not just looks', 'You want your team to edit pages without a developer']}
        no={['You need a store live this week on a free theme', 'You only need one small change (see Maintenance & support)', 'You are not on Shopify and don’t plan to move']}
      />

      <SpFaq n="09" title={<>{'Store build '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="10" title={<>{'Plan your '}<span className="it">store</span></>} lead="Tell us about the brand and the launch date. We reply within 2 working hours." goals={['New store', 'Rebuild', 'Custom sections', 'Not sure']} />

      <SpRelated current={SLUG} n="11" pick={['theme-development', 'conversion-rate-optimization', 'seo', 'store-setup']} />

      <SpClose title={<>{'Let’s design '}<span className="it">your store.</span></>} line="Send the brand and the products. We’ll come back with a plan." />
      <SpSticky />
    </SvcPage>
  );
}

import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpCart, SpFit,
  SpWork, SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';
import { SpScrub } from '@/components/svc/shop/ShopClient';

const SLUG = 'redesign';
const NAME = 'Shopify store redesign';
const DESC = 'Shopify redesign by BUILDAZE: a new look, better mobile shopping and higher conversion, while your URLs, SEO, reviews and data stay safe. Quoted to your scope.';

export const metadata = {
  title: 'Shopify Redesign: Website Redesign Without Losing SEO | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify Store Redesign | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['When should I redesign my Shopify store?', 'When the store no longer matches your brand, mobile shoppers struggle, the theme is outdated or hard to edit, or conversion has stalled even with good traffic. If only one page is the problem, a focused fix is often enough.'],
  ['Will a redesign hurt my SEO?', 'Not if it is planned. We keep URLs, page titles, content and structured data, and check Search Console after launch. Changing URLs is avoided unless there is a strong reason, and then every one is redirected.'],
  ['Is my store offline during a redesign?', 'No. We build on an unpublished copy of your theme. Your live store keeps selling until we publish the new theme at a quiet hour.'],
  ['How long does a Shopify redesign take?', 'Typically 4 to 8 weeks depending on the number of templates and custom features. You get a dated plan before work starts.'],
  ['Do we keep our apps and data?', 'Yes. Products, customers, orders and reviews stay in Shopify. We review apps and keep, replace or remove each one with your agreement.'],
];

const KEEP = ['Every URL and redirect', 'Page titles and meta data', 'Products, customers, orders', 'Reviews and ratings', 'Apps that earn their place', 'What already converts well'];
const CHANGE = ['Visual design and brand feel', 'Mobile navigation and layout', 'Product page structure', 'Speed and app weight', 'Collection filtering', 'Editing experience for your team'];

function Stage() {
  return (
    <div className="sp-rd">
      <div className="sp-win sp-rd__win">
        <div className="sp-win__bar"><i></i><i></i><i></i><span className="mono">yourstore.com</span></div>
        <div className="sp-rd__body">
          <img className="sp-rd__new" src="/assets/img/shopify/p13-desktop.jpg" alt="" width="1440" height="900" />
          <div className="sp-rd__old sp-rd__old--l"><div className="sp-mock sp-mock--old"><div className="sp-mock__nav"><span>STORE NAME</span><span>Home · Shop</span></div><div className="sp-mock__body"><div className="sp-mock__img"></div><div><div className="sp-mock__t">Welcome</div></div></div></div></div>
          <div className="sp-rd__old sp-rd__old--r"><div className="sp-mock sp-mock--old"><div className="sp-mock__nav"><span>STORE NAME</span><span>Home · Shop</span></div><div className="sp-mock__body"><div className="sp-mock__img"></div><div><div className="sp-mock__t">Welcome</div></div></div></div></div>
          <span className="sp-rd__seam" aria-hidden="true"></span>
        </div>
      </div>
      <div className="sp-float sp-float--a"><span className="mono">URLs kept</span>100%</div>
      <div className="sp-float sp-float--lime sp-float--b"><span className="mono">Live store</span>Keeps selling</div>
    </div>
  );
}

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero
        name="Store redesign"
        kicker="Shopify website redesign"
        title={<>{'A new store. '}<span className="it">Same rankings.</span></>}
        lead="A Shopify redesign that refreshes your brand, fixes mobile shopping and lifts conversion, while every URL, review and order stays exactly where it is."
        stage={<Stage />}
        chips={['Brand refresh', 'Mobile first', 'SEO kept', 'No downtime']}
      />

      <SpAnswer
        q="What is a Shopify store redesign?"
        a="A Shopify redesign replaces your store’s look, layout and theme while keeping your products, customers, orders and SEO in place. BUILDAZE plans what to keep and what to change, builds the new theme on an unpublished copy and publishes it at a quiet hour."
        facts={[['0', 'Downtime'], ['4–8 wks', 'Typical redesign'], ['301', 'Redirect for any URL that moves']]}
      />

      {/* Signature: keep vs change ledger. */}
      <section className="section wrap">
        <SpHead n="01" label="The redesign ledger" title={<>{'What we keep, '}<span className="it">what we change</span></>} lead="Every redesign starts with this list, agreed with you, so nothing valuable is lost in the new look." />
        <div className="sp-ledger">
          <div className="sp-ledger__c sp-ledger__c--k" data-reveal=""><span className="mono">Keep</span><ul>{KEEP.map((t, i) => <li key={t} style={{ '--i': i }}>{t}</li>)}</ul></div>
          <div className="sp-ledger__c sp-ledger__c--c" data-reveal=""><span className="mono">Change</span><ul>{CHANGE.map((t, i) => <li key={t} style={{ '--i': i }}>{t}</li>)}</ul></div>
        </div>
      </section>

      <SpScrub
        n="02"
        title={<>{'Before and after, '}<span className="it">side by side</span></>}
        lead="Same products, same platform. A redesign changes how shoppers feel and how fast they find what they want."
        labels={['Old theme', 'Redesign']}
        note="Illustration, not a client store."
        before={<div className="sp-mock sp-mock--old"><div className="sp-mock__nav"><span>STORE NAME</span><span>Home · Shop · About · Contact</span></div><div className="sp-mock__body"><div className="sp-mock__img"></div><div><div className="sp-mock__t">Our Products</div><p className="sp-mock__p">Browse our wide range of quality products at great prices. Free shipping on some orders.</p><span className="sp-mock__btn">Shop</span></div></div></div>}
        after={<div className="sp-mock sp-mock--new"><div className="sp-mock__nav"><b>YOURBRAND</b><span>New in · Bestsellers · Gifts</span></div><div className="sp-mock__body"><div className="sp-mock__img"></div><div><span className="sp-mock__badge">New season</span><div className="sp-mock__t">Made to last</div><span className="sp-mock__stars">★★★★★ Loved by real customers</span><p className="sp-mock__p">Free delivery over a clear threshold. Easy 30-day returns.</p><span className="sp-mock__btn">Shop bestsellers</span></div></div></div>}
      />

      <SpCheckout
        n="03"
        title={<>{'Redesign without '}<span className="it">the risk</span></>}
        steps={[
          ['Review', 'Week 1', 'Analytics, heatmaps and SEO data show what works today.'],
          ['Ledger', 'Week 1', 'Keep and change list agreed, URLs locked.'],
          ['Design', 'Week 2–4', 'Mobile-first designs, approved page by page.'],
          ['Build', 'Week 3–7', 'New theme on an unpublished copy, content moved.'],
          ['Publish', 'Week 6–8', 'Published at a quiet hour, SEO and speed checked.'],
        ]}
      />

      <SpReceipts n="04" title={<>{'Rebuilt and '}<span className="it">faster</span></>} pick={['speed', 'stores', 'cart']} />

      <SpWork n="05" title={<>{'Recent '}<span className="it">store designs</span></>} ids={['p13', 'p16', 'p14', 'n08', 'p19', 'n07', 'p04', 'p12']} />

      <SpCart
        n="06"
        name="Redesign"
        title={<>{'Your redesign, '}<span className="it">itemised</span></>}
        items={[
          ['Store and SEO review', 'What converts, what ranks and what to protect.'],
          ['Keep and change ledger', 'Agreed before design starts.'],
          ['New design', 'Mobile and desktop designs for every template.'],
          ['Theme build', 'Online Store 2.0 sections your team can edit.'],
          ['Content and app migration', 'Everything moved to the new theme.'],
          ['SEO and speed checks', 'URLs, meta data, schema and Lighthouse before launch.'],
          ['30 days of support', 'Fixes and monitoring after publishing.'],
        ]}
      />

      <SpFit
        n="07"
        yes={['Your store looks dated next to competitors', 'Mobile shoppers struggle to browse or buy', 'You want a fresh look without losing rankings']}
        no={['Only one page needs work (see CRO)', 'You are moving from another platform (see Migrations)', 'You need it live this week']}
      />

      <SpFaq n="08" title={<>{'Redesign '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="09" title={<>{'Plan your '}<span className="it">redesign</span></>} lead="Send your store URL. We reply with what we would keep and the first 3 things we would change." goals={['Full redesign', 'Mobile fixes', 'Brand refresh', 'Not sure']} />

      <SpRelated current={SLUG} n="10" pick={['store-design-development', 'theme-development', 'conversion-rate-optimization', 'seo']} />

      <SpClose title={<>{'Time for a '}<span className="it">fresh store?</span></>} line="Send the link. We’ll tell you what to keep and what to change." />
      <SpSticky />
    </SvcPage>
  );
}

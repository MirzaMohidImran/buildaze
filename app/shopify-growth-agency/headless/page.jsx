import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpCart,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'headless';
const NAME = 'Headless Shopify & Hydrogen development';
const DESC = 'Headless Shopify development with Hydrogen and Next.js, for brands that need speed and freedom a theme can’t give. Honest advice included.';

export const metadata = {
  title: 'Headless Shopify & Hydrogen Agency | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Headless Shopify & Hydrogen | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['What is headless Shopify?', 'Headless Shopify keeps Shopify for products, checkout, orders and payments, but replaces the theme with a separate front end built in a framework such as Hydrogen or Next.js. The front end reads data through Shopify’s Storefront API.'],
  ['What is Shopify Hydrogen?', 'Hydrogen is Shopify’s toolkit for building headless storefronts. Its official starters use React Router or Next.js, and it can be hosted on Oxygen, Shopify’s own hosting, or on hosts such as Vercel.'],
  ['Do I need Shopify Plus for headless?', 'No. Headless storefronts work on standard Shopify plans too. Plus adds things larger headless brands often want, such as checkout customization and higher limits.'],
  ['Is headless faster than a theme?', 'It can be, because you control every byte of the front end. But a well-built theme is often fast enough, and a badly built headless store can be slower. Speed comes from the build, not the label.'],
  ['What are the downsides?', 'Higher build cost, a developer needed for many changes, and some apps that only work with themes. That is why we check whether you need it first.'],
  ['Can my team still edit content?', 'Yes. We connect a CMS, or Shopify metaobjects, so your team edits pages and content without a developer.'],
];

function Stage() {
  return (
    <div className="sp-hl">
      <div className="sp-hl__layer sp-hl__layer--front">
        <div className="sp-hl__hd mono"><span>Front end</span><span>Hydrogen · Next.js</span></div>
        <div className="sp-hl__pg">
          <div className="sp-hl__img"><img src="/assets/img/shopify/p07-desktop.jpg" alt="" width="1440" height="900" /></div>
          <div className="sp-hl__lines"><i></i><i></i><i></i></div>
        </div>
      </div>
      <div className="sp-hl__api" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => <span key={i} style={{ '--i': i }}></span>)}
        <em className="mono">Storefront API</em>
      </div>
      <div className="sp-hl__layer sp-hl__layer--back">
        <div className="sp-hl__hd mono"><span>Back end</span><span>Shopify</span></div>
        <ul className="sp-hl__mods mono">
          {['Products', 'Checkout', 'Orders', 'Payments', 'Customers', 'Markets'].map((m) => <li key={m}>{m}</li>)}
        </ul>
      </div>
      <div className="sp-float sp-float--lime sp-float--a"><span className="mono">Front end</span>Fully custom</div>
      <div className="sp-float sp-float--dark sp-float--b"><span className="mono">Checkout</span>Still Shopify</div>
    </div>
  );
}

/* Honest self-check: more ticks on the left = stay on a theme. */
const CHECK = [
  ['Your theme can’t do the experience you need, even with custom sections', true],
  ['You sell through several front ends: web, app, kiosk or another site', true],
  ['You have, or will pay for, developers to maintain it', true],
  ['Content and commerce need to live in one custom experience', true],
  ['Your main problem is conversion or speed on a normal store', false],
  ['Your team changes the store daily without a developer', false],
];

const STACKS = [
  ['Hydrogen on Oxygen', 'Shopify’s own framework and hosting. The most direct route, with Shopify features ready to use.', 'Best for most headless Shopify builds'],
  ['Next.js + Storefront API', 'A Next.js site that reads from Shopify. Good when your web team already works in Next.js.', 'Best when Shopify is one part of a bigger site'],
  ['Theme + custom sections', 'Not headless at all. A fast custom theme often gives 90% of the result for less.', 'Best for most stores, honestly'],
];

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero secondaryHref="/work#shopify"
        name="Headless & Hydrogen"
        kicker="Headless Shopify + Hydrogen"
        title={<>{'Your front end. '}<span className="it">Shopify’s engine.</span></>}
        lead="Headless Shopify development with Hydrogen or Next.js. A custom storefront on top of Shopify’s checkout, orders and payments, for brands a theme can’t hold. We’ll tell you if you don’t need it."
        stage={<Stage />}
        chips={['Hydrogen', 'Next.js', 'Storefront API', 'Headless commerce']}
        tone="orange"
      />

      <SpAnswer
        q="What is headless Shopify?"
        a="Headless Shopify keeps Shopify running products, checkout, orders and payments, while a separate custom front end, built with Hydrogen or Next.js, shows the store. It gives full design and speed control, at a higher build and upkeep cost than a theme."
        facts={[['2 layers', 'Custom front, Shopify back'], ['Any plan', 'Plus not required'], ['Honest', 'We check fit first']]}
      />

      {/* Signature: theme vs headless split diagram. */}
      <section className="section wrap">
        <SpHead n="01" label="How it differs" title={<>{'Theme or '}<span className="it">headless?</span></>} lead="Same Shopify underneath. The difference is who draws the store, and how much freedom and upkeep comes with it." />
        <div className="sp-arch">
          <div className="sp-arch__c" data-reveal="">
            <span className="mono">Theme (normal Shopify)</span>
            <div className="sp-arch__stack"><b className="is-one">Theme + Shopify<em>one system</em></b></div>
            <ul><li>Editable by your team in the theme editor</li><li>Works with most apps out of the box</li><li>Lower build and running cost</li></ul>
          </div>
          <div className="sp-arch__c sp-arch__c--h" data-reveal="" style={{ '--d': '.08s' }}>
            <span className="mono">Headless</span>
            <div className="sp-arch__stack"><b>Custom front end<em>Hydrogen / Next.js</em></b><i aria-hidden="true">API</i><b className="is-back">Shopify<em>checkout · orders · data</em></b></div>
            <ul><li>Any design, any interaction, any page type</li><li>One back end, many front ends</li><li>Needs developers for many changes</li></ul>
          </div>
        </div>
      </section>

      {/* Honest fit check. */}
      <section className="section wrap">
        <div className="sp-need sp-need--dark" data-reveal="">
          <div>
            <span className="sp-kick mono"><b>02</b>Honest check</span>
            <h2 className="sp-h2">{'Do you really '}<span className="it">need headless?</span></h2>
            <p className="sp-lead">If the lines marked Headless sound like you, it can pay off. If the lines marked Theme sound more like you, a fast custom theme will serve you better, and we’ll say so.</p>
          </div>
          <ul className="sp-hlck">
            {CHECK.map(([t, y]) => (
              <li key={t} className={y ? 'is-y' : 'is-n'}><span className="mono">{y ? 'Headless' : 'Theme'}</span>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stack options. */}
      <section className="section wrap">
        <SpHead n="03" label="Stack options" title={<>{'Three ways '}<span className="it">to build</span></>} />
        <div className="sp-stacks">
          {STACKS.map(([t, p, b], i) => (
            <div key={t} className={`sp-stacks__c${i === 2 ? ' sp-stacks__c--alt' : ''}`} data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
              <span className="mono">Option {i + 1}</span><b>{t}</b><p>{p}</p><em className="mono">{b}</em>
            </div>
          ))}
        </div>
      </section>

      <SpCheckout
        n="04"
        title={<>{'How a headless '}<span className="it">build runs</span></>}
        steps={[
          ['Fit check', 'Week 1', 'Do you need it? Stack, CMS and apps reviewed.'],
          ['Design', 'Weeks 2–4', 'Pages and interactions designed and agreed.'],
          ['Build', 'Weeks 4–10', 'Front end, Storefront API, CMS and search.'],
          ['QA', 'Weeks 10–11', 'Speed, SEO, checkout and analytics checked.'],
          ['Launch', 'Week 12', 'Redirects, monitoring and handover.'],
        ]}
      />

      <SpReceipts n="05" title={<>{'Speed is '}<span className="it">the point</span></>} pick={['speed', 'cart', 'stores']} />

      <SpCart
        n="06"
        title={<>{'Your headless build, '}<span className="it">itemised</span></>}
        name="Headless build"
        items={[
          ['Fit check and architecture', 'Stack, hosting, CMS and apps decided.'],
          ['Custom front end', 'Hydrogen or Next.js, built to your design.'],
          ['CMS for your team', 'Edit pages without a developer.'],
          ['SEO setup', 'Server rendering, metadata, sitemaps and redirects.'],
          ['Analytics + consent', 'GA4 and pixels working on the new front end.'],
          ['30 days support', 'Fixes and tuning after launch.'],
        ]}
      />

      <SpFaq n="07" title={<>{'Headless '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="08" title={<>{'Check if headless '}<span className="it">fits</span></>} lead="Send your store and what you want to build. We reply within 2 working hours with an honest yes or no." goals={['Hydrogen build', 'Next.js build', 'Fit check', 'Not sure']} />

      <SpRelated current={SLUG} n="09" pick={['shopify-plus', 'performance', 'apps-integrations', 'theme-development']} />

      <SpClose title={<>{'Build beyond '}<span className="it">the theme.</span></>} line="Or find out you don’t need to. Either way, you get a straight answer." />
      <SpSticky />
    </SvcPage>
  );
}

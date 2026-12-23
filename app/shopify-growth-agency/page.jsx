import SvcPage from '@/components/svc/SvcPage';
import { SHOPIFY_WORK } from '@/lib/shopifyWork';
import {
  SP_PAGES, SP_GROUPS, spHref, SpLd, SpHero, SpWindow, SpAnswer, SpHead, SpCheckout, SpReceipts,
  SpWork, SpFaq, SpBrief, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';
import { SpSymptoms } from '@/components/svc/shop/ShopClient';

const DESC = 'Shopify agency for US and international brands: store design, development, Shopify Plus, migrations, CRO, SEO and speed. 300+ Shopify projects.';

export const metadata = {
  title: 'Shopify Agency & Shopify Experts | BUILDAZE',
  description: DESC,
  alternates: { canonical: '/shopify-growth-agency' },
  openGraph: { type: 'website', title: 'Shopify Agency | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['What does a Shopify agency do?', 'A Shopify agency designs, builds and grows Shopify stores. At BUILDAZE that covers new stores, redesigns, custom themes, Shopify Plus, migrations, apps, CRO, A/B testing, SEO, speed and ongoing support, done by one team.'],
  ['How much does a Shopify agency cost?', 'It depends on store size, complexity and timeline. We quote each project after a short review. Fixed-scope projects are preferred and hourly work is available. Terms apply.'],
  ['Do I need a new store, or can you fix my current one?', 'Often the current store can be fixed. We start with a review and only suggest a rebuild when fixing the theme would cost more than replacing it.'],
  ['Do you work with Shopify Plus?', 'Yes. We build and improve Shopify Plus stores, including checkout extensibility, Shopify Functions, B2B and Shopify Flow automation.'],
  ['Are you a Shopify agency in the USA?', 'Yes. The US is our main market. We work remotely with US brands in every state, with calls from Eastern to Pacific time, and set stores up with USD pricing, sales tax by state, US shipping and US privacy rules. We also have pages for New York, Los Angeles and Miami.'],
  ['Which countries do you work with?', 'We work remotely with merchants in the US, UK, Australia, the UAE, Singapore, Malaysia and Europe. Our portfolio includes stores selling in the US, UK, Australia, the UAE and Canada.'],
  ['What is the free store review?', 'Send your store URL and a Shopify developer replies with the 3 changes we would make first. A full audit is free during seasonal offers such as Cyber Monday.'],
  ['How fast can you start?', 'We reply within 2 working hours. Most projects start within one to two weeks of an agreed scope.'],
];

const SYMPTOMS = [
  { q: 'I’m launching a brand and need a store', fix: 'Store design & development', why: 'A custom store planned around your products and buyers, built on Online Store 2.0 so your team can edit it.', signs: ['New brand', 'No store yet', 'Need it right first time'], href: spHref('store-design-development'), cta: 'See store design' },
  { q: 'People visit but don’t buy', fix: 'Conversion rate optimization', why: 'We find the steps where shoppers drop off, then fix product pages, cart and checkout in order of impact.', signs: ['Traffic is fine', 'Low add-to-cart', 'Cart abandonment'], href: spHref('conversion-rate-optimization'), cta: 'See CRO' },
  { q: 'My store looks dated', fix: 'Store redesign', why: 'A new look and structure on the same store, with URLs, SEO and data kept safe.', signs: ['Old theme', 'Poor mobile', 'Brand moved on'], href: spHref('redesign'), cta: 'See redesign' },
  { q: 'My store is slow on mobile', fix: 'Speed & performance', why: 'Theme, app and media fixes. One rebuild took a mobile Lighthouse score from 28 to 91.', signs: ['Slow pages', 'Too many apps', 'Poor Core Web Vitals'], href: spHref('performance'), cta: 'See speed work' },
  { q: 'I’m on WooCommerce, Magento or Wix', fix: 'Migrations', why: 'Products, customers, orders and redirects moved to Shopify with a tested plan, so rankings and history stay.', signs: ['Replatforming', 'High hosting costs', 'Plugin trouble'], href: spHref('migrations'), cta: 'See migrations' },
  { q: 'We’re outgrowing standard Shopify', fix: 'Shopify Plus', why: 'Checkout extensions, Functions, B2B and automation for high-volume stores.', signs: ['Flash sales', 'Wholesale', 'Many markets'], href: spHref('shopify-plus'), cta: 'See Shopify Plus' },
  { q: 'Hardly anyone finds us on Google', fix: 'Shopify SEO', why: 'Technical fixes, collection structure and product content aimed at the searches your buyers make.', signs: ['Low organic traffic', 'Duplicate URLs', 'Thin collections'], href: spHref('seo'), cta: 'See Shopify SEO' },
  { q: 'I don’t know what to fix first', fix: 'Store audit', why: 'A prioritised list across design, CRO, speed and SEO. Start with 3 free fixes from a developer.', signs: ['Unsure', 'Many opinions', 'Limited budget'], href: spHref('audit'), cta: 'See the audit' },
];

const GROUP_COPY = {
  build: 'For brands launching, rebuilding or refreshing the store itself.',
  scale: 'For stores that need more power, more systems or more countries.',
  grow: 'For live stores that want more traffic and more sales from it.',
  care: 'For teams that want reliable hands after launch.',
};

const MARKETS = [
  ['United States', 'USD', 'Main market'], ['United Kingdom', 'GBP', 'GDPR ready'], ['Australia', 'AUD', 'AU time overlap'],
  ['UAE / Dubai', 'AED', 'Arabic RTL'], ['Singapore', 'SGD', 'Asia hours'], ['Malaysia', 'MYR', 'Asia hours'], ['Europe', 'EUR', 'EU VAT, GDPR'],
];

function HubStage() {
  const tiles = [
    ['Store design', 'Build', 'lime wide'], ['', '', 'img tall', 'n04'], ['CRO', 'Grow', 'orange'], ['Plus', 'Scale', ''],
    ['A/B testing', 'Grow', 'paper'], ['SEO', 'Grow', ''], ['Migrations', 'Scale', ''], ['', '', 'img wide', 'p03'],
    ['Speed', 'Grow', ''], ['Support', 'Care', 'paper'], ['Headless', 'Scale', ''], ['Markets', 'Scale', 'lime'],
  ];
  return (
    <div className="sp-hub">
      <SpWindow url="yourstore.com">
        <div className="sp-hub__grid">
          {tiles.map(([t, g, cls, img], i) => (
            <div key={i} className={`sp-hub__t ${cls.split(' ').filter(Boolean).map((c) => `sp-hub__t--${c}`).join(' ')}`} style={{ '--i': i }}>
              {img ? <><img src={`/assets/img/shopify/${img}-desktop.jpg`} alt="" width="1440" height="900" /><span className="mono">Built by BUILDAZE</span></> : <><span className="mono">{g}</span>{t}</>}
            </div>
          ))}
        </div>
      </SpWindow>
      <svg className="sp-hub__cursor" viewBox="0 0 24 24" fill="none"><path d="M4 2l16 9.5-7 1.6L9.6 20 4 2z" fill="#F5F6F0" stroke="#0E0F0C" strokeWidth="1.5" /></svg>
      <div className="sp-float sp-float--a"><span className="mono">Services</span>19 in one team</div>
      <div className="sp-float sp-float--lime sp-float--b"><span className="mono">Mobile Lighthouse</span>28 → 91</div>
      <div className="sp-float sp-float--dark sp-float--c"><span className="mono">Portfolio</span>{SHOPIFY_WORK.length} Shopify stores</div>
    </div>
  );
}

export default function ShopifyHub() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd name="Shopify agency services" desc={DESC} faq={FAQ} type="ProfessionalService" />

      <SpHero
        kicker="BUILDAZE · Shopify experts"
        title={<>{'Your Shopify store, '}<span className="it">built to sell.</span></>}
        lead="Design, development, Shopify Plus, migrations, CRO, A/B testing, SEO and speed. Pick the problem your store has today and go straight to the fix."
        stage={<HubStage />}
        chips={['Online Store 2.0', 'Shopify Plus', 'Hydrogen', 'Markets', 'Checkout extensions']}
        secondary="Find my fix"
        secondaryHref="#diagnose"
      />

      <SpAnswer
        q="What does BUILDAZE do for Shopify stores?"
        a="BUILDAZE is a Shopify agency that designs, builds and grows Shopify and Shopify Plus stores. One team covers 19 services in four groups: build the store, scale it, grow sales and care for it after launch. Every project starts with a short review and a quote matched to your scope."
        facts={[['19', 'Shopify services'], [String(SHOPIFY_WORK.length), 'Stores in our portfolio'], ['28→91', 'Mobile Lighthouse, one rebuild'], ['2 hours', 'Reply time, working hours']]}
      />

      {/* Store directory: every service grouped as aisles. */}
      <section className="section wrap" id="services">
        <SpHead n="01" label="The store directory" title={<>{'Every Shopify service, '}<span className="it">one aisle each</span></>} lead="Four aisles, nineteen services. Each one has its own page with scope, process and questions answered." />
        <div className="sp-aisles">
          {SP_GROUPS.map(([g, name], gi) => (
            <div key={g} className={`sp-aisle sp-aisle--${g}`} data-reveal="" style={{ '--d': `${gi * 0.07}s` }}>
              <div className="sp-aisle__hd">
                <span className="mono">Aisle {gi + 1}</span>
                <b>{name}</b>
                <p>{GROUP_COPY[g]}</p>
              </div>
              <ul>
                {SP_PAGES.filter((p) => p.group === g).map((p) => (
                  <li key={p.slug}>
                    <a href={spHref(p.slug)}>
                      <span className="sp-aisle__i mono" aria-hidden="true">{p.icon}</span>
                      <span className="sp-aisle__t"><b>{p.name}</b><small>{p.short}</small></span>
                      <span className="sp-aisle__go" aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <SpSymptoms n="02" title={<>{'Where is your store '}<span className="it">stuck?</span></>} items={SYMPTOMS} />

      <SpReceipts n="03" title={<>{'Real numbers, '}<span className="it">real stores</span></>} lead="We only show results we can back up." />

      <SpWork n="04" title={<>{'Stores we’ve '}<span className="it">shipped</span></>} lead="Health, beauty, food, fashion and home brands. Logos are hidden for client privacy." />

      <SpCheckout
        n="05"
        title={<>{'From first look to '}<span className="it">launch</span></>}
        lead="The same four steps for every Shopify project, so you always know what happens next."
        steps={[
          ['Review', 'Day 1–3', 'We look at your store, analytics and goals, then send 3 quick fixes.'],
          ['Scope', 'Within a week', 'A written plan with deliverables, timeline and a quote. Fixed scope preferred.'],
          ['Build', 'On staging', 'Work happens on a copy of your theme. Your live store keeps selling.'],
          ['Launch & grow', 'Go-live + 30 days', 'Tested on real devices, launched at a quiet hour, then supported.'],
        ]}
      />

      {/* Markets we sell into. */}
      <section className="section wrap">
        <SpHead n="06" label="Where our clients sell" title={<>{'Built for '}<span className="it">every market</span></>} lead="We work remotely across time zones. Stores ship with the right currency, language and payment setup for each market." />
        <ul className="sp-mkts" data-reveal="">
          {MARKETS.map(([c, cur, note], i) => (
            <li key={c} style={{ '--i': i }}><span className="sp-mkts__cur mono">{cur}</span><b>{c}</b><span className="mono">{note}</span></li>
          ))}
        </ul>
        <div className="sp-usx" data-reveal="">
          <div className="sp-usx__l">
            <span className="mono">United States · main market</span>
            <h3>{'Shopify agency for '}<span className="it">US brands</span></h3>
            <p>The US is our main market. Every US store ships with USD pricing, sales tax set up by state, US shipping and privacy rules, and calls in your time zone, from Eastern to Pacific.</p>
          </div>
          <ul className="sp-usx__list">
            {[['USD + sales tax', 'Calculated by state, county and city'], ['ET to PT', 'Calls in your time zone'], ['Shop Pay + pay later', 'Fast checkout US shoppers know'], ['CCPA + state laws', 'Privacy choices built in']].map(([k, v]) => <li key={k}><b>{k}</b><span className="mono">{v}</span></li>)}
          </ul>
          <div className="sp-usx__cities">
            <a className="sp-ghost mono" href={spHref('us/new-york')}>Shopify agency New York ↗</a>
            <a className="sp-ghost mono" href={spHref('us/los-angeles')}>Shopify agency Los Angeles ↗</a>
            <a className="sp-ghost mono" href={spHref('us/miami')}>Shopify agency Miami ↗</a>
          </div>
        </div>
        <p className="sp-mkts__more"><a className="sp-ghost mono" href={spHref('international-markets')}>International markets setup ↗</a>{' '}<a className="sp-ghost mono" href={spHref('uk')}>Shopify agency UK ↗</a>{' '}<a className="sp-ghost mono" href={spHref('canada')}>Shopify agency Canada ↗</a>{' '}<a className="sp-ghost mono" href={spHref('australia')}>Shopify agency Australia ↗</a>{' '}<a className="sp-ghost mono" href="/fr/agence-shopify" hrefLang="fr">Agence Shopify France ↗</a>{' '}<a className="sp-ghost mono" href="/de/shopify-agentur" hrefLang="de">Shopify Agentur Deutschland ↗</a>{' '}<a className="sp-ghost mono" href="/es/agencia-shopify" hrefLang="es">Agencia Shopify España ↗</a>{' '}<a className="sp-ghost mono" href="/nl/shopify-bureau" hrefLang="nl">Shopify bureau Nederland ↗</a>{' '}<a className="sp-ghost mono" href="/it/agenzia-shopify" hrefLang="it">Agenzia Shopify Italia ↗</a>{' '}<a className="sp-ghost mono" href="/sv/shopify-byra" hrefLang="sv">Shopify byrå Sverige ↗</a>{' '}<a className="sp-ghost mono" href="/da/shopify-bureau" hrefLang="da">Shopify bureau Danmark ↗</a></p>
      </section>

      {/* How pricing works — no list prices, by design. */}
      <section className="section wrap">
        <div className="sp-price" data-reveal="">
          <div>
            <span className="sp-kick mono"><b>07</b>Pricing</span>
            <h2 className="sp-h2">{'Quoted to '}<span className="it">your store</span></h2>
          </div>
          <div className="sp-price__opts">
            <div><span className="mono">Preferred</span><b>Fixed scope</b><p>Agreed deliverables, timeline and price before work starts.</p></div>
            <div><span className="mono">Flexible</span><b>Hourly</b><p>For ongoing changes, support and smaller tasks.</p></div>
            <div><span className="mono">What sets the price</span><b>Size · complexity · time</b><p>Templates, custom features, apps, integrations and deadline. Terms apply.</p></div>
          </div>
        </div>
      </section>

      <SpFaq n="08" title={<>{'Shopify agency '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief
        service="Shopify"
        n="09"
        title={<>{'Tell us about '}<span className="it">your store</span></>}
        lead="Two minutes. We reply within 2 working hours with 3 fixes or a time for a call."
        goals={['New store', 'Redesign', 'More sales', 'Migration', 'Shopify Plus', 'Not sure']}
      />

      <SpClose title={<>{'Ready when '}<span className="it">your store is.</span></>} line="Send the link. We’ll tell you the first three things we’d change." />
      <SpSticky />
    </SvcPage>
  );
}

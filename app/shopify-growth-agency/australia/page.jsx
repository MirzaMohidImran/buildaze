import BtnIcon from '@/components/BtnIcon';
import SvcPage from '@/components/svc/SvcPage';
import { AU_VIEW, AU_PATH, NZ_PATH, AU_CITIES } from '@/components/svc/shop/auMapData';
import { Ico } from '@/components/svc/shop/ShopIcons';
import {
  spHref, SpLd, SpCrumb, SpAnswer, SpHead, SpCheckout, SpReceipts, SpWork, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'australia';
const NAME = 'Shopify agency Australia';
const DESC = 'Shopify agency for Australian and NZ brands: Shopify SEO, design, development, Plus and B2B, with GST pricing, Afterpay and Zip set up.';

export const metadata = {
  title: 'Shopify Agency Australia | Shopify Experts & SEO | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', locale: 'en_AU', title: 'Shopify Agency Australia | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['Do you work with Australian brands?', 'Yes. We build and grow Shopify stores for brands in many countries, and our portfolio includes two Australian brands: a gut-health supplements store and a gold jewellery store. Every Australian store is set up with AUD prices incl. GST, local payment options, Australian shipping and Australian Consumer Law returns.'],
  ['Are you a Shopify SEO agency?', 'Yes. Shopify SEO is one of our core services: collection structure, titles and meta, structured data, site speed, content and visibility in AI answers like ChatGPT. We also fix Shopify-specific problems such as duplicate product URLs, so your store ranks on Google.com.au.'],
  ['Are you a Shopify agency in Melbourne or Sydney?', 'We work remotely with brands in Melbourne, Sydney, Brisbane, the Gold Coast, Perth, Adelaide and across Australia and New Zealand, with calls booked in your time zone.'],
  ['How much does a Shopify agency in Australia cost?', 'It depends on the work: size, complexity and time. We prefer fixed-scope quotes so you know the cost before we start, and we also work hourly. Terms apply. Every enquiry can start with 3 free fixes.'],
  ['Can you set up Afterpay and Zip on Shopify?', 'Yes. We set up the pay-later options your payment provider supports, such as Afterpay or Zip, and add instalment messaging on product pages and in the cart, so shoppers see the split before checkout.'],
  ['How does GST work on a Shopify store in Australia?', 'Australian shoppers expect the total price, including 10% GST, on every product. Shopify can show prices incl. GST and calculate it at checkout. We set up the tax settings; your accountant confirms your registration.'],
  ['Do you work with New Zealand brands too?', 'Yes. We build stores for New Zealand brands and set up New Zealand as a market for Australian stores, with NZD prices incl. 15% GST and trans-Tasman shipping, all from one Shopify store.'],
  ['Do you build Shopify Plus and B2B stores?', 'Yes. We build Shopify Plus stores and set up Shopify B2B with company accounts, price lists and payment terms for Australian wholesalers and distributors.'],
];

/* Routes from Sydney (illustrative order flow). */
const ROUTES = ['Melbourne', 'Brisbane', 'Adelaide', 'Perth', 'Darwin', 'Hobart', 'Auckland', 'Wellington'];
const ORDERS = [['Melbourne', 'A$89.00 incl. GST', 'Afterpay'], ['Brisbane', 'A$124.50 incl. GST', 'Card'], ['Perth', 'A$56.00 incl. GST', 'Zip'], ['Auckland', 'NZ$72.00 incl. GST', 'Apple Pay']];
const LABEL = {
  Sydney: [14, 18, 'start'], Melbourne: [-12, 16, 'end'], Brisbane: [12, 4, 'start'], Perth: [12, 4, 'start'], Adelaide: [-10, -10, 'end'],
  Hobart: [12, 5, 'start'], Darwin: [12, -6, 'start'], Auckland: [-12, -8, 'end'], Wellington: [-12, 4, 'end'], Christchurch: [-12, 16, 'end'],
};

function arc(a, b) {
  const [x1, y1] = AU_CITIES[a]; const [x2, y2] = AU_CITIES[b];
  const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2;
  const dx = x2 - x1; const dy = y2 - y1; const k = 0.2;
  return `M${x1} ${y1} Q${(mx + dy * k).toFixed(1)} ${(my - dx * k).toFixed(1)} ${x2} ${y2}`;
}

function AuMap() {
  return (
    <svg className="sp-ukm__svg sp-aum__svg" viewBox={AU_VIEW} role="img" aria-label="Map of Australia and New Zealand with order routes from Sydney to other cities">
      <defs>
        <pattern id="sp-aum-dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" /></pattern>
        <linearGradient id="sp-aum-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8f542" stopOpacity=".16" /><stop offset="1" stopColor="#FF4F1F" stopOpacity=".12" /></linearGradient>
      </defs>
      {[AU_PATH, NZ_PATH].map((d, k) => (
        <g key={k}>
          <path d={d} className="sp-aum__fill" />
          <path d={d} className="sp-aum__dots" />
          <path d={d} className="sp-ukm__edge" pathLength="1" />
        </g>
      ))}
      {ROUTES.map((c, i) => (
        <g key={c}>
          <path id={`sp-aur-${i}`} d={arc('Sydney', c)} className="sp-ukm__route" pathLength="1" style={{ '--i': i }} />
          <circle r="4" className="sp-ukm__pkt">
            <animateMotion dur={`${3 + (i % 3) * 0.6}s`} begin={`${i * 0.4}s`} repeatCount="indefinite"><mpath href={`#sp-aur-${i}`} /></animateMotion>
          </circle>
        </g>
      ))}
      {Object.entries(AU_CITIES).map(([c, [x, y]], i) => {
        const [dx, dy, anchor] = LABEL[c];
        return (
          <g key={c} className={`sp-ukm__city sp-aum__city${c === 'Sydney' ? ' is-hub' : ''}`} style={{ '--i': i }}>
            <circle cx={x} cy={y} r={c === 'Sydney' ? 7.5 : 4.8} className="sp-ukm__pin" />
            <circle cx={x} cy={y} r="13" className="sp-ukm__ring" />
            <text x={x + dx} y={y + dy} textAnchor={anchor}>{c}</text>
          </g>
        );
      })}
      <text x="250" y="250" textAnchor="middle" className="sp-aum__country">AUSTRALIA</text>
      <text x="725" y="412" textAnchor="middle" className="sp-aum__country">NEW ZEALAND</text>
    </svg>
  );
}

function AuHero() {
  return (
    <section className="sp-hero sp-hero--uk sp-hero--au">
      <div className="sp-ukbg" aria-hidden="true"><i className="sp-ukbg__b1"></i><i className="sp-ukbg__b2"></i><i className="sp-ukbg__b3"></i><span className="sp-ukbg__dots"></span><span className="sp-ukbg__grain"></span></div>
      <div className="sp-hero__grid sp-aum__grid wrap">
        <div className="sp-hero__copy">
          <SpCrumb name="Australia" />
          <span className="sp-hero__kick mono" data-reveal=""><i className="sp-dot" aria-hidden="true"></i>Shopify agency · Australia &amp; NZ</span>
          <h1 className="sp-hero__h" data-split="">{'Shopify agency '}<span className="it">Australia.</span></h1>
          <p className="sp-hero__lead" data-reveal="">Shopify experts for Australian and New Zealand brands: Shopify SEO, website design, development, Shopify Plus and B2B. Stores set up the local way: AUD prices incl. GST, Afterpay and Zip, fast metro delivery and returns that follow Australian Consumer Law.</p>
          <div className="sp-hero__cta" data-reveal="">
            <a className="btn btn--sun" href="#brief">Get 3 free fixes <BtnIcon /></a>
            <a className="sp-ghost mono" href="#work">See Shopify work ↓</a>
          </div>
          <dl className="sp-ukstat" data-reveal="">
            <div><dt className="mono">Pricing</dt><dd>AUD incl. GST</dd></div>
            <div><dt className="mono">Markets</dt><dd>AU + NZ</dd></div>
            <div><dt className="mono">Calls</dt><dd>AWST to NZT</dd></div>
          </dl>
        </div>
        <div className="sp-hero__stage sp-ukm sp-aum" aria-hidden="true">
          <AuMap />
          <div className="sp-ukm__toasts sp-aum__toasts">
            {ORDERS.map(([c, p, m], i) => (
              <div key={c} className="sp-ukm__toast" style={{ '--i': i }}>
                <span className="sp-ukm__ic"><Ico name="bag" /></span>
                <div><b>New order · {c}</b><span className="mono">{p} · {m}</span></div>
              </div>
            ))}
          </div>
          <div className="sp-ukm__cut sp-aum__cut">
            <span className="mono">Pay later</span>
            <b>4 payments of A$22.25</b>
            <i aria-hidden="true"><em></em></i>
          </div>
        </div>
      </div>
    </section>
  );
}

const CITIES = [
  ['Melbourne', 'AET', 'Fashion, beauty and DTC brands across Victoria.', 'Shopify SEO Melbourne'],
  ['Sydney', 'AET', 'Lifestyle, wellness and Shopify Plus brands in NSW.', 'Shopify web design Sydney'],
  ['Brisbane', 'AEST', 'Growing Queensland brands, Gold Coast included.', 'Shopify developer Brisbane'],
  ['Perth', 'AWST', 'West Coast brands, with calls in Perth hours.', 'Shopify developer Perth'],
  ['Auckland', 'NZT', 'New Zealand brands selling at home and to Australia.', 'Shopify developer Auckland'],
];

const SERVICES = [
  ['seo', 'Shopify SEO agency', 'Rank on Google.com.au and show up in AI answers.', 'up', true],
  ['shopify-plus', 'Shopify Plus agency', 'Plus builds, checkout and automation.', 'plus'],
  ['b2b', 'Shopify B2B', 'Company accounts, price lists and payment terms.', 'b2b'],
  ['store-design-development', 'Shopify website design', 'A custom store built around your brand and Australian buyers.', 'pen', true],
  ['migrations', 'Shopify migration', 'From WooCommerce, Magento or BigCommerce, SEO intact.', 'swap'],
  ['conversion-rate-optimization', 'Conversion optimisation', 'Fix the leaks between visit and checkout.', 'funnel'],
  ['hire-shopify-developer', 'Hire a Shopify developer', 'Fixed scope, hourly or dedicated.', 'wrench', true],
  ['international-markets', 'Sell to NZ and beyond', 'NZD, US and UK markets from one Shopify store.', 'globe', true],
];

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd
        slug={SLUG} name={NAME} desc={DESC} faq={FAQ}
        area={[{ '@type': 'Country', name: 'Australia' }, { '@type': 'Country', name: 'New Zealand' }, ...['Melbourne', 'Sydney', 'Brisbane', 'Gold Coast', 'Perth', 'Adelaide', 'Canberra', 'Hobart', 'Auckland', 'Wellington', 'Christchurch'].map((c) => ({ '@type': 'City', name: c }))]}
      />

      <AuHero />

      <SpAnswer
        q="What does a Shopify agency in Australia do?"
        a="An Australian Shopify agency designs, builds and grows Shopify stores for Australian brands, set up with AUD prices incl. GST, pay-later options like Afterpay and Zip, Australian shipping and returns under Australian Consumer Law. BUILDAZE covers Shopify SEO, website design, development, Shopify Plus and B2B for Australia and New Zealand."
        facts={[['AUD', 'Prices incl. 10% GST'], ['AU + NZ', 'One store, two markets'], ['2', 'Australian brands in our portfolio']]}
      />

      {/* Signature: what Australian shoppers look for. */}
      <section className="section wrap">
        <SpHead n="01" label="Built for Australian shoppers" title={<>{'What Australian shoppers '}<span className="it">look for</span></>} lead="Six details that make a Shopify store feel local in Australia and New Zealand. Every store we build for these markets gets all of them." />
        <div className="sp-ukb">
          <article className="sp-ukb__c sp-ukb__c--vat" data-reveal="">
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="tag" /></span><span className="mono">01</span></div>
            <b>AUD prices incl. GST</b><p>Australian shoppers expect the full price, GST included, on every product. No US dollars, no surprises at checkout.</p>
            <div className="sp-ukb__vis sp-vat" aria-hidden="true"><span className="sp-vat__a">$80.00 <em className="mono">ex GST</em></span><span className="sp-vat__b">$88.00 <em className="mono">incl. GST</em></span></div>
          </article>
          <article className="sp-ukb__c sp-ukb__c--pay" data-reveal="" style={{ '--d': '.06s' }}>
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="split" /></span><span className="mono">02</span></div>
            <b>Afterpay and Zip</b><p>Pay-later is part of how Australians shop. Instalments shown on product pages and in the cart, where your provider supports them.</p>
            <div className="sp-ukb__vis sp-p3" aria-hidden="true">{['Today', '2–4 weeks', '6 weeks'].map((t, i) => <span key={t} style={{ '--i': i }}><i></i><em className="mono">{t}</em></span>)}</div>
          </article>
          <article className="sp-ukb__c sp-ukb__c--del" data-reveal="" style={{ '--d': '.12s' }}>
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="van" /></span><span className="mono">03</span></div>
            <b>Delivery across a big country</b><p>Metro, regional and express options with honest delivery times, plus click and collect if you have a store.</p>
            <ul className="sp-ukb__vis sp-tax" aria-hidden="true">{[['Metro', '1–3 days'], ['Regional', '3–7 days'], ['Express', 'Next day']].map(([p, r], i) => <li key={p} style={{ '--i': i }}><span>{p}</span><b className="mono">{r}</b></li>)}</ul>
          </article>
          <article className="sp-ukb__c sp-ukb__c--ret" data-reveal="">
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="back" /></span><span className="mono">04</span></div>
            <b>Returns under Australian Consumer Law</b><p>A clear returns page that explains consumer guarantees: repair, replacement or refund for a major problem.</p>
            <div className="sp-ukb__vis sp-ret" aria-hidden="true"><span className="sp-ret__n">3</span><span className="mono">remedies: repair, replace, refund</span></div>
          </article>
          <article className="sp-ukb__c sp-ukb__c--en" data-reveal="" style={{ '--d': '.06s' }}>
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="globe" /></span><span className="mono">05</span></div>
            <b>New Zealand, from the same store</b><p>A New Zealand market with its own prices and shipping, so Kiwi shoppers don’t see Australian dollars.</p>
            <ul className="sp-ukb__vis sp-en sp-en--fr" aria-hidden="true">{['NZD prices', 'GST 15% included', 'Trans-Tasman shipping'].map((t, i) => <li key={t} style={{ '--i': i }}><span aria-hidden="true">✓</span><b>{t}</b></li>)}</ul>
          </article>
          <article className="sp-ukb__c sp-ukb__c--ck" data-reveal="" style={{ '--d': '.12s' }}>
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="shield" /></span><span className="mono">06</span></div>
            <b>Spam Act-ready sign-up</b><p>Australia’s Spam Act needs consent before marketing emails and SMS. Forms set up to ask properly.</p>
            <div className="sp-ukb__vis sp-ck" aria-hidden="true">{['Order updates', 'Newsletter', 'SMS offers'].map((t, i) => <span key={t} style={{ '--i': i }}><em>{t}</em><i className={i === 0 ? 'is-on' : ''}></i></span>)}</div>
          </article>
        </div>
        <p className="sp-vs__src mono">Delivery times are examples. Pay-later options depend on your payment provider. Your accountant confirms GST registration.</p>
      </section>

      {/* Local: cities and time zones. */}
      <section className="section wrap">
        <SpHead n="02" label="Across Australia and NZ" title={<>{'Shopify experts, '}<span className="it">Perth to Auckland</span></>} lead="We work remotely with Australian and New Zealand brands and book calls in your time zone." />
        <ul className="sp-cacity">
          {CITIES.map(([c, tz, p, k], i) => (
            <li key={c} data-reveal="" style={{ '--d': `${i * 0.05}s` }}>
              <div className="sp-cacity__top"><b>{c}</b><span className="mono">{tz}</span></div>
              <p>{p}</p>
              <span className="sp-cacity__k mono">{k}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap">
        <SpHead n="03" label="Shopify services in Australia" title={<>{'Everything Shopify, '}<span className="it">one team</span></>} lead="Pick the job. Each page explains what we do, how long it takes and what you get." />
        <ul className="sp-ukdir">
          {SERVICES.map(([s, t, p, ic, wide], i) => (
            <li key={s} className={wide ? 'is-wide' : ''} data-reveal="" style={{ '--d': `${(i % 4) * 0.05}s` }}>
              <a href={spHref(s)}>
                <span className="sp-ukdir__ic"><Ico name={ic} /></span>
                <span className="sp-ukdir__tx"><b>{t}</b><span>{p}</span></span>
                <i aria-hidden="true">↗</i>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <SpWork n="04" title={<>{'Shopify stores '}<span className="it">we’ve built</span></>} lead="Including two Australian brands. Every store here is real client work." ids={['p02', 'p15', 'p16', 'p18', 'n03', 'p05', 'p13', 'n04']} />

      <SpReceipts n="05" title={<>{'Results from '}<span className="it">real projects</span></>} pick={['speed', 'cart', 'stores']} />

      <SpCheckout
        n="06"
        title={<>{'How we work '}<span className="it">with Australian teams</span></>}
        steps={[
          ['Brief', 'Day 1', 'Send the store. We reply within 2 working hours.'],
          ['Call', 'Your time zone', 'Goals, scope and markets agreed.'],
          ['Quote', 'Days 2–4', 'Fixed scope preferred. Terms apply.'],
          ['Build', 'Weekly', 'Preview links and updates every week.'],
          ['Launch', 'Go live', 'Tested on AUD checkout, GST and pay-later.'],
        ]}
      />

      <SpFit
        n="07"
        yes={['You are an Australian or NZ brand on Shopify or moving to it', 'You want Shopify SEO and design from one team', 'You sell across the Tasman or plan to go global']}
        no={['You need someone in your office every day', 'You aren’t using or planning to use Shopify', 'You only want the cheapest quote']}
      />

      <SpFaq n="08" title={<>{'Australia Shopify '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="09" title={<>{'Get 3 free fixes '}<span className="it">for your Australian store</span></>} lead="Send your store URL. A Shopify developer replies within 2 working hours." goals={['New store', 'Redesign', 'Shopify SEO', 'Shopify Plus', 'Sell to NZ']} />

      <SpRelated current={SLUG} n="10" pick={['seo', 'store-design-development', 'shopify-plus', 'international-markets']} />

      <SpClose title={<>{'Your Australian Shopify team, '}<span className="it">ready.</span></>} line="Send the store. We’ll reply in your time zone." />
      <SpSticky />
    </SvcPage>
  );
}

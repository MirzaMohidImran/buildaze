import BtnIcon from '@/components/BtnIcon';
import SvcPage from '@/components/svc/SvcPage';
import { UK_VIEW, UK_PATH, UK_CITIES } from '@/components/svc/shop/ukMapData';
import { Ico } from '@/components/svc/shop/ShopIcons';
import {
  spHref, SpLd, SpCrumb, SpAnswer, SpHead, SpCheckout, SpReceipts, SpWork, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'uk';
const NAME = 'Shopify agency UK';
const DESC = 'Shopify agency for UK brands: Shopify design, development, Plus, SEO and CRO, with VAT-inclusive pricing, Klarna, Clearpay and UK delivery.';

export const metadata = {
  title: 'Shopify Agency UK | Shopify Experts for UK Brands | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', locale: 'en_GB', title: 'Shopify Agency UK | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['Do you work with UK brands?', 'Yes. We build and grow Shopify stores for brands in many countries, and set every UK store up for UK shoppers: GBP prices with VAT, UK delivery options, popular UK payment methods and UK English copy.'],
  ['Do you work in UK hours?', 'Yes. Calls and updates are scheduled in UK working hours, and you get a named developer and a shared board so you always know what is happening.'],
  ['What Shopify services do you offer in the UK?', 'Shopify website design and development, redesigns, Shopify Plus, migrations, theme development, Shopify SEO, conversion rate optimisation, speed work, integrations and ongoing support.'],
  ['Can you help us sell from the UK to Europe?', 'Yes. We set up Shopify Markets for EU countries with euro pricing, local languages, duties and tax settings, so EU shoppers see clear prices at checkout. Your accountant confirms your VAT registrations.'],
  ['How much does a Shopify agency in the UK cost?', 'It depends on the work: size, complexity and time. We prefer fixed-scope quotes so you know the cost before we start, and we also work hourly. Terms apply. Every enquiry can start with 3 free fixes.'],
  ['Do UK stores need anything special legally?', 'UK online stores should show clear prices, delivery and returns information, respect the 14-day cancellation right for most online purchases, and ask for cookie consent under UK GDPR. We set up the pages and settings; your legal adviser confirms the wording.'],
];

/* Delivery routes drawn from London to other UK cities (illustrative). */
const ROUTES = ['Manchester', 'Leeds', 'Newcastle', 'Glasgow', 'Edinburgh', 'Belfast', 'Cardiff', 'Birmingham'];
const ORDERS = [['Leeds', '£64.00', 'Klarna'], ['Glasgow', '£112.50', 'Apple Pay'], ['Cardiff', '£38.00', 'Clearpay'], ['Belfast', '£86.20', 'Card']];

function arc(a, b) {
  const [x1, y1] = UK_CITIES[a]; const [x2, y2] = UK_CITIES[b];
  const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2;
  const dx = x2 - x1; const dy = y2 - y1; const k = 0.28;
  return `M${x1} ${y1} Q${(mx - dy * k).toFixed(1)} ${(my + dx * k).toFixed(1)} ${x2} ${y2}`;
}

const LEFT = new Set(['Glasgow', 'Belfast', 'Cardiff', 'Manchester']);

function UkMap() {
  return (
    <svg className="sp-ukm__svg" viewBox={UK_VIEW} role="img" aria-label="Map of the United Kingdom with delivery routes from London">
      <defs>
        <pattern id="sp-ukm-dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" /></pattern>
        <linearGradient id="sp-ukm-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c8f542" stopOpacity=".16" /><stop offset="1" stopColor="#FF4F1F" stopOpacity=".10" /></linearGradient>
      </defs>
      <path d={UK_PATH} className="sp-ukm__fill" />
      <path d={UK_PATH} className="sp-ukm__dots" />
      <path d={UK_PATH} className="sp-ukm__edge" pathLength="1" />
      {ROUTES.map((c, i) => (
        <g key={c}>
          <path id={`sp-ukr-${i}`} d={arc('London', c)} className="sp-ukm__route" pathLength="1" style={{ '--i': i }} />
          <circle r="3" className="sp-ukm__pkt">
            <animateMotion dur={`${2.8 + (i % 3) * 0.5}s`} begin={`${i * 0.45}s`} repeatCount="indefinite"><mpath href={`#sp-ukr-${i}`} /></animateMotion>
          </circle>
        </g>
      ))}
      {Object.entries(UK_CITIES).filter(([c]) => c !== 'Bristol').map(([c, [x, y]], i) => (
        <g key={c} className={`sp-ukm__city${c === 'London' ? ' is-hub' : ''}`} style={{ '--i': i }}>
          <circle cx={x} cy={y} r={c === 'London' ? 6 : 3.6} className="sp-ukm__pin" />
          <circle cx={x} cy={y} r="10" className="sp-ukm__ring" />
          <text x={x + (LEFT.has(c) ? -10 : 10)} y={y + 3.5} textAnchor={LEFT.has(c) ? 'end' : 'start'}>{c}</text>
        </g>
      ))}
    </svg>
  );
}

function UkHero() {
  return (
    <section className="sp-hero sp-hero--uk">
      <div className="sp-ukbg" aria-hidden="true"><i className="sp-ukbg__b1"></i><i className="sp-ukbg__b2"></i><i className="sp-ukbg__b3"></i><span className="sp-ukbg__dots"></span><span className="sp-ukbg__grain"></span></div>
      <div className="sp-hero__grid wrap">
        <div className="sp-hero__copy">
          <SpCrumb name="UK" />
          <span className="sp-hero__kick mono" data-reveal=""><i className="sp-dot" aria-hidden="true"></i>Shopify agency · United Kingdom</span>
          <h1 className="sp-hero__h" data-split="">{'Shopify agency '}<span className="it">for UK brands.</span></h1>
          <p className="sp-hero__lead" data-reveal="">Shopify website design, development and growth for UK brands. Stores set up the way UK shoppers buy: VAT-inclusive prices, Klarna and Clearpay, clear delivery cut-offs and UK English, with calls in UK hours.</p>
          <div className="sp-hero__cta" data-reveal="">
            <a className="btn btn--sun" href="#brief">Get 3 free fixes <BtnIcon /></a>
            <a className="sp-ghost mono" href="#work">See Shopify work ↓</a>
          </div>
          <dl className="sp-ukstat" data-reveal="">
            <div><dt className="mono">Pricing</dt><dd>£ incl. VAT</dd></div>
            <div><dt className="mono">Calls</dt><dd>UK hours</dd></div>
            <div><dt className="mono">Experience</dt><dd>300+ projects</dd></div>
          </dl>
        </div>
        <div className="sp-hero__stage sp-ukm" aria-hidden="true">
          <UkMap />
          <div className="sp-ukm__toasts">
            {ORDERS.map(([c, p, m], i) => (
              <div key={c} className="sp-ukm__toast" style={{ '--i': i }}>
                <span className="sp-ukm__ic"><Ico name="bag" /></span>
                <div><b>New order · {c}</b><span className="mono">{p} incl. VAT · {m}</span></div>
              </div>
            ))}
          </div>
          <div className="sp-ukm__cut">
            <span className="mono">Next-day cut-off</span>
            <b>Order by 2pm</b>
            <i aria-hidden="true"><em></em></i>
          </div>
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  ['store-design-development', 'Shopify website design', 'A custom store built around your brand and UK buyers.', 'pen', true],
  ['shopify-plus', 'Shopify Plus', 'Plus builds, checkout extensions and automation.', 'plus'],
  ['seo', 'Shopify SEO', 'Rank on Google UK and show up in AI answers.', 'up'],
  ['conversion-rate-optimization', 'Conversion rate optimisation', 'Fix the leaks between visit and checkout.', 'funnel'],
  ['migrations', 'Migrations to Shopify', 'From WooCommerce, Magento or BigCommerce, SEO intact.', 'swap', true],
  ['redesign', 'Store redesign', 'A fresh store without losing rankings or data.', 'refresh'],
  ['international-markets', 'Selling into Europe', 'Euro pricing, languages, duties and taxes.', 'globe', true],
  ['maintenance-support', 'Support + maintenance', 'Fixes, updates and changes in UK hours.', 'wrench', true],
];

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} area={[{ '@type': 'Country', name: 'United Kingdom' }, ...['London', 'Manchester', 'Birmingham', 'Leeds', 'Glasgow', 'Edinburgh'].map((c) => ({ '@type': 'City', name: c }))]} />

      <UkHero />

      <SpAnswer
        q="What does a Shopify agency in the UK do?"
        a="A UK Shopify agency designs, builds and grows Shopify stores for UK brands, set up for UK shoppers with VAT-inclusive pricing, UK payment and delivery options and UK English. BUILDAZE covers design, development, Shopify Plus, SEO, CRO and support, with calls in UK hours."
        facts={[['£ + VAT', 'Prices the UK way'], ['UK hours', 'Calls and updates'], ['300+', 'Shopify projects']]}
      />

      {/* Signature: what UK shoppers expect, as a living bento. */}
      <section className="section wrap">
        <SpHead n="01" label="Built for UK shoppers" title={<>{'What UK shoppers '}<span className="it">look for</span></>} lead="Six details UK shoppers notice at once. Every UK store we build gets all of them." />
        <div className="sp-ukb">
          <article className="sp-ukb__c sp-ukb__c--vat" data-reveal="">
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="tag" /></span><span className="mono">01</span></div>
            <b>VAT-inclusive prices</b><p>UK shoppers expect the price they see to be the price they pay.</p>
            <div className="sp-ukb__vis sp-vat" aria-hidden="true"><span className="sp-vat__a">£40.00 <em className="mono">+ VAT</em></span><span className="sp-vat__b">£48.00 <em className="mono">incl. VAT</em></span></div>
          </article>
          <article className="sp-ukb__c sp-ukb__c--pay" data-reveal="" style={{ '--d': '.06s' }}>
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="split" /></span><span className="mono">02</span></div>
            <b>Pay later options</b><p>Klarna, Clearpay and PayPal Pay in 3 are familiar at UK checkouts.</p>
            <div className="sp-ukb__vis sp-p3" aria-hidden="true">{['Today', '30 days', '60 days'].map((t, i) => <span key={t} style={{ '--i': i }}><i></i><em className="mono">{t}</em></span>)}</div>
          </article>
          <article className="sp-ukb__c sp-ukb__c--del" data-reveal="" style={{ '--d': '.12s' }}>
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="van" /></span><span className="mono">03</span></div>
            <b>Clear delivery cut-offs</b><p>Next-day and tracked options, with an order-by time on product pages.</p>
            <div className="sp-ukb__vis sp-del" aria-hidden="true"><span className="mono">Order within</span><b className="sp-del__t"><span>02</span>:<span>14</span>:<span className="sp-del__s"></span></b><span className="mono">for next-day delivery</span></div>
          </article>
          <article className="sp-ukb__c sp-ukb__c--ret" data-reveal="">
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="back" /></span><span className="mono">04</span></div>
            <b>Easy returns</b><p>A plain returns page and the 14-day cancellation right explained.</p>
            <div className="sp-ukb__vis sp-ret" aria-hidden="true"><span className="sp-ret__n">14</span><span className="mono">day cancellation right</span></div>
          </article>
          <article className="sp-ukb__c sp-ukb__c--en" data-reveal="" style={{ '--d': '.06s' }}>
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="aa" /></span><span className="mono">05</span></div>
            <b>UK English</b><p>Small words that make a store feel local.</p>
            <ul className="sp-ukb__vis sp-en" aria-hidden="true">{[['Cart', 'Basket'], ['Color', 'Colour'], ['Zip code', 'Postcode']].map(([a, b], i) => <li key={a} style={{ '--i': i }}><s>{a}</s><b>{b}</b></li>)}</ul>
          </article>
          <article className="sp-ukb__c sp-ukb__c--ck" data-reveal="" style={{ '--d': '.12s' }}>
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="shield" /></span><span className="mono">06</span></div>
            <b>Cookie consent</b><p>A UK GDPR-friendly banner that doesn’t break tracking.</p>
            <div className="sp-ukb__vis sp-ck" aria-hidden="true">{['Necessary', 'Analytics', 'Marketing'].map((t, i) => <span key={t} style={{ '--i': i }}><em>{t}</em><i className={i === 0 ? 'is-on' : ''}></i></span>)}</div>
          </article>
        </div>
      </section>

      {/* UK service directory. */}
      <section className="section wrap">
        <SpHead n="02" label="Shopify services in the UK" title={<>{'Everything Shopify, '}<span className="it">one team</span></>} lead="Pick the job. Each page explains what we do, how long it takes and what you get." />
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

      <SpWork n="03" title={<>{'Shopify stores '}<span className="it">we’ve built</span></>} />

      <SpReceipts n="04" title={<>{'Results from '}<span className="it">real projects</span></>} pick={['speed', 'cart', 'stores']} />

      <SpCheckout
        n="05"
        title={<>{'How we work '}<span className="it">with UK teams</span></>}
        steps={[
          ['Brief', 'Day 1', 'Send the store. We reply within 2 working hours.'],
          ['Call', 'UK hours', 'Goals, scope and timeline agreed.'],
          ['Quote', 'Days 2–4', 'Fixed scope preferred. Terms apply.'],
          ['Build', 'Weekly', 'Preview links and updates every week.'],
          ['Launch', 'Go live', 'Tested on UK checkout, delivery and tax.'],
        ]}
      />

      <SpFit
        n="06"
        yes={['You are a UK brand on Shopify or moving to it', 'You want a team that knows UK checkout habits', 'You plan to sell into Europe too']}
        no={['You need someone in your office every day', 'You aren’t using or planning to use Shopify', 'You only want the cheapest quote']}
      />

      <SpFaq n="07" title={<>{'UK Shopify '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="08" title={<>{'Get 3 free fixes '}<span className="it">for your UK store</span></>} lead="Send your store URL. A Shopify developer replies within 2 working hours." goals={['New store', 'Redesign', 'Shopify Plus', 'SEO + CRO', 'Not sure']} />

      <SpRelated current={SLUG} n="09" pick={['store-design-development', 'shopify-plus', 'seo', 'international-markets']} />

      <SpClose title={<>{'Your UK Shopify team, '}<span className="it">ready.</span></>} line="Send the store. We’ll reply in UK hours." />
      <SpSticky />
    </SvcPage>
  );
}

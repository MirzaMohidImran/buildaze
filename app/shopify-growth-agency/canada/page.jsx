import BtnIcon from '@/components/BtnIcon';
import SvcPage from '@/components/svc/SvcPage';
import { CA_VIEW, CA_PATH, CA_CITIES } from '@/components/svc/shop/caMapData';
import { Ico } from '@/components/svc/shop/ShopIcons';
import {
  spHref, SpLd, SpCrumb, SpAnswer, SpHead, SpCheckout, SpReceipts, SpWork, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'canada';
const NAME = 'Shopify agency Canada';
const DESC = 'Shopify agency for Canadian brands: design, development, Shopify Plus, B2B and SEO, with CAD pricing, provincial taxes and French stores.';

export const metadata = {
  title: 'Shopify Agency Canada | Shopify Experts & Developers | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', locale: 'en_CA', title: 'Shopify Agency Canada | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['Do you work with Canadian brands?', 'Yes. We build and grow Shopify stores for brands in many countries, including a Canadian home-supplies brand in our portfolio. Every Canadian store is set up with CAD pricing, provincial taxes, Canadian shipping and, where needed, French.'],
  ['Are you a Shopify agency in Toronto?', 'We work remotely with brands in Toronto, Vancouver, Montreal, Calgary, Ottawa and across Canada, with calls scheduled in your time zone: Eastern, Central, Mountain, Pacific or Atlantic.'],
  ['Can you build a French Shopify store for Quebec?', 'Yes. We set up English and French with Shopify Markets, translate the store, checkout and emails, and keep separate French URLs so French pages can rank in Google. Quebec’s language rules expect French to be available, so we plan for it from the start.'],
  ['How does Shopify handle Canadian sales taxes?', 'Shopify can calculate GST, HST, PST and QST based on where the customer is. We set up your tax settings and registrations in Shopify; your accountant confirms where you need to register.'],
  ['How much does a Shopify agency in Canada cost?', 'It depends on the work: size, complexity and time. We prefer fixed-scope quotes so you know the cost before we start, and we also work hourly. Terms apply. Every enquiry can start with 3 free fixes.'],
  ['Do you work with Shopify Plus and B2B stores in Canada?', 'Yes. We build Shopify Plus stores and set up Shopify B2B with company accounts, price lists and net terms for Canadian wholesalers and distributors.'],
  ['Can you help us sell to the US from Canada?', 'Yes. We set up a US market with USD pricing, duties and shipping shown at checkout, and US-focused SEO, all from one Shopify store.'],
  ['Is Shopify a Canadian company?', 'Yes. Shopify was founded in Ottawa, which is one reason it is the default choice for so many Canadian brands.'],
];

/* Routes from Toronto (illustrative order flow). */
const ROUTES = ['Vancouver', 'Calgary', 'Edmonton', 'Winnipeg', 'Ottawa', 'Montreal', 'Quebec City', 'Halifax'];
const ORDERS = [['Vancouver', '$89.00 CAD', '+ GST/PST'], ['Montreal', '$124.50 CAD', '+ GST/QST'], ['Calgary', '$56.00 CAD', '+ GST'], ['Halifax', '$72.00 CAD', '+ HST']];
const LABEL = {
  Vancouver: [-12, 4, 'end'], Calgary: [0, 20, 'middle'], Edmonton: [10, -6, 'start'], Winnipeg: [0, 22, 'middle'],
  Toronto: [-12, 16, 'end'], Ottawa: [-12, -4, 'end'], Montreal: [8, 22, 'start'], 'Quebec City': [-6, -14, 'end'], Halifax: [12, 4, 'start'],
};

function arc(a, b) {
  const [x1, y1] = CA_CITIES[a]; const [x2, y2] = CA_CITIES[b];
  const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2;
  const dx = x2 - x1; const dy = y2 - y1; const k = 0.22;
  return `M${x1} ${y1} Q${(mx + dy * k).toFixed(1)} ${(my - dx * k).toFixed(1)} ${x2} ${y2}`;
}

function CaMap() {
  return (
    <svg className="sp-ukm__svg sp-cam__svg" viewBox={CA_VIEW} role="img" aria-label="Map of Canada with order routes from Toronto to other Canadian cities">
      <defs>
        <pattern id="sp-cam-dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" /></pattern>
        <linearGradient id="sp-cam-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8f542" stopOpacity=".16" /><stop offset="1" stopColor="#FF4F1F" stopOpacity=".12" /></linearGradient>
      </defs>
      <path d={CA_PATH} className="sp-cam__fill" />
      <path d={CA_PATH} className="sp-cam__dots" />
      <path d={CA_PATH} className="sp-ukm__edge" pathLength="1" />
      {ROUTES.map((c, i) => (
        <g key={c}>
          <path id={`sp-car-${i}`} d={arc('Toronto', c)} className="sp-ukm__route" pathLength="1" style={{ '--i': i }} />
          <circle r="4" className="sp-ukm__pkt">
            <animateMotion dur={`${3 + (i % 3) * 0.6}s`} begin={`${i * 0.4}s`} repeatCount="indefinite"><mpath href={`#sp-car-${i}`} /></animateMotion>
          </circle>
        </g>
      ))}
      {Object.entries(CA_CITIES).map(([c, [x, y]], i) => {
        const [dx, dy, anchor] = LABEL[c];
        return (
          <g key={c} className={`sp-ukm__city sp-cam__city${c === 'Toronto' ? ' is-hub' : ''}`} style={{ '--i': i }}>
            <circle cx={x} cy={y} r={c === 'Toronto' ? 7.5 : 4.8} className="sp-ukm__pin" />
            <circle cx={x} cy={y} r="13" className="sp-ukm__ring" />
            <text x={x + dx} y={y + dy} textAnchor={anchor}>{c}</text>
          </g>
        );
      })}
    </svg>
  );
}

function CaHero() {
  return (
    <section className="sp-hero sp-hero--uk sp-hero--ca">
      <div className="sp-ukbg" aria-hidden="true"><i className="sp-ukbg__b1"></i><i className="sp-ukbg__b2"></i><i className="sp-ukbg__b3"></i><span className="sp-ukbg__dots"></span><span className="sp-ukbg__grain"></span></div>
      <div className="sp-hero__grid sp-cam__grid wrap">
        <div className="sp-hero__copy">
          <SpCrumb name="Canada" />
          <span className="sp-hero__kick mono" data-reveal=""><i className="sp-dot" aria-hidden="true"></i>Shopify agency · Canada</span>
          <h1 className="sp-hero__h" data-split="">{'Shopify agency '}<span className="it">Canada.</span></h1>
          <p className="sp-hero__lead" data-reveal="">Shopify experts for Canadian brands: design, development, Shopify Plus, B2B and SEO. Stores set up the Canadian way: CAD pricing, GST, HST, PST and QST by province, English and French, and calls in your time zone, from Vancouver to Halifax.</p>
          <div className="sp-hero__cta" data-reveal="">
            <a className="btn btn--sun" href="#brief">Get 3 free fixes <BtnIcon /></a>
            <a className="sp-ghost mono" href="#work">See Shopify work ↓</a>
          </div>
          <dl className="sp-ukstat" data-reveal="">
            <div><dt className="mono">Pricing</dt><dd>CAD + tax</dd></div>
            <div><dt className="mono">Languages</dt><dd>EN + FR</dd></div>
            <div><dt className="mono">Time zones</dt><dd>PT to AT</dd></div>
          </dl>
        </div>
        <div className="sp-hero__stage sp-ukm sp-cam" aria-hidden="true">
          <CaMap />
          <div className="sp-ukm__toasts sp-cam__toasts">
            {ORDERS.map(([c, p, t], i) => (
              <div key={c} className="sp-ukm__toast" style={{ '--i': i }}>
                <span className="sp-ukm__ic"><Ico name="bag" /></span>
                <div><b>New order · {c}</b><span className="mono">{p} {t}</span></div>
              </div>
            ))}
          </div>
          <div className="sp-ukm__cut sp-cam__lang">
            <span className="mono">Store language</span>
            <b className="sp-cam__sw"><span>Add to cart</span><span lang="fr">Ajouter au panier</span></b>
            <i aria-hidden="true"><em></em></i>
          </div>
        </div>
      </div>
    </section>
  );
}

const TAXES = [['Ontario', 'HST 13%'], ['British Columbia', 'GST 5% + PST 7%'], ['Quebec', 'GST 5% + QST 9.975%'], ['Alberta', 'GST 5%']];

const CITIES = [
  ['Toronto', 'ET', 'Fashion, beauty and DTC brands across the GTA.'],
  ['Vancouver', 'PT', 'Outdoor, wellness and lifestyle brands on the West Coast.'],
  ['Montreal', 'ET', 'Bilingual stores in English and French for Quebec.'],
  ['Calgary', 'MT', 'Growing Prairie brands, B2B and wholesale.'],
  ['Ottawa', 'ET', 'Where Shopify began. Startups and product brands.'],
];

const SERVICES = [
  ['store-design-development', 'Shopify web design', 'A custom store built around your brand and Canadian buyers.', 'pen', true],
  ['shopify-plus', 'Shopify Plus agency', 'Plus builds, checkout extensions and automation.', 'plus'],
  ['seo', 'Shopify SEO', 'Rank on Google.ca and show up in AI answers.', 'up'],
  ['b2b', 'Shopify B2B', 'Company accounts, price lists and net terms.', 'b2b'],
  ['international-markets', 'English + French + US', 'Bilingual stores and a US market from one store.', 'lang', true],
  ['migrations', 'Shopify migration', 'From WooCommerce, Magento or BigCommerce, SEO intact.', 'swap'],
  ['hire-shopify-developer', 'Hire a Shopify developer', 'Fixed scope, hourly or dedicated.', 'wrench', true],
  ['conversion-rate-optimization', 'Conversion optimisation', 'Fix the leaks between visit and checkout.', 'funnel'],
];

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd
        slug={SLUG} name={NAME} desc={DESC} faq={FAQ}
        area={[{ '@type': 'Country', name: 'Canada' }, ...['Toronto', 'Vancouver', 'Montreal', 'Calgary', 'Ottawa', 'Edmonton', 'Winnipeg', 'Quebec City', 'Halifax'].map((c) => ({ '@type': 'City', name: c }))]}
      />

      <CaHero />

      <SpAnswer
        q="What does a Shopify agency in Canada do?"
        a="A Canadian Shopify agency designs, builds and grows Shopify stores for Canadian brands, set up with CAD pricing, provincial sales taxes, English and French, and Canadian shipping. BUILDAZE covers design, development, Shopify Plus, B2B, SEO and CRO, with calls in Canadian time zones."
        facts={[['CAD', 'Prices and checkout'], ['EN + FR', 'Bilingual stores for Quebec'], ['5 zones', 'Calls from PT to AT']]}
      />

      {/* Signature: what Canadian shoppers look for. */}
      <section className="section wrap">
        <SpHead n="01" label="Built for Canadian shoppers" title={<>{'What Canadian shoppers '}<span className="it">look for</span></>} lead="Six details that make a Shopify store feel Canadian. Every Canadian store we build gets all of them." />
        <div className="sp-ukb">
          <article className="sp-ukb__c sp-ukb__c--vat" data-reveal="">
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="tag" /></span><span className="mono">01</span></div>
            <b>Prices in CAD</b><p>Canadian shoppers trust a store that shows Canadian dollars, not US prices with a surprise at checkout.</p>
            <div className="sp-ukb__vis sp-vat" aria-hidden="true"><span className="sp-vat__a">$48.00 <em className="mono">USD</em></span><span className="sp-vat__b">$65.00 <em className="mono">CAD</em></span></div>
          </article>
          <article className="sp-ukb__c sp-ukb__c--pay" data-reveal="" style={{ '--d': '.06s' }}>
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="maple" /></span><span className="mono">02</span></div>
            <b>Tax by province</b><p>GST, HST, PST or QST, calculated by Shopify from the shipping address.</p>
            <ul className="sp-ukb__vis sp-tax" aria-hidden="true">{TAXES.map(([p, r], i) => <li key={p} style={{ '--i': i }}><span>{p}</span><b className="mono">{r}</b></li>)}</ul>
          </article>
          <article className="sp-ukb__c sp-ukb__c--del" data-reveal="" style={{ '--d': '.12s' }}>
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="lang" /></span><span className="mono">03</span></div>
            <b>English and French</b><p>A real French store for Quebec, with its own URLs so French pages can rank.</p>
            <div className="sp-ukb__vis sp-bil" aria-hidden="true"><span className="sp-bil__en">Free shipping over $75</span><span className="sp-bil__fr" lang="fr">Livraison gratuite dès 75 $</span></div>
          </article>
          <article className="sp-ukb__c sp-ukb__c--ret" data-reveal="">
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="box" /></span><span className="mono">04</span></div>
            <b>Clear shipping + duties</b><p>Shipping times across a big country, and duties shown up front for cross-border orders.</p>
            <div className="sp-ukb__vis sp-ret" aria-hidden="true"><span className="sp-ret__n">0</span><span className="mono">surprise fees at delivery</span></div>
          </article>
          <article className="sp-ukb__c sp-ukb__c--en" data-reveal="" style={{ '--d': '.06s' }}>
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="split" /></span><span className="mono">05</span></div>
            <b>Familiar ways to pay</b><p>Cards, wallets and pay-later options Canadians know, where your provider supports them.</p>
            <div className="sp-ukb__vis sp-p3" aria-hidden="true">{['Card', 'Wallet', 'Pay later'].map((t, i) => <span key={t} style={{ '--i': i }}><i></i><em className="mono">{t}</em></span>)}</div>
          </article>
          <article className="sp-ukb__c sp-ukb__c--ck" data-reveal="" style={{ '--d': '.12s' }}>
            <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="shield" /></span><span className="mono">06</span></div>
            <b>CASL-ready email sign-up</b><p>Canada’s anti-spam law needs clear consent before marketing emails. Forms set up to ask properly.</p>
            <div className="sp-ukb__vis sp-ck" aria-hidden="true">{['Order updates', 'Newsletter', 'SMS offers'].map((t, i) => <span key={t} style={{ '--i': i }}><em>{t}</em><i className={i === 0 ? 'is-on' : ''}></i></span>)}</div>
          </article>
        </div>
        <p className="sp-vs__src mono">Tax rates shown are examples and can change. Shopify calculates the current rate; your accountant confirms registrations.</p>
      </section>

      {/* Local: cities and time zones. */}
      <section className="section wrap">
        <SpHead n="02" label="Across Canada" title={<>{'Shopify experts, '}<span className="it">coast to coast</span></>} lead="We work remotely with Canadian brands and book calls in your time zone, wherever you are in the country." />
        <ul className="sp-cacity">
          {CITIES.map(([c, tz, p], i) => (
            <li key={c} data-reveal="" style={{ '--d': `${i * 0.05}s` }}>
              <div className="sp-cacity__top"><b>{c}</b><span className="mono">{tz}</span></div>
              <p>{p}</p>
              <span className="sp-cacity__k mono">Calls in {tz} hours</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap">
        <SpHead n="03" label="Shopify services in Canada" title={<>{'Everything Shopify, '}<span className="it">one team</span></>} lead="Pick the job. Each page explains what we do, how long it takes and what you get." />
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

      <SpWork n="04" title={<>{'Shopify stores '}<span className="it">we’ve built</span></>} lead="Including a Canadian home-supplies brand. Every store here is real client work." ids={['p18', 'p02', 'p16', 'p15', 'n03', 'p05', 'p13', 'n04']} />

      <SpReceipts n="05" title={<>{'Results from '}<span className="it">real projects</span></>} pick={['speed', 'cart', 'stores']} />

      <SpCheckout
        n="06"
        title={<>{'How we work '}<span className="it">with Canadian teams</span></>}
        steps={[
          ['Brief', 'Day 1', 'Send the store. We reply within 2 working hours.'],
          ['Call', 'Your time zone', 'Goals, scope, languages and markets agreed.'],
          ['Quote', 'Days 2–4', 'Fixed scope preferred. Terms apply.'],
          ['Build', 'Weekly', 'Preview links and updates every week.'],
          ['Launch', 'Go live', 'Tested on CAD checkout, taxes and French.'],
        ]}
      />

      <SpFit
        n="07"
        yes={['You are a Canadian brand on Shopify or moving to it', 'You sell in Quebec or want English and French', 'You want to sell into the US from one store']}
        no={['You need someone in your office every day', 'You aren’t using or planning to use Shopify', 'You only want the cheapest quote']}
      />

      <SpFaq n="08" title={<>{'Canada Shopify '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="09" title={<>{'Get 3 free fixes '}<span className="it">for your Canadian store</span></>} lead="Send your store URL. A Shopify developer replies within 2 working hours." goals={['New store', 'Redesign', 'Shopify Plus', 'English + French', 'SEO + CRO']} />

      <SpRelated current={SLUG} n="10" pick={['shopify-plus', 'b2b', 'seo', 'international-markets']} />

      <SpClose title={<>{'Your Canadian Shopify team, '}<span className="it">ready.</span></>} line="Send the store. We’ll reply in your time zone." />
      <SpSticky />
    </SvcPage>
  );
}

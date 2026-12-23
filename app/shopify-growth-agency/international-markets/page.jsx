import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpCart, SpWork,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'international-markets';
const NAME = 'Shopify international expansion & Shopify Markets';
const DESC = 'Sell internationally on Shopify: Markets setup, local currencies, translated and Arabic RTL stores, local payments and hreflang SEO.';

export const metadata = {
  title: 'Shopify Markets & International Store Setup | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify International Expansion | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['What is Shopify Markets?', 'Shopify Markets is Shopify’s built-in tool for selling to more than one country from one store. Each market can have its own currency, prices, language, domain or subfolder, and shipping and payment settings.'],
  ['One store or several stores for different countries?', 'Most brands do best with one store and several markets, because products, orders and apps stay in one place. Separate stores make sense when the catalog, team or legal entity is very different per country.'],
  ['Can you build an Arabic Shopify store?', 'Yes. We set up Arabic translations and right-to-left layouts, so text, menus and icons mirror correctly, while keeping English as a second language for UAE and GCC shoppers.'],
  ['Which payment methods should I offer abroad?', 'It depends on the market. Buy now, pay later is common in the UK, Australia and the UAE, and local bank payments matter in Singapore, Malaysia and parts of Europe. We check what your payment provider supports in each country.'],
  ['How do you protect SEO across countries?', 'Each market gets its own URL path or domain with hreflang tags, translated metadata and a sitemap, so Google shows the right version in each country instead of treating them as duplicates.'],
  ['Do you handle duties and taxes?', 'We set up Shopify’s duty and tax settings and show prices the way each market expects, such as VAT-inclusive in the UK and EU and GST-inclusive in Australia. Your accountant still confirms your tax registrations.'],
];

/* Hero: one product card cycling through markets. Prices are an example product. */
const CYCLE = [
  ['US', 'English', '$48.00', 'Add to cart', false],
  ['UK', 'English', '£38.00', 'Add to basket', false],
  ['AU', 'English', 'A$74.00', 'Add to cart', false],
  ['UAE', 'العربية', '176 د.إ', 'أضف إلى السلة', true],
  ['SG', 'English', 'S$62.00', 'Add to cart', false],
  ['MY', 'Bahasa Melayu', 'RM 214', 'Tambah ke troli', false],
];

function Stage() {
  return (
    <div className="sp-im">
      <div className="sp-im__globe" aria-hidden="true"><i></i><i></i><i></i></div>
      <div className="sp-im__card">
        <div className="sp-im__img"><img src="/assets/img/shopify/p02-desktop.jpg" alt="" width="1440" height="900" /></div>
        <div className="sp-im__faces">
          {CYCLE.map(([m, l, p, b, rtl], i) => (
            <div key={m} className="sp-im__face" dir={rtl ? 'rtl' : 'ltr'} style={{ '--i': i }}>
              <span className="sp-im__mk mono">{m} · {l}</span>
              <b className="sp-im__p">{p}</b>
              <span className="sp-im__btn">{b}</span>
            </div>
          ))}
        </div>
      </div>
      <ul className="sp-im__flags mono">
        {CYCLE.map(([m], i) => <li key={m} style={{ '--i': i }}>{m}</li>)}
      </ul>
      <div className="sp-float sp-float--lime sp-float--a"><span className="mono">Example</span>One store, 6 markets</div>
    </div>
  );
}

/* Signature: market passport cards. Payment names are common local options; availability depends on your provider. */
const MARKETS = [
  ['UK', 'United Kingdom', 'GBP £', 'English (UK)', 'Klarna, Clearpay, PayPal', 'Prices shown with VAT'],
  ['AU', 'Australia', 'AUD A$', 'English (AU)', 'Afterpay, Zip, PayPal', 'Prices shown with GST'],
  ['AE', 'UAE + GCC', 'AED', 'Arabic (RTL) + English', 'Tabby, Tamara, cash on delivery', 'VAT, Arabic layouts'],
  ['SG', 'Singapore', 'SGD S$', 'English', 'PayNow, Atome, cards', 'GST-inclusive pricing'],
  ['MY', 'Malaysia', 'MYR RM', 'English + Malay', 'FPX, Atome, GrabPay', 'Local bank transfer matters'],
  ['EU', 'Europe', 'EUR €', 'German, French, Dutch…', 'Klarna, iDEAL, Bancontact', 'VAT-inclusive, local languages'],
];

const LAYERS = [
  ['Shopify Markets setup', 'Markets, currencies, price rounding, domains or subfolders.'],
  ['Translation', 'Store, checkout, emails and metadata, reviewed by people.'],
  ['Arabic RTL', 'Mirrored layout, fonts and icons that read right to left.'],
  ['Local payments', 'The methods each market expects, where your provider supports them.'],
  ['Duties + taxes', 'Shopify tax and duty settings, prices shown the local way.'],
  ['International SEO', 'Hreflang, local metadata and sitemaps per market.'],
];

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero
        name="International markets"
        kicker="Shopify Markets + international"
        title={<>{'One store. '}<span className="it">Every market.</span></>}
        lead="Sell internationally on Shopify with local currencies, languages, payments and SEO. We set up Shopify Markets for the UK, Australia, the UAE, Singapore, Malaysia and Europe, including Arabic right-to-left stores."
        stage={<Stage />}
        chips={['Shopify Markets', 'Multi-currency', 'Arabic RTL', 'Hreflang SEO']}
        tone="orange"
      />

      <SpAnswer
        q="How do you sell internationally on Shopify?"
        a="Use Shopify Markets to give each country its own currency, prices, language, domain and payment options from one store. BUILDAZE sets up Markets, translations, Arabic right-to-left layouts, local payments and hreflang SEO, so each country sees a store that feels local."
        facts={[['1 store', 'Many markets'], ['RTL', 'Arabic stores built properly'], ['Hreflang', 'Right version in each Google']]}
      />

      <section className="section wrap">
        <SpHead n="01" label="Market passports" title={<>{'What each market '}<span className="it">expects</span></>} lead="Shoppers buy when the store looks local: their currency, their language, the way they like to pay. These are the starting points we plan with." />
        <div className="sp-pass">
          {MARKETS.map(([c, n, cur, lang, pay, tax], i) => (
            <article key={c} className="sp-pass__c" data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <div className="sp-pass__top"><span className="sp-pass__code">{c}</span><b>{n}</b></div>
              <dl>
                <div><dt className="mono">Currency</dt><dd>{cur}</dd></div>
                <div><dt className="mono">Language</dt><dd>{lang}</dd></div>
                <div><dt className="mono">Payments</dt><dd>{pay}</dd></div>
                <div><dt className="mono">Pricing</dt><dd>{tax}</dd></div>
              </dl>
              <span className="sp-pass__stamp mono" aria-hidden="true">Ready</span>
            </article>
          ))}
        </div>
        <p className="sp-vs__src mono">Payment options are common local methods. Availability depends on your payment provider and plan. Selling in the US, UK, Canada, Australia or Europe? See <a href={spHref('us/new-york')}>Shopify agency New York</a>, <a href={spHref('us/los-angeles')}>Los Angeles</a>, <a href={spHref('us/miami')}>Miami</a>, <a href={spHref('uk')}>Shopify agency UK</a>, <a href={spHref('canada')}>Shopify agency Canada</a>, <a href={spHref('australia')}>Shopify agency Australia</a>, <a href="/fr/agence-shopify" hrefLang="fr">Agence Shopify France</a>, <a href="/de/shopify-agentur" hrefLang="de">Shopify Agentur Deutschland</a>, <a href="/es/agencia-shopify" hrefLang="es">Agencia Shopify España</a>, <a href="/nl/shopify-bureau" hrefLang="nl">Shopify bureau Nederland</a>, <a href="/it/agenzia-shopify" hrefLang="it">Agenzia Shopify Italia</a>, <a href="/sv/shopify-byra" hrefLang="sv">Shopify byrå Sverige</a> and <a href="/da/shopify-bureau" hrefLang="da">Shopify bureau Danmark</a>.</p>
      </section>

      {/* Signature: RTL mirror. */}
      <section className="section wrap">
        <div className="sp-rtl">
          <div className="sp-rtl__copy">
            <SpHead n="02" label="Arabic right-to-left" title={<>{'Mirrored, '}<span className="it">not just translated</span></>} lead="An Arabic store needs more than translated text. Menus, galleries, arrows and forms flip to read right to left, with Arabic fonts that stay sharp. Shoppers in the UAE and GCC can switch between Arabic and English." />
          </div>
          <div className="sp-rtl__pair" aria-hidden="true">
            <div className="sp-rtl__m" dir="ltr">
              <span className="mono">EN</span>
              <div className="sp-rtl__nav"><i></i><i></i><i></i><em>☰</em></div>
              <div className="sp-rtl__hero"><b>New season</b><span>Shop now →</span></div>
              <div className="sp-rtl__row"><i></i><i></i><i></i></div>
            </div>
            <div className="sp-rtl__m sp-rtl__m--ar" dir="rtl">
              <span className="mono">AR</span>
              <div className="sp-rtl__nav"><i></i><i></i><i></i><em>☰</em></div>
              <div className="sp-rtl__hero"><b>موسم جديد</b><span>تسوق الآن ←</span></div>
              <div className="sp-rtl__row"><i></i><i></i><i></i></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <SpHead n="03" label="What we set up" title={<>{'Six layers of '}<span className="it">going global</span></>} />
        <div className="sp-kinds sp-kinds--3">
          {LAYERS.map(([t, p], i) => (
            <div key={t} className="sp-kinds__c" data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <SpWork n="04" title={<>{'Built for clients '}<span className="it">around the world</span></>} lead="Shopify stores we built for brands in Australia, the UAE, Canada and more." ids={['p02', 'p16', 'p15', 'p18', 'p20', 'n03', 'p08', 'n02']} />

      <SpCheckout
        n="05"
        title={<>{'Launching a '}<span className="it">new market</span></>}
        steps={[
          ['Pick', 'Week 1', 'Which markets first, based on your data.'],
          ['Set up', 'Weeks 1–2', 'Markets, currencies, prices and domains.'],
          ['Localise', 'Weeks 2–4', 'Translation, RTL, payments and shipping.'],
          ['SEO', 'Week 4', 'Hreflang, metadata and sitemaps.'],
          ['Launch', 'Week 5', 'Test orders in each market, then live.'],
        ]}
      />

      <SpCart
        n="06"
        title={<>{'Your expansion, '}<span className="it">itemised</span></>}
        name="New markets"
        items={[
          ['Market plan', 'Which countries first, and why.'],
          ['Shopify Markets setup', 'Currencies, prices, domains or subfolders.'],
          ['Translation + RTL', 'Including checkout and emails.'],
          ['Local payments + shipping', 'What each market expects.'],
          ['International SEO', 'Hreflang and local metadata.'],
          ['Test orders', 'One real test order per market.'],
        ]}
      />

      <SpFaq n="07" title={<>{'International '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="08" title={<>{'Plan your '}<span className="it">next market</span></>} lead="Tell us where you want to sell. We reply within 2 working hours with the first steps." goals={['UK', 'Australia', 'UAE / GCC', 'Singapore / Malaysia', 'Europe']} />

      <SpRelated current={SLUG} n="09" pick={['seo', 'b2b', 'migrations', 'store-setup']} />

      <SpClose title={<>{'Your next customer is '}<span className="it">abroad.</span></>} line="Tell us the market. We’ll make the store feel local." />
      <SpSticky />
    </SvcPage>
  );
}

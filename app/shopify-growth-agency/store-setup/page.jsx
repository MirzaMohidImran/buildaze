import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpCart, SpWork, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'store-setup';
const NAME = 'Shopify store setup service';
const DESC = 'Done-for-you Shopify store setup by BUILDAZE: theme, products, payments, shipping, taxes, apps and analytics configured, tested and ready to take orders.';

export const metadata = {
  title: 'Shopify Store Setup Service | Done-for-You Store | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify Store Setup Service | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['What does a Shopify store setup include?', 'Theme setup and branding, product and collection upload, payments, shipping rates, taxes, domain, legal pages, essential apps, email notifications and analytics, then a full test order before launch.'],
  ['How long does a Shopify store setup take?', 'A standard setup usually takes one to three weeks, depending on how many products you have and how ready your content is.'],
  ['Can I set up Shopify myself?', 'Yes, many people do. A done-for-you setup saves time and avoids common mistakes in shipping, taxes, tracking and checkout that cost sales later.'],
  ['Do you upload my products?', 'Yes. We import products from a spreadsheet, supplier or old platform, with variants, images, prices and SEO titles.'],
  ['What happens after launch?', 'You get a walkthrough of your admin and 30 days of support. If you want ongoing help, see our maintenance and support plans.'],
];

const TASKS = ['Domain connected', 'Theme branded', 'Products uploaded', 'Payments on', 'Shipping rates', 'Taxes set', 'Legal pages', 'Analytics live', 'Test order passed'];

function Stage() {
  return (
    <div className="sp-ss">
      <div className="sp-ss__ring" aria-hidden="true">
        <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" className="sp-ss__trk" /><circle cx="60" cy="60" r="52" className="sp-ss__arc" /></svg>
        <div className="sp-ss__mid"><b className="sp-ss__num"><span>{TASKS.length}</span>/{TASKS.length}</b><span className="mono">Setup tasks</span></div>
      </div>
      <ul className="sp-ss__list">
        {TASKS.map((t, i) => <li key={t} style={{ '--i': i }}><i aria-hidden="true"></i>{t}</li>)}
      </ul>
      <div className="sp-ss__stamp mono">Store live</div>
    </div>
  );
}

const RUNWAY = [
  ['Foundations', ['Domain + email', 'Store settings + currency', 'Staff accounts']],
  ['Catalogue', ['Products + variants', 'Collections + filters', 'Images + SEO titles']],
  ['Selling', ['Payments + wallets', 'Shipping zones + rates', 'Taxes + duties']],
  ['Trust', ['Policies + legal pages', 'Reviews + contact', 'Order emails branded']],
  ['Growth', ['GA4 + pixels', 'Email capture', 'Search Console + sitemap']],
];

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero
        name="Store setup"
        kicker="Done-for-you Shopify setup"
        title={<>{'Ready to sell, '}<span className="it">not just live.</span></>}
        lead="Shopify store setup service for new brands. We configure your theme, products, payments, shipping, taxes and tracking, run a real test order, and hand you a store that is ready to take orders."
        stage={<Stage />}
        chips={['Theme setup', 'Product upload', 'Payments + shipping', 'Analytics']}
      />

      <SpAnswer
        q="What is a Shopify store setup service?"
        a="A Shopify store setup service configures a new store end to end: theme and branding, products, payments, shipping, taxes, legal pages, apps and analytics. BUILDAZE finishes with a real test order, so the store is ready to sell on day one."
        facts={[['15', 'Setup areas checked'], ['1–3 wks', 'Typical setup'], ['Test order', 'Before every launch']]}
      />

      {/* Signature: launch runway. */}
      <section className="section wrap">
        <SpHead n="01" label="Launch runway" title={<>{'Fifteen things, '}<span className="it">in order</span></>} lead="Most new stores miss two or three of these and lose sales quietly. We work through all of them before your launch." />
        <div className="sp-run">
          {RUNWAY.map(([t, list], i) => (
            <div key={t} className="sp-run__c" data-reveal="" style={{ '--d': `${i * 0.07}s` }}>
              <span className="sp-run__n mono">Stage {i + 1}</span>
              <b>{t}</b>
              <ul>{list.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          ))}
          <div className="sp-run__end" aria-hidden="true"><span className="mono">Launch</span></div>
        </div>
      </section>

      <section className="section wrap">
        <SpHead n="02" label="Honest comparison" title={<>{'DIY or '}<span className="it">done for you?</span></>} center />
        <div className="sp-vs" data-reveal="">
          <div className="sp-vs__row sp-vs__row--hd mono"><span></span><span>Set it up yourself</span><span>BUILDAZE setup</span></div>
          {[
            ['Cost', 'Your time', 'Quoted to scope'],
            ['Time to launch', 'Weeks of evenings', '1–3 weeks'],
            ['Shipping + taxes', 'Easy to get wrong', 'Checked per market'],
            ['Tracking', 'Often missing', 'GA4 and pixels tested'],
            ['Test order', 'Often skipped', 'Always done'],
            ['Best for', 'Small catalogues, tight budgets', 'Brands that want to sell from day one'],
          ].map(([k, a, b]) => <div key={k} className="sp-vs__row"><b>{k}</b><span>{a}</span><span>{b}</span></div>)}
        </div>
      </section>

      <SpCheckout
        n="03"
        title={<>{'From empty store '}<span className="it">to first order</span></>}
        steps={[
          ['Brief', 'Day 1', 'Brand, products, markets and payments agreed.'],
          ['Build', 'Week 1', 'Theme, settings and products set up.'],
          ['Connect', 'Week 2', 'Payments, shipping, apps and tracking.'],
          ['Test', 'Week 2–3', 'Real test order, devices and emails checked.'],
          ['Launch', 'Week 3', 'Store opened, walkthrough recorded.'],
        ]}
      />

      <SpWork n="04" title={<>{'Stores we’ve '}<span className="it">launched</span></>} ids={['n01', 'p03', 'n04', 'p10', 'p17', 'n06', 'p06', 'p20']} />

      <SpCart
        n="05"
        title={<>{'Your setup, '}<span className="it">itemised</span></>}
        name="Store setup"
        items={[
          ['Theme setup + branding', 'Your logo, colours, fonts and homepage.'],
          ['Product upload', 'Variants, images, prices and SEO titles.'],
          ['Payments, shipping, taxes', 'Set for every market you sell to.'],
          ['Essential apps', 'Only the ones you need.'],
          ['Analytics + SEO basics', 'GA4, pixels, Search Console, sitemap.'],
          ['Test order + walkthrough', 'Plus 30 days of support.'],
        ]}
      />

      <SpFit
        n="06"
        yes={['You are launching a new Shopify store', 'You have products and branding ready', 'You want to sell from day one']}
        no={['You need a fully custom design (see Store design)', 'You are moving from another platform (see Migrations)', 'You only need one setting fixed']}
      />

      <SpFaq n="07" title={<>{'Setup '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="08" title={<>{'Plan your '}<span className="it">launch</span></>} lead="Tell us what you sell and where. We reply within 2 working hours." goals={['New store', 'Half set up', 'Product upload only', 'Not sure']} />

      <SpRelated current={SLUG} n="09" pick={['store-design-development', 'dropshipping-store', 'international-markets', 'maintenance-support']} />

      <SpClose title={<>{'Launch ready '}<span className="it">to sell.</span></>} line="Tell us about your products. We’ll plan the setup." />
      <SpSticky />
    </SvcPage>
  );
}

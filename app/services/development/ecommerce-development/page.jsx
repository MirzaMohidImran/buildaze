import BtnIcon from '@/components/BtnIcon';
import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvCrumb, DvTrust, DvNav, DvProof, DvBrief, DvSiblings, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DEV_SEO } from '@/components/svc/dev/devSeo';

const SEO = DEV_SEO['ecommerce-development'];
export const metadata = seoMeta(SEO);

const T = '07';

const CUSTOM_WHEN = ['Each B2B customer has its own prices or approval rules', 'Products are configured, measured or built to order', 'Several sellers, warehouses or regions in one store', 'Stock, orders and invoices must sync with an ERP', 'You’ve outgrown what apps and themes can do'];
const SHOPIFY_WHEN = ['A standard catalogue and checkout fit your business', 'You want to launch fast and manage everything yourself', 'You need theme work, apps, CRO or speed fixes'];

const CAPS = [
  ['B2B price lists & quotes', 'Customer-specific pricing, quote requests, credit terms and order approvals.', 'b2b'],
  ['Subscriptions', 'Subscribe-and-save, boxes and memberships with skip, swap and pause.', 'recurring'],
  ['Product configurators', 'Options, sizes and live previews with prices that update as you choose.', 'configure'],
  ['Marketplaces', 'Multi-vendor catalogues with seller dashboards, commissions and payouts.', 'multi-vendor'],
  ['Multi-region selling', 'Currencies, languages, taxes and shipping rules per market.', 'i18n'],
  ['ERP & inventory sync', 'Stock, orders and invoices kept in step with your back office.', 'sync'],
];

const FUNNEL = [
  ['Product page', 'Fast images, clear options, reviews and delivery dates near the button.', 100],
  ['Cart', 'Edit without leaving, shipping cost shown early, smart upsells.', 78],
  ['Checkout', 'Guest checkout, address lookup, Apple Pay, Google Pay and PayPal.', 56],
  ['Paid', 'Confirmation, tracking emails and a reason to come back.', 38],
];

const STACK = [
  ['Storefront', ['Next.js', 'Shopify Hydrogen', 'WooCommerce', 'Medusa']],
  ['Payments', ['Stripe', 'PayPal', 'Klarna', 'Apple Pay', 'Google Pay']],
  ['Operations', ['ERP & accounting', 'Inventory', 'Shipping & labels', 'Search', 'Reviews']],
];

const FAQ = [
  ['Do you build on Shopify?', 'Yes — our Shopify team handles stores, themes, apps and CRO on the Shopify growth page. This page is for headless and custom builds, including headless Shopify.'],
  ['How much does a custom store cost?', 'It depends on catalogue size, integrations and custom features like B2B pricing or configurators. After a free call and a short discovery phase you get a fixed quote and milestones.'],
  ['How long does it take?', 'Most custom stores take 6–14 weeks. Large catalogues, ERP integrations and marketplaces take longer; the written plan shows the dates.'],
  ['Can you migrate our products, customers and orders?', 'Yes. We migrate data, keep URLs and SEO through redirects, and test orders end to end before switching over.'],
  ['Will it be fast?', 'Speed is part of the spec. On one recent Shopify rebuild, the mobile Lighthouse performance score went from 28 to 91.'],
  ['Who looks after it after launch?', 'Your team runs the store day to day. We offer ongoing support for updates, new features and testing if you want it.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function EcommerceDevelopmentPage() {
  return (
    <SvcPage body="page-dv page-ec">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Development', '/services/development'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — product card + receipt. */}
      <section className="dv-hero ec-hero">
        <DvCrumb current="Ecommerce development" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'Ecommerce development built for'}<br /><span className="it">how you sell.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Custom and headless ecommerce for when a standard theme isn’t enough — B2B pricing, subscriptions, configurators and marketplaces, with a checkout that’s fast on every phone.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a fixed quote</DvBtn>
              <DvBtn href="#fit" ghost>Shopify or custom? ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Lighthouse 28 → 91 on a rebuild', 'Fixed quote after a free call', 'You own the store']} />
          </div>
          <div className="ec-stage" aria-label="Illustration of a product and a paid order">
            <div className="ec-prod" data-reveal="scale" aria-hidden="true">
              <div className="ec-prod__img"><span></span></div>
              <div className="ec-prod__b">
                <span className="mono">Configure</span>
                <b>Desk, oak</b>
                <div className="ec-prod__opt"><i>140 cm</i><i className="is-on">160 cm</i><i>180 cm</i></div>
                <div className="ec-prod__sw"><i></i><i></i><i></i></div>
                <span className="ec-prod__btn">Add to cart</span>
              </div>
            </div>
            <div className="ec-rcpt" data-reveal="" style={{ '--d': '.2s' }} aria-hidden="true">
              <span className="ec-rcpt__h mono">Order #10482</span>
              <div className="ec-rcpt__l"><span>Desk, oak · 160 cm</span><span>1</span></div>
              <div className="ec-rcpt__l"><span>Cable tray</span><span>1</span></div>
              <div className="ec-rcpt__l"><span>Trade price applied</span><span>✓</span></div>
              <div className="ec-rcpt__l"><span>Delivery · Thu</span><span>✓</span></div>
              <div className="ec-rcpt__paid mono"><b>Paid</b><span>Apple Pay · 1 tap</span></div>
              <span className="ec-rcpt__note mono">Sample order</span>
            </div>
          </div>
        </div>
      </section>

      <DvNav current="ecommerce-development" />


      <SeoAnswer s={SEO} />

      {/* 01 — Shopify or custom router. */}
      <section className="section wrap" id="fit">
        <DvHead n="01" total={T} label="Start in the right place" title={<>{'Shopify, '}<span className="it">or custom?</span></>} lead="Most stores should start on Shopify. Go custom when the way you sell doesn’t fit a theme." />
        <div className="ec-fit">
          <div className="ec-fit__c ec-fit__c--on" data-reveal="">
            <span className="mono">You’re in the right place if</span>
            <h3>Custom ecommerce</h3>
            <ul>{CUSTOM_WHEN.map((t) => <li key={t}>{t}</li>)}</ul>
            <a className="btn btn--ink" href="#brief">Get a fixed quote <BtnIcon /></a>
          </div>
          <div className="ec-fit__c dv-card" data-reveal="" style={{ '--d': '.08s' }}>
            <span className="mono">Choose Shopify if</span>
            <h3>Shopify growth</h3>
            <ul>{SHOPIFY_WHEN.map((t) => <li key={t}>{t}</li>)}</ul>
            <a className="dv-ghost" href="/shopify-growth-agency">See Shopify services ↗</a>
          </div>
        </div>
      </section>

      {/* 02 — Capabilities. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="What a theme can’t do" title={<>{'Built for the '}<span className="it">tricky parts</span></>} lead="These are the features that push stores off standard themes. We’ve built each of them before." />
        <div className="ec-caps">
          {CAPS.map(([t, p, k], i) => (
            <div key={t} className="ec-cap" data-reveal="" style={{ '--d': `${(i % 2) * 0.06}s` }}>
              <span className="ec-cap__n">{String(i + 1).padStart(2, '0')}</span>
              <div><b>{t}</b><p>{p}</p></div>
              <code className="mono">{k}</code>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Funnel. */}
      <section className="section wrap">
        <div className="ec-fun">
          <div className="ec-fun__l">
            <DvHead n="03" total={T} label="Conversion" title={<>{'Every step to '}<span className="it">“Paid”</span></>} />
            <p className="dv-lead">Shoppers drop off at every step. We design each one to keep them moving — then measure it, so changes are based on data.</p>
          </div>
          <ol className="ec-fun__list">
            {FUNNEL.map(([t, p, w], i) => (
              <li key={t} data-reveal="" style={{ '--d': `${i * 0.08}s`, '--w': `${w}%` }}>
                <span className="ec-fun__bar"><b>{t}</b></span>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="ec-fun__note mono">Bar widths are illustrative, not client data.</p>
      </section>

      <DvProof n="04" total={T} title={<>{'Faster stores, '}<span className="it">more sales</span></>} lead="Results from Buildaze ecommerce builds, each measured against a stated baseline."
        items={[
          { v: '+12%', label: 'Add-to-cart rate', where: 'Catalogue intelligence · product discovery' },
          { v: '28→91', label: 'Lighthouse performance score', where: 'Shopify store rebuild · mobile' },
          { v: '−38%', label: 'First-response time', where: 'Support copilot · SaaS support product' },
        ]} />

      {/* 05 — Stack. */}
      <section className="section wrap">
        <DvHead n="05" total={T} label="Platforms & integrations" title={<>{'Your stack, '}<span className="it">connected</span></>} lead="We pick the platform after discovery, then connect payments and operations so orders flow without manual work." />
        <div className="ec-stack dv-card">
          {STACK.map(([t, items], i) => (
            <div key={t} className="ec-stack__r" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
              <span className="ec-stack__t mono">{t}</span>
              <div className="chips mono">{items.map((x) => <span key={x} className="chip">{x}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <SeoGuide s={SEO} />

      <DvFaq n="06" total={T} title={<>{'Ecommerce '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="07" total={T} service="Ecommerce development" title={<>{'Tell us about '}<span className="it">your store</span></>} lead="What do you sell, and what doesn’t your current setup do? We’ll reply with questions and a time for your free call."
        extra={['store', 'Current store URL (if any)']}
        groups={[
          ['You sell', 'model', 'radio', [['b2c', 'To consumers', true], ['b2b', 'To businesses'], ['both', 'Both'], ['marketplace', 'Marketplace']]],
          ['Must-haves', 'needs', 'checkbox', [['subs', 'Subscriptions'], ['config', 'Configurator'], ['erp', 'ERP sync'], ['multi', 'Multi-region']]],
        ]} />

      <DvSiblings current="ecommerce-development" />

      <CtaBand title={<>{'Sell the way '}<span className="it">you sell.</span></>} text="Book a free 30-minute call. We’ll tell you honestly whether Shopify or a custom build fits, and send a fixed quote." cta="Get a fixed quote" />
      <DvSticky />
    </SvcPage>
  );
}

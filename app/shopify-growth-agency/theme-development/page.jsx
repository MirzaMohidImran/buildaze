import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpCart, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'theme-development';
const NAME = 'Shopify theme development';
const DESC = 'Custom Shopify theme development by BUILDAZE. Online Store 2.0 themes, custom sections and theme customization in Liquid, fast and easy for your team to edit.';

export const metadata = {
  title: 'Shopify Theme Development & Customization | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Custom Shopify Theme Development | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['What is custom Shopify theme development?', 'It is building a Shopify theme, or parts of one, in Liquid, HTML, CSS and JavaScript to match your design and features exactly. With Online Store 2.0, every part is a section your team can add, move and edit in the theme editor.'],
  ['Custom theme or premium theme?', 'A premium theme is quicker and cheaper and fits many stores. A custom theme makes sense when you need a distinct brand, special features, or better speed than a feature-heavy theme gives. We often start from a clean base and add custom sections.'],
  ['Can you customize my existing theme?', 'Yes. We add custom sections, fix layouts, improve speed and update older themes to Online Store 2.0 without a full rebuild.'],
  ['Will my team be able to edit the theme?', 'Yes. Sections and blocks have clear settings in the theme editor, and we hand over a short guide and a recorded walkthrough.'],
  ['Will theme updates break the customization?', 'Custom themes are yours, so updates are under your control. On premium themes, we keep changes in separate files where possible so updates are easier.'],
];

const SECTIONS = [
  ['Hero with video', 'Autoplay-safe video, text and two buttons.'],
  ['Bundle builder', 'Pick 3, save more, with live price.'],
  ['Shop the look', 'Hotspots on a photo that add to cart.'],
  ['Comparison table', 'Your product vs the usual option.'],
  ['Ingredient explorer', 'Tap an ingredient, see what it does.'],
  ['Size finder', 'Three questions to the right size.'],
  ['Before / after slider', 'Drag to compare results.'],
  ['Sticky add-to-cart', 'Follows the shopper on mobile.'],
];

const CODE = [
  ['c', "{% comment %} sections/bundle-builder.liquid {% endcomment %}"],
  ['k', '<section class="bundle">'],
  ['v', "  <h2>{{ section.settings.heading }}</h2>"],
  ['k', '  {% for block in section.blocks %}'],
  ['v', "    {% render 'bundle-card', product: block.settings.product %}"],
  ['k', '  {% endfor %}'],
  ['k', '</section>'],
  ['c', '{% schema %} { "name": "Bundle builder" } {% endschema %}'],
];

function Stage() {
  return (
    <div className="sp-th">
      <div className="sp-th__code">
        <div className="sp-th__tabs mono"><span className="is-on">bundle-builder.liquid</span><span>theme.css</span></div>
        <pre className="sp-th__pre">
          {CODE.map(([t, l], i) => <code key={i} className={`sp-th__ln sp-th__ln--${t}`} style={{ '--i': i }}><i>{i + 1}</i>{l}</code>)}
        </pre>
      </div>
      <div className="sp-th__prev">
        <span className="sp-th__lab mono">Preview</span>
        <b className="sp-th__h">Build your bundle</b>
        <div className="sp-th__cards">
          {['n06', 'n02', 'p06'].map((id, i) => (
            <div key={id} className="sp-th__card" style={{ '--i': i }}><img src={`/assets/img/shopify/${id}-desktop.jpg`} alt="" width="1440" height="900" /><span></span></div>
          ))}
        </div>
        <span className="sp-th__btn">Add bundle · Save 15%</span>
      </div>
      <div className="sp-float sp-float--lime sp-float--a"><span className="mono">Theme editor</span>Drag-and-drop</div>
      <div className="sp-float sp-float--b"><span className="mono">Built in</span>Liquid + OS 2.0</div>
    </div>
  );
}

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero secondaryHref="/work#shopify"
        name="Theme development"
        kicker="Custom Shopify themes + sections"
        title={<>{'Shopify themes, '}<span className="it">custom-built.</span></>}
        lead="Shopify theme development and customization in Liquid. Custom Online Store 2.0 themes and sections that look like your brand, load fast and stay easy for your team to edit."
        stage={<Stage />}
        chips={['Liquid', 'Online Store 2.0', 'Custom sections', 'Theme customization']}
      />

      <SpAnswer
        q="What does a Shopify theme developer do?"
        a="A Shopify theme developer builds and customizes the theme that controls how a store looks and works. BUILDAZE writes custom Online Store 2.0 themes and sections in Liquid, upgrades older themes, and keeps code lean so pages load fast and your team can edit everything in the theme editor."
        facts={[['OS 2.0', 'Sections on every page'], ['Liquid', 'Clean, documented code'], ['28→91', 'Mobile Lighthouse, one rebuild']]}
      />

      {/* Signature: custom section library. */}
      <section className="section wrap">
        <SpHead n="01" label="Section library" title={<>{'Sections we '}<span className="it">build often</span></>} lead="Each one is a reusable section with its own settings. Your team drops them onto any page in the theme editor." />
        <div className="sp-lib">
          {SECTIONS.map(([t, p], i) => (
            <div key={t} className="sp-lib__c" data-reveal="" style={{ '--d': `${(i % 4) * 0.06}s` }}>
              <span className={`sp-lib__sk sp-lib__sk--${i % 4}`} aria-hidden="true"><i></i><i></i><i></i></span>
              <b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Premium vs custom. */}
      <section className="section wrap">
        <SpHead n="02" label="Honest comparison" title={<>{'Premium or '}<span className="it">custom theme?</span></>} center />
        <div className="sp-vs" data-reveal="">
          <div className="sp-vs__row sp-vs__row--hd mono"><span></span><span>Premium theme + tweaks</span><span>Custom theme</span></div>
          {[
            ['Time to launch', 'Faster', 'Slower'],
            ['Upfront cost', 'Lower', 'Higher'],
            ['Brand distinctness', 'Limited', 'Full'],
            ['Speed', 'Good to mixed', 'Built lean'],
            ['Special features', 'Via apps', 'Built in'],
            ['Best for', 'Newer or smaller stores', 'Growing brands with clear needs'],
          ].map(([k, a, b]) => (
            <div key={k} className="sp-vs__row"><b>{k}</b><span>{a}</span><span>{b}</span></div>
          ))}
        </div>
      </section>

      <SpCheckout
        n="03"
        title={<>{'From design to '}<span className="it">clean code</span></>}
        steps={[
          ['Spec', 'Week 1', 'Sections, settings and features listed and agreed.'],
          ['Build', 'Week 1–5', 'Liquid sections, styles and scripts on a dev theme.'],
          ['Review', 'Weekly', 'Preview links so you see progress every week.'],
          ['QA', 'Final week', 'Devices, browsers, speed and accessibility checks.'],
          ['Handover', 'Launch', 'Guide, walkthrough video and 30 days support.'],
        ]}
      />

      <SpReceipts n="04" title={<>{'Code that '}<span className="it">performs</span></>} pick={['speed', 'stores', 'cart']} />

      <SpCart
        n="05"
        name="Theme build"
        title={<>{'What a theme project '}<span className="it">includes</span></>}
        items={[
          ['Section and settings spec', 'What your team can change, and where.'],
          ['Custom Liquid sections', 'Built to your design, reusable on any page.'],
          ['Templates', 'Home, collection, product, cart, blog and content pages.'],
          ['Performance budget', 'Lean CSS and JS, lazy-loaded media.'],
          ['Accessibility basics', 'Keyboard use, contrast and alt text.'],
          ['Theme editor guide', 'Written guide and recorded walkthrough.'],
        ]}
      />

      <SpFit
        n="06"
        yes={['You have a design and need it built properly', 'Your current theme is slow or hard to edit', 'You need sections no app does well']}
        no={['A premium theme already fits you well', 'You need copy and brand strategy first (see Store design)', 'You want to edit code yourself without docs']}
      />

      <SpFaq n="07" title={<>{'Theme development '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="08" title={<>{'Brief your '}<span className="it">theme</span></>} lead="Tell us what you need built. We reply within 2 working hours." goals={['Custom theme', 'Custom sections', 'Theme fixes', 'Upgrade to OS 2.0']} />

      <SpRelated current={SLUG} n="09" pick={['store-design-development', 'performance', 'redesign', 'apps-integrations']} />

      <SpClose title={<>{'Let’s build '}<span className="it">your sections.</span></>} line="Send the design or the idea. We’ll tell you how we’d build it." />
      <SpSticky />
    </SvcPage>
  );
}

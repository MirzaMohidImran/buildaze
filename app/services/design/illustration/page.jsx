import SvcPage from '@/components/svc/SvcPage';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DESIGN_SEO } from '@/components/svc/design/designSeo';
import { SvcHero, Faq, CtaBand, MidCta } from '@/components/svc/Blocks';
import { DesignSwitch, CollabNote, QuickBrief, DesignSiblings } from '@/components/svc/design/DesignKit';

const SEO = DESIGN_SEO['illustration'];
export const metadata = seoMeta(SEO);

const STYLES = [
  ['Halftone', 'dither', 'Tech, data and bold editorial'],
  ['Line & wireframe', 'planet', 'Explainers, SaaS and diagrams'],
  ['Flat geometric', 'grid', 'Patterns, packaging and social'],
  ['Atmospheric', 'dusk', 'Hero images and storytelling'],
  ['Graphic shapes', 'plant', 'Playful brands and products'],
  ['Op-art & rhythm', 'rings', 'Events, music and campaigns'],
];

const USES = [
  ['Website heroes', 'A first screen nobody else has — the fastest way to look distinct.'],
  ['Icon sets', 'One consistent family for features, navigation and product UI.'],
  ['Explainers', 'Complex products made simple in a single picture.'],
  ['Characters & mascots', 'A recurring face for your brand across channels.'],
  ['Editorial & blog', 'Article covers that make content worth clicking.'],
  ['Packaging & merch', 'Artwork that works on boxes, labels and t-shirts.'],
];

const FAQ = [
          ['Can you match our existing illustration style?', 'Yes. We study your current artwork and extend it, or refine it into a clearer system if it has become inconsistent.'],
          ['How many illustrations should we start with?', 'Often a small set — a website hero, a few spot illustrations and an icon family — is enough to set the style. More can follow in the same look.'],
          ['Who owns the illustrations?', 'Usage rights are agreed in writing before work starts and included in your quote. You receive the final files and editable source files.'],
          ['Do you create icon sets?', 'Yes. We design icon families on a shared grid and stroke, delivered as SVG and ready for your website, app or product.'],
          ['Can illustrations be animated?', 'Yes. We can prepare illustrations for simple web animation or Lottie, so your developers can bring them to life.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function IllustrationPage() {
  return (
    <SvcPage body="page-svc-design page-ds-illu">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Design', '/services/design'], ['Illustration', SEO.path]]} faq={FAQS} />
      <SvcHero
        crumb="Illustration"
        parent={['Design', '/services/design']}
        title={<>{'Custom illustration'}<br /><span className="it">no one else has.</span></>}
        kicker="(Illustration) — Brand · Web · Icons · Characters · Editorial"
        lead="Stock images make every brand look the same. We create original illustration in a style that’s yours — consistent across your website, product and marketing."
        primary="Commission illustration"
        primaryHref="#brief"
        secondary="Explore styles ↓"
        secondaryHref="#styles"
      />
      <DesignSwitch current="illustration" />

      <SeoAnswer s={SEO} />

      {/* Signature: style explorer. */}
      <section className="section wrap" id="styles">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(Style explorer) — A starting point, not a menu</span><h2 className="ds-h" data-split="">{'Find your '}<span className="it">visual voice</span></h2></div>
          <p className="lead" data-reveal="">We define a style that fits your brand, then use it everywhere. These are directions we often start from.</p>
        </div>
        <div className="ds-styles">
          {STYLES.map(([t, art, best], i) => (
            <figure key={t} className="ds-style" data-reveal="" style={{ '--d': `${(i % 3) * 0.08}s` }}>
              <div className="art"><svg data-art={art}></svg></div>
              <figcaption><span className="mono">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><span className="mono muted">Best for — {best}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Sketch → line → colour. */}
      <section className="section wrap">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(Process) — You approve each stage</span><h2 className="ds-h" data-split="">{'Sketch, line, '}<span className="it">colour</span></h2></div>
          <p className="lead" data-reveal="">No surprises at the end. You see and approve the idea as a rough sketch before any time goes into detail.</p>
        </div>
        <div className="ds-stages">
          {[['Sketch', 'Rough ideas to agree on concept and composition.', 'is-sketch'], ['Line', 'Clean shapes and details, still in black and white.', 'is-line'], ['Colour', 'Your palette, texture and final polish.', 'is-colour']].map(([t, p, c], i) => (
            <figure key={t} className={`ds-stage ${c}`} data-reveal="" style={{ '--d': `${i * 0.12}s` }}>
              <div className="art"><svg data-art="plant"></svg></div>
              <figcaption><span className="mono c-sun">{String(i + 1).padStart(2, '0')} — {t}</span><p>{p}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <MidCta text="Have a few references or a rough idea? Send them over — we’ll suggest a style and what a first set could include." cta="Share my idea" href="#brief" />

      {/* Where illustration earns its keep. */}
      <section className="section wrap split-2">
        <div>
          <h2 className="ds-h" data-split="">{'Where it '}<span className="it">earns its keep</span></h2>
          <p className="lead" data-reveal="" style={{ marginTop: '28px', maxWidth: '440px' }}>Illustration is most valuable where it’s seen most often. We help you decide where to invest first.</p>
        </div>
        <ul className="ds-uses">
          {USES.map(([t, p], i) => <li key={t} data-reveal="" style={{ '--d': `${i * 0.04}s` }}><b>{t}</b><p>{p}</p></li>)}
        </ul>
      </section>

      {/* Usage rights: answers the biggest worry upfront. */}
      <section className="section wrap">
        <div className="ds-rights" data-reveal="scale">
          <div>
            <span className="mono">(Usage rights) — Agreed in writing, upfront</span>
            <h2>{'Made for you, '}<span className="it">yours to use.</span></h2>
          </div>
          <ul>
            <li><b>Clear licence</b><span>Where and how you can use the artwork is written into your quote — web, print, ads, merch.</span></li>
            <li><b>Source files</b><span>Editable vector or layered files, so your team can reuse and resize.</span></li>
            <li><b>Original, not stock</b><span>Every piece is created for your brand, so you won’t see it on a competitor’s website.</span></li>
          </ul>
        </div>
      </section>

      <CollabNote />

      <SeoGuide s={SEO} />

      <Faq items={FAQS} />

      <QuickBrief
        service="Illustration"
        title={<>{'What should we '}<span className="it c-sun">draw for you?</span></>}
        lead="Tell us where the artwork will live and share any references you like. We’ll reply with a style suggestion and a time for a quick call."
        extra={['link', 'Link to references (optional)']}
        groups={[
          ['What do you need?', 'need', 'checkbox', [['web', 'Website art', true], ['icons', 'Icon set'], ['character', 'Characters'], ['editorial', 'Editorial'], ['packaging', 'Packaging']]],
        ]}
      />

      <DesignSiblings current="illustration" />

      <CtaBand
        title={<>{'Draw attention, '}<br /><span className="it">literally.</span></>}
        text="Tell us what you want people to feel. In a free 30-minute call we’ll suggest a style and send a fixed quote within 3 working days."
        cta="Commission illustration"
      />
    </SvcPage>
  );
}

import SvcPage from '@/components/svc/SvcPage';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DESIGN_SEO } from '@/components/svc/design/designSeo';
import { SvcHero, Faq, CtaBand, MidCta } from '@/components/svc/Blocks';
import { DesignSwitch, CollabNote, QuickBrief, DesignSiblings } from '@/components/svc/design/DesignKit';

const SEO = DESIGN_SEO['graphic-design'];
export const metadata = seoMeta(SEO);

// [name, size label, aspect ratio, style, art]
const ASSETS = [
  ['Instagram post', '1080 × 1350', '4 / 5', 'sun', 'Feed posts & carousels'],
  ['Story / Reel cover', '1080 × 1920', '9 / 16', 'ink', 'Stories, Reels & TikTok'],
  ['Display ad', '300 × 250', '6 / 5', 'paper', 'Google & programmatic'],
  ['Pitch deck', '16 : 9', '16 / 9', 'accent', 'Sales & investor decks'],
  ['LinkedIn banner', '1584 × 396', '4 / 1', 'ink', 'Profiles & company pages'],
  ['Brochure', 'A4', '210 / 297', 'paper', 'Print & PDF'],
  ['Email header', '600 px wide', '3 / 1', 'sun', 'Newsletters & campaigns'],
  ['Packaging', 'Dieline', '1 / 1', 'accent', 'Boxes, labels & sleeves'],
];

const COMPARE = [
  ['Best for', 'A launch, event or campaign with a clear asset list', 'Teams that need new graphics every week'],
  ['How it works', 'Fixed asset list, one quote, delivered together', 'A monthly scope; send requests as they come'],
  ['Turnaround', 'Agreed project timeline', 'Agreed per request size, priority queue'],
  ['Brand consistency', 'Templates included for future use', 'Same designers, every month'],
  ['Billing', 'Fixed project quote', 'Fixed monthly fee for an agreed scope'],
];

const FAQ = [
          ['Do you work with our existing brand guidelines?', 'Yes. We design within your current brand. If there are no guidelines yet, we set up a simple template kit first so everything stays consistent.'],
          ['Can we get editable templates for our team?', 'Yes. We can deliver Figma or Canva templates so your team can make quick changes without breaking the design.'],
          ['How fast can you deliver?', 'Turnaround depends on the size of the request. Project timelines and monthly turnaround times are agreed upfront in your quote.'],
          ['Do you write the copy too?', 'We polish headlines and short copy on graphics. For longer copy like brochures or decks, copywriting can be added to the scope.'],
          ['Do you handle printing?', 'We prepare print-ready files to your printer’s specification and can recommend print partners. Printing itself is billed by the printer.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function GraphicDesignPage() {
  return (
    <SvcPage body="page-svc-design page-ds-graphic">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Design', '/services/design'], ['Graphic design', SEO.path]]} faq={FAQS} />
      <SvcHero
        crumb="Graphic design"
        parent={['Design', '/services/design']}
        title={<>{'Graphic design,'}<br /><span className="it">every asset on brand.</span></>}
        kicker="(Graphic design) — Social · Ads · Decks · Print · Packaging"
        lead="From a single campaign to a steady weekly flow, we design the graphics your marketing runs on — sized for every channel and consistent with your brand."
        primary="Get a graphic design quote"
        primaryHref="#brief"
        secondary="Browse the asset menu ↓"
        secondaryHref="#assets"
      />
      <DesignSwitch current="graphic-design" />

      <SeoAnswer s={SEO} />

      {/* Signature: the asset menu, each card drawn at its real proportions. */}
      <section className="section wrap" id="assets">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(Asset menu) — Drawn at real proportions</span><h2 className="ds-h" data-split="">{'Pick what you '}<span className="it">need made</span></h2></div>
          <p className="lead" data-reveal="">We quote by asset list, so you always know what you’re getting. Every design is delivered in every size the channel needs.</p>
        </div>
        <div className="ds-assets">
          {ASSETS.map(([n, size, ratio, tone, use], i) => (
            <figure key={n} className={`ds-asset ds-asset--${tone}`} data-reveal="" style={{ '--d': `${(i % 4) * 0.06}s` }}>
              <div className="ds-asset__shape" style={{ aspectRatio: ratio }}>
                <span className="mono">{size}</span>
                <b>{n}</b>
              </div>
              <figcaption className="mono">{use}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div className="tapes ds-gtape">
        <div className="tape"><div className="marquee" data-marquee=""><div className="marquee__track">{Array.from({ length: 2 }).flatMap((_, k) => ['Social graphics', 'Ad creatives', 'Pitch decks', 'Brochures', 'Infographics', 'Packaging', 'Signage', 'Event graphics', 'Email design'].map((x) => <span key={`${k}-${x}`} className="tape__item">{x}{' ✺ '}</span>))}</div></div></div>
      </div>

      {/* Project or monthly. */}
      <section className="section wrap">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(Ways to buy) — Choose how you work with us</span><h2 className="ds-h" data-split="">{'Per project '}<span className="it">or monthly?</span></h2></div>
          <p className="lead" data-reveal="">Both come with a fixed price agreed upfront. Pick the one that matches how often you need new graphics.</p>
        </div>
        <div className="vcmp-wrap" data-reveal="">
          <table className="vcmp ds-plat">
            <thead><tr><th scope="col"></th><th scope="col">Per project</th><th scope="col" className="is-us">Monthly design support</th></tr></thead>
            <tbody>
              {COMPARE.map(([a, p, m]) => <tr key={a}><th scope="row">{a}</th><td>{p}</td><td className="is-us">{m}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <MidCta text="Have a launch coming up? Send us the date and what you need — we’ll come back with an asset list and a fixed quote." cta="Plan my campaign assets" href="#brief" />

      {/* How a request moves: four stations. */}
      <section className="section wrap">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(Workflow) — How every request moves</span><h2 className="ds-h" data-split="">{'Brief in, '}<span className="it">files out</span></h2></div>
          <p className="lead" data-reveal="">Simple enough for a busy marketing team, careful enough that nothing goes out off-brand.</p>
        </div>
        <ol className="ds-flow">
          {[['Brief', 'Tell us the goal, channel, copy and deadline — a short form or a quick call.'], ['First draft', 'Designed to your brand rules, with the main size first so you can react fast.'], ['Revise', 'Two rounds of changes included. Comments right on the design.'], ['Deliver', 'Every size and format, named and organised, ready to post or print.']].map(([t, p], i) => (
            <li key={t} data-reveal="" style={{ '--d': `${i * 0.08}s` }}><span className="ds-flow__n">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><p>{p}</p></li>
          ))}
        </ol>
      </section>

      <CollabNote />

      <SeoGuide s={SEO} />

      <Faq items={FAQS} />

      <QuickBrief
        service="Graphic design"
        title={<>{'What do you '}<span className="it c-sun">need designed?</span></>}
        lead="Tick what you need and tell us the deadline. We’ll reply with an asset list and a time for a quick call."
        groups={[
          ['Assets', 'assets', 'checkbox', [['social', 'Social', true], ['ads', 'Ads'], ['deck', 'Deck'], ['print', 'Print'], ['packaging', 'Packaging'], ['other', 'Other']]],
          ['How often?', 'freq', 'radio', [['once', 'One project', true], ['monthly', 'Every month']]],
        ]}
      />

      <DesignSiblings current="graphic-design" />

      <CtaBand
        title={<>{'Look the same '}<br /><span className="it">everywhere.</span></>}
        text="Tell us what’s coming up. In a free call we’ll scope the assets and send a fixed quote within 3 working days."
        cta="Get a graphic design quote"
      />
    </SvcPage>
  );
}

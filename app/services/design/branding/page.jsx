import SvcPage from '@/components/svc/SvcPage';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DESIGN_SEO } from '@/components/svc/design/designSeo';
import { SvcHero, Faq, CtaBand, MidCta } from '@/components/svc/Blocks';
import { DesignSwitch, CollabNote, QuickBrief, DesignSiblings } from '@/components/svc/design/DesignKit';

const SEO = DESIGN_SEO['branding'];
export const metadata = seoMeta(SEO);

const KINDS = [
  ['Refresh', 'Keep the recognition, lose the dated parts', 'Your brand is known but looks tired or inconsistent across channels.', ['Logo refinement', 'Updated colour & type', 'Templates for key channels'], 'Weeks, not months'],
  ['New identity', 'A complete brand for a new business or product', 'You’re launching, or you’ve never had a real brand system.', ['Positioning & naming input', 'Logo suite & visual identity', 'Voice, guidelines & templates'], 'Most chosen'],
  ['Rebrand', 'A new direction for a business that has changed', 'Your offer, audience or ambition has outgrown the brand.', ['Research & strategy', 'Full identity & rollout plan', 'Migration across site, product & print'], 'For bigger shifts'],
];

const OUTPUTS = ['Logo suite', 'Colour system', 'Typography', 'Icon & graphic style', 'Image direction', 'Tone of voice', 'Brand guidelines', 'Social templates', 'Stationery', 'Pitch deck template'];

const FAQ = [
          ['Do we need strategy, or just a logo?', 'If you already know exactly who you serve and why you’re different, a logo and identity may be enough. If not, a short strategy phase saves you from a redesign in a year.'],
          ['How many logo concepts will we see?', 'We present two to three focused directions based on the strategy, then refine the chosen one over two revision rounds. Quality over a wall of options.'],
          ['Will we own the logo and files?', 'Yes. You own the final brand assets and receive all editable source files. Licensed fonts stay under their own licences, and we flag costs before using them.'],
          ['Can you apply the brand to our website and app?', 'Yes. Our website, UI/UX and development teams apply the new brand directly, so it looks the same everywhere from day one.'],
          ['How long does a branding project take?', 'A refresh can take a few weeks; a new identity or rebrand usually takes longer. Your exact timeline is in the fixed quote.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function BrandingPage() {
  return (
    <SvcPage body="page-svc-design page-ds-brand">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Design', '/services/design'], ['Branding', SEO.path]]} faq={FAQS} />
      <SvcHero
        crumb="Branding"
        parent={['Design', '/services/design']}
        title={<>{'Branding & identity'}<br /><span className="it">that fits where you’re going.</span></>}
        kicker="(Branding) — Strategy · Logo · Identity · Voice · Guidelines"
        lead="We build brands from the inside out: first what you stand for and who you’re for, then the logo, colours, type and words that make it recognisable everywhere."
        primary="Start your brand project"
        primaryHref="#brief"
        secondary="See a brand system ↓"
        secondaryHref="#system"
      />
      <DesignSwitch current="branding" />

      <SeoAnswer s={SEO} />

      {/* Signature: brand system board. */}
      <section className="section wrap" id="system">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(Brand system) — More than a logo</span><h2 className="ds-h" data-split="">{'One idea, '}<span className="it">everywhere</span></h2></div>
          <p className="lead" data-reveal="">A brand is a system of parts that work together. Here’s what one looks like when it’s done properly.</p>
        </div>
        <div className="ds-board">
          <div className="ds-bd ds-bd--logo" data-reveal=""><span className="mono">01 — Logo suite</span><div className="ds-bd__mark"><i></i><b>yourbrand</b></div><div className="ds-bd__minis"><span><i></i></span><span className="inv"><i></i></span><span className="sun"><i></i></span></div></div>
          <div className="ds-bd ds-bd--colour" data-reveal="" style={{ '--d': '.05s' }}><span className="mono">02 — Colour</span><div className="ds-bd__sw"><i style={{ background: 'var(--primary)' }}><span>Primary</span></i><i className="dk" style={{ background: 'var(--ink)' }}><span>Ink</span></i><i style={{ background: 'var(--paper)' }}><span>Paper</span></i><i style={{ background: 'var(--accent)' }}><span>Accent</span></i></div></div>
          <div className="ds-bd ds-bd--type" data-reveal="" style={{ '--d': '.1s' }}><span className="mono">03 — Type</span><div className="art"><svg data-art="specimen"></svg></div></div>
          <div className="ds-bd ds-bd--voice" data-reveal=""><span className="mono">04 — Voice</span><div className="ds-bd__voice"><p><b>We say</b>“Here’s exactly what happens next.”</p><p className="no"><b>Not</b>“Leveraging synergies for next-gen outcomes.”</p></div></div>
          <div className="ds-bd ds-bd--use" data-reveal="" style={{ '--d': '.05s' }}><span className="mono">05 — In use</span><div className="art"><svg data-art="northbound"></svg></div></div>
          <div className="ds-bd ds-bd--pattern" data-reveal="" style={{ '--d': '.1s' }}><span className="mono">06 — Graphic language</span><div className="art"><svg data-art="grid"></svg></div></div>
        </div>
      </section>

      {/* Positioning sentence. */}
      <section className="section wrap">
        <div className="ds-pos" data-reveal="scale">
          <span className="mono">(Positioning) — The sentence every brand decision comes back to</span>
          <p className="ds-pos__s">
            {'For '}<mark>who you serve</mark>{' who '}<mark>need something</mark>{', '}<mark className="b">your brand</mark>{' is the '}<mark>category</mark>{' that '}<mark>delivers this</mark>{' — because '}<mark className="o">proof</mark>.
          </p>
          <p className="ds-pos__n">We fill this in with you before any design starts. If the sentence is clear, the logo, colours and words follow naturally — and stay consistent when your team grows.</p>
        </div>
      </section>

      {/* Three kinds of branding project. */}
      <section className="section wrap">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(Scope) — Pick the size of change</span><h2 className="ds-h" data-split="">{'Refresh, new '}<span className="it">or rebrand?</span></h2></div>
          <p className="lead" data-reveal="">Not every business needs to start over. We’ll tell you honestly which one fits.</p>
        </div>
        <div className="ds-kinds">
          {KINDS.map(([t, sub, when, inc, flag], i) => (
            <div key={t} className={`ds-kind${i === 1 ? ' ds-kind--feat' : ''}`} data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <span className="ds-kind__flag mono">{flag}</span>
              <h3>{t}</h3>
              <p className="ds-kind__sub">{sub}</p>
              <div className="ds-kind__when"><span className="mono">When</span><p>{when}</p></div>
              <ul>{inc.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <MidCta text="Not sure if you need a refresh or a full rebrand? Send us your current brand — we’ll give you an honest answer on a free call." cta="Get a free brand check" href="#brief" />

      {/* Outputs as a moving tape. */}
      <section className="section">
        <div className="wrap ds-top" style={{ marginBottom: '30px' }}>
          <div><span className="ds-kicker mono" data-reveal="">(Deliverables) — Yours to keep, editable</span><h2 className="ds-h" data-split="">{'What you '}<span className="it">walk away with</span></h2></div>
          <p className="lead" data-reveal="">Every file in editable and export formats, with guidelines that show your team how to use them.</p>
        </div>
        <div className="tapes">
          <div className="tape"><div className="marquee" data-marquee=""><div className="marquee__track">{[...OUTPUTS, ...OUTPUTS].map((x, i) => <span key={i} className="tape__item">{x}{' ✺ '}</span>)}</div></div></div>
          <div className="tape tape--b"><div className="marquee marquee--rev" data-marquee=""><div className="marquee__track">{[...OUTPUTS, ...OUTPUTS].reverse().map((x, i) => <span key={i} className="tape__item">{x}{' — '}</span>)}</div></div></div>
        </div>
      </section>

      <CollabNote />

      <SeoGuide s={SEO} />

      <Faq items={FAQS} />

      <QuickBrief
        service="Branding"
        title={<>{'Where is your '}<span className="it c-sun">brand today?</span></>}
        lead="Tell us about the business and what feels off. We’ll suggest the right scope and a time for your free call."
        extra={['link', 'Website or brand link (optional)']}
        groups={[
          ['What do you need?', 'scope', 'radio', [['refresh', 'Refresh'], ['new', 'New identity', true], ['rebrand', 'Rebrand'], ['logo', 'Logo only']]],
          ['Do you have a logo today?', 'logo', 'radio', [['yes', 'Yes'], ['no', 'No', true]]],
        ]}
      />

      <DesignSiblings current="branding" />

      <CtaBand
        title={<>{'Be the one '}<br /><span className="it">they remember.</span></>}
        text="Tell us what your brand needs to say. In a free 30-minute call we’ll recommend the right scope and send a fixed quote within 3 working days."
        cta="Start your brand project"
      />
    </SvcPage>
  );
}

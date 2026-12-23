import SvcPage from '@/components/svc/SvcPage';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DESIGN_SEO } from '@/components/svc/design/designSeo';
import { SvcHero, SHead, Process, Faq, CtaBand, MidCta, Related } from '@/components/svc/Blocks';
import { DESIGN_SERVICES, COLLAB, href, QuickBrief } from '@/components/svc/design/DesignKit';

const SEO = DESIGN_SEO['hub'];
export const metadata = seoMeta(SEO);

const SYMPTOMS = [
  ['Visitors land, look around and leave', 'Website design', 'website-design'],
  ['People get stuck inside your product', 'UI/UX design', 'ui-ux-design'],
  ['Your app is hard to navigate', 'App design', 'app-design'],
  ['Your brand no longer fits the business', 'Branding', 'branding'],
  ['Marketing assets all look different', 'Graphic design', 'graphic-design'],
  ['You need original artwork, not stock', 'Illustration', 'illustration'],
];

const FAQ = [
          ['Which design service do I need?', 'Start from the problem: if visitors leave your website, it’s website design; if people get stuck in your product, it’s UI/UX; if your business has outgrown its look, it’s branding. Not sure? We’ll tell you on a free call.'],
          [`Who actually does the design work?`, `Design is crafted together with our partner studio ${COLLAB.name}. Buildaze leads the project — scope, communication, timeline, quality and handover — so you always have one team accountable for the result.`],
          ['Can you work with our existing branding?', 'Yes. We can design within your current brand rules, or refresh them if they no longer fit — we’ll recommend which makes sense.'],
          ['What affects the price and timeline?', 'Number of pages or screens, number of assets, review rounds and how ready your content is. All agreed upfront in a fixed quote.'],
          ['Do we get editable files?', 'Yes — you receive editable source files. Third-party fonts, stock or icons stay under their own licences, and we flag these before using them.'],
          ['Can you also build what you design?', 'Yes. Our development team builds websites and apps from the same designs, so nothing gets lost in handover.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function DesignPage() {
  return (
    <SvcPage body="page-svc-design">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Design', '/services/design']]} faq={FAQS} catalog={DESIGN_SERVICES.map((x) => ({ name: x.name, short: x.line, path: href(x.slug) }))} />
      <SvcHero
        crumb="Design"
        title={<>{'Design agency for'}<br /><span className="it">websites, apps & brands.</span></>}
        kicker="(Design) — Web · UI/UX · App · Brand · Graphic · Illustration"
        lead="We help businesses communicate clearly and build digital experiences people can actually use — so visitors understand your offer and take the next step."
        primary="Discuss your design project"
        primaryHref="#brief"
        secondary="Find the right service ↓"
        secondaryHref="#desk"
        chips={DESIGN_SERVICES.map((s) => [s.name, href(s.slug)])}
      />

      <SeoAnswer s={SEO} />

      {/* Problem → service router: each line goes to the page that solves it. */}
      <section className="section wrap split-2 svc-symptoms">
        <div>
          <h2 className="display fs-d3" data-split="">{'Sound '}<span className="it c-sun">familiar?</span></h2>
          <p className="lead" data-reveal="" style={{ marginTop: '30px', maxWidth: '440px' }}>Most design projects start with a problem, not a brief. Pick yours and go straight to the kind of design work that fixes it.</p>
        </div>
        <ul className="svc-sym" data-reveal="">
          {SYMPTOMS.map(([p, s, slug]) => (
            <li key={p}><a href={href(slug)}><span>{p}</span><span className="mono">{s} →</span></a></li>
          ))}
        </ul>
      </section>

      {/* Signature: the design desk — six services, each with its own artwork and page. */}
      <section className="section wrap" id="desk">
        <SHead title={<>{'Six ways we '}<span className="it c-sun">design</span></>} meta="(The design desk) — Open any service" b="Combine them in one project" />
        <div className="ds-desk">
          {DESIGN_SERVICES.map((s, i) => (
            <a key={s.slug} className="ds-tile" href={href(s.slug)} data-reveal="" style={{ '--d': `${(i % 3) * 0.08}s` }}>
              <div className="art"><svg data-art={s.art}></svg></div>
              <span className="ds-tile__tag tag mono">{String(i + 1).padStart(2, '0')} — {s.tag}</span>
              <div className="ds-tile__b">
                <h3>{s.name}{' '}<span className="it">{s.it}</span></h3>
                <p>{s.line}</p>
                <span className="ds-tile__go" aria-hidden="true">→</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Drag-to-compare wireframe vs finished design. */}
      <section className="section wrap" id="compare">
        <SHead title={<>{'From rough idea to '}<span className="it c-sun">real design</span></>} meta="(Drag to compare) — Wireframe → final" b="Structure first, polish second" />
        <div className="ba" data-ba="Wireframe versus final design" data-reveal="scale">
          <div className="ba__layer"><svg data-art="siteWire"></svg></div>
          <div className="ba__layer ba__after"><svg data-art="siteFinal"></svg></div>
          <span className="ba__lab tag mono" style={{ left: '24px' }}>Wireframe</span>
          <span className="ba__lab tag mono" style={{ right: '24px' }}>Final design</span>
          <div className="ba__split"><div className="ba__knob">←→</div></div>
        </div>
        <p className="svc-note mono" data-reveal="">We fix the structure and the journey before colours and visuals — that’s what makes a design convert, not just look good.</p>
      </section>

      {/* Collaboration: Buildaze × officewerk.studio. */}
      <section className="section wrap" id="collab">
        <div className="ds-collab" data-reveal="scale">
          <div className="ds-collab__grid">
            <div>
              <span className="mono">(Collaboration) — Buildaze × {COLLAB.name}</span>
              <h2 data-split="">{'Two studios.'}<br /><span className="it">One team</span>{' for you.'}</h2>
              <p className="lead">
                {'Our design work is crafted in collaboration with '}
                <a className="ulink" href={COLLAB.href} target="_blank" rel="noopener">{COLLAB.name} ↗</a>
                {'. Their designers bring the visual craft; Buildaze runs your project from first call to final handover — so you get specialist design without managing two agencies.'}
              </p>
            </div>
            <div className="ds-venn" aria-label={`What Buildaze and ${COLLAB.name} each lead`}>
              <div className="ds-venn__c ds-venn__c--a">
                <span className="mono">Buildaze leads</span>
                <b>The project</b>
                <ul><li>Scope & fixed quote</li><li>Timeline & feedback rounds</li><li>Quality checks</li><li>Handover & build</li></ul>
              </div>
              <div className="ds-venn__c ds-venn__c--b">
                <span className="mono" style={{ color: 'var(--mute)' }}>{COLLAB.name} leads</span>
                <b>The craft</b>
                <ul><li>Visual direction</li><li>UI & brand design</li><li>Illustration & art</li><li>Design detail</li></ul>
              </div>
              <span className="ds-venn__mid">Your project ✺</span>
            </div>
          </div>
          <div className="ds-collab__pts">
            <div><i>01</i><b>One point of contact</b><p>You speak to Buildaze. We brief the designers, collect feedback and keep everything moving.</p></div>
            <div><i>02</i><b>One plan, one quote</b><p>Scope, review rounds and timeline are agreed with Buildaze upfront and written into a fixed quote.</p></div>
            <div><i>03</i><b>Designed to be built</b><p>Because our developers sit on the same project, designs arrive ready for build — nothing gets lost in handover.</p></div>
          </div>
        </div>
      </section>

      {/* What you get: concrete deliverables lower the perceived risk. */}
      <section className="section wrap">
        <div className="svc-head">
          <h2 data-split="">{'What you '}<span className="it">receive</span></h2>
          <p className="lead" data-reveal="">No vague “concepts”. You get finished, usable files your team or developers can work with on day one.</p>
        </div>
        <div className="palette svc-deliver" data-reveal="">
          <div className="swatch" style={{ background: 'var(--primary)', color: 'var(--ink)' }}><span className="mono">01</span><b>Editable source files</b><span className="mono">Figma · AI · PDF</span></div>
          <div className="swatch" style={{ background: 'var(--paper)', color: 'var(--ink)' }}><span className="mono">02</span><b>Clickable prototype</b><span className="mono">Test before you build</span></div>
          <div className="swatch" style={{ background: 'var(--ink-3)', color: 'var(--paper)' }}><span className="mono">03</span><b>Brand & UI guidelines</b><span className="mono">Type · colour · components</span></div>
          <div className="swatch" style={{ background: 'var(--accent)', color: 'var(--ink)' }}><span className="mono">04</span><b>Developer handover</b><span className="mono">Specs · assets · notes</span></div>
        </div>
      </section>

      <MidCta text="Have a site, app or brand that isn’t working? Send it over — we’ll tell you on a free call what we’d change first." cta="Get a free design review" href="#brief" />

      {/* Ways to work together: lets each kind of buyer self-select. */}
      <section className="section wrap">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(Ways to work) — Pick the shape that fits</span><h2 className="ds-h" data-split="">{'Start small or '}<span className="it">go all in</span></h2></div>
          <p className="lead" data-reveal="">Every option starts with a free call and ends with a written scope and a fixed quote. Hourly work is available for small jobs.</p>
        </div>
        <div className="ds-ways">
          <div className="ds-way" data-reveal="">
            <span className="mono">01 — Focused fix</span>
            <h3>{'Design '}<span className="it">sprint</span></h3>
            <p>One problem, solved fast: a landing page, a key flow, a logo refresh or a set of campaign assets.</p>
            <ul><li>One clear outcome</li><li>Short, fixed timeline</li><li>Ready-to-use files</li></ul>
          </div>
          <div className="ds-way ds-way--feat" data-reveal="" style={{ '--d': '.08s' }}>
            <span className="mono">02 — Most chosen</span>
            <h3>{'Full '}<span className="it">project</span></h3>
            <p>A new website, product UI, app or brand identity — research, design, prototype and handover.</p>
            <ul><li>Discovery & structure first</li><li>Two revision rounds per stage</li><li>Guidelines & developer handover</li></ul>
          </div>
          <div className="ds-way" data-reveal="" style={{ '--d': '.16s' }}>
            <span className="mono">03 — Ongoing</span>
            <h3>{'Design '}<span className="it">partner</span></h3>
            <p>A monthly design capacity for growing teams: new pages, features, campaigns and assets as you need them.</p>
            <ul><li>Agreed monthly scope</li><li>Consistent brand & UI</li><li>Priority turnaround</li></ul>
          </div>
        </div>
      </section>

      <Process
        title={<>{'Designed with you, '}<b>not for you.</b></>}
        lead="Pricing and timelines depend on complexity, review rounds and how ready your content is — all agreed in a fixed quote before we start."
        steps={[
          ['Understand', <>{'Audience & '}<span className="it">problem</span></>, 'Who it’s for, what they need to do and what’s getting in the way.', 'Free call'],
          ['Scope', <>{'Define the '}<span className="it">outputs</span></>, 'Exact deliverables, review rounds and timeline — written into a fixed quote.', '3 days'],
          ['Design', <>{'Design & '}<span className="it">review</span></>, 'Structure first, then visuals. Two revision rounds included.', '2–6 weeks'],
          ['Handover', <>{'Files & '}<span className="it">guidance</span></>, 'Editable files, guidelines and a handover call with your team or developers.', 'Ready to build'],
        ]}
      />

      <SeoGuide s={SEO} />

      <Faq items={FAQS} />

      <QuickBrief
        service="Design"
        title={<>{'Tell us what '}<span className="it c-sun">isn’t working</span></>}
        lead="Share a link or a few lines. We’ll come back with the service that fits and what we’d change first."
        extra={['link', 'Website or app link (optional)']}
        groups={[[ 'What do you need?', 'need', 'checkbox', [['website', 'Website'], ['uiux', 'UI/UX'], ['app', 'App'], ['brand', 'Branding'], ['graphic', 'Graphics'], ['illustration', 'Illustration'], ['unsure', 'Not sure yet ✺', true]] ]]}
      />

      <Related current="design" />

      <CtaBand
        title={<>{'Let’s make it '}<br /><span className="it">clear.</span></>}
        text="Tell us what isn’t working. In a free 30-minute call we’ll suggest what to fix first and send a fixed quote within 3 working days."
        cta="Discuss your design project"
      />
    </SvcPage>
  );
}

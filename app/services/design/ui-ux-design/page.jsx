import SvcPage from '@/components/svc/SvcPage';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DESIGN_SEO } from '@/components/svc/design/designSeo';
import { SvcHero, Faq, CtaBand, MidCta } from '@/components/svc/Blocks';
import { DesignSwitch, CollabNote, QuickBrief, DesignSiblings } from '@/components/svc/design/DesignKit';

const SEO = DESIGN_SEO['ui-ux-design'];
export const metadata = seoMeta(SEO);

// Journey stages and two illustrative curves (share of users still moving forward).
const STAGES = ['Land', 'Understand', 'Compare', 'Sign up', 'First win'];
const BEFORE = [100, 64, 41, 22, 12];
const AFTER = [100, 82, 68, 52, 44];
const FRICTION = [[1, 'Unclear value'], [3, 'Long form'], [4, 'Empty first screen']];

const CHECKS = [
  ['Clarity', 'Can a new visitor say what this is and who it’s for in five seconds?', 'Rewrite the first screen around one promise'],
  ['Navigation', 'Can people find the three things they came for without searching?', 'Rebuild menus around tasks, not departments'],
  ['Forms', 'How many fields stand between interest and action?', 'Cut, group and explain fields; show progress'],
  ['Feedback', 'Does every click, error and wait tell people what happened?', 'States for loading, empty, error and success'],
  ['Accessibility', 'Contrast, focus, labels and keyboard use (WCAG 2.2 AA)', 'Fix the blockers that also hurt everyone else'],
  ['Mobile', 'Thumb reach, tap targets, readable type, no sideways scroll', 'Mobile-first layouts for key flows'],
  ['Consistency', 'Do buttons, words and patterns mean the same thing everywhere?', 'A small UI kit that ends the guesswork'],
  ['Trust', 'Is proof shown where doubt appears — pricing, checkout, sign-up?', 'Reviews, guarantees and security cues in place'],
];

const TOOLKIT = [
  ['discover', 'Discover', 'Find out what’s really happening', [['Stakeholder interviews', 'What the business needs and what “success” means'], ['Analytics review', 'Where people drop off, and on which devices'], ['User interviews', '5–8 conversations with real or target users'], ['Competitor scan', 'What your buyers compare you against']]],
  ['define', 'Define', 'Agree on the problems worth solving', [['Journey map', 'Every step, feeling and friction point on one page'], ['Personas & jobs', 'Who you design for and what they’re trying to get done'], ['Prioritised issue list', 'Ranked by impact on users and on revenue'], ['Success metrics', 'What we’ll measure after launch']]],
  ['design', 'Design', 'Shape the experience before the visuals', [['User flows', 'The shortest path to each key task'], ['Wireframes', 'Layouts for desktop and mobile, content first'], ['UI design', 'Your brand applied to a consistent component set'], ['Design system', 'Reusable components and rules for your team']]],
  ['validate', 'Validate', 'Test with people, not opinions', [['Clickable prototype', 'Feels like the real product, built in days'], ['Usability testing', 'Watch 5 users try key tasks, fix what breaks'], ['Accessibility check', 'Contrast, focus order, labels and states'], ['Developer handover', 'Specs, tokens and annotated flows']]],
];

function Curve() {
  const W = 900, H = 340, px = (i) => 60 + i * ((W - 120) / (STAGES.length - 1)), py = (v) => 30 + (100 - v) * ((H - 90) / 100);
  const path = (arr) => arr.map((v, i) => `${i ? 'L' : 'M'}${px(i)},${py(v)}`).join(' ');
  return (
    <svg className="ds-curve__svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Illustrative journey: fewer people drop off at each step after friction points are fixed">
      {STAGES.map((s, i) => (
        <g key={s}>
          <line x1={px(i)} x2={px(i)} y1="20" y2={H - 50} stroke="rgba(245,246,240,.12)" strokeDasharray="3 5" />
          <text x={px(i)} y={H - 20} textAnchor="middle" className="ds-curve__lab">{s.toUpperCase()}</text>
        </g>
      ))}
      <path d={`${path(AFTER)} L${px(4)},${H - 50} L${px(0)},${H - 50} Z`} fill="rgba(200,245,66,.08)" />
      <path className="ds-curve__line ds-curve__line--before" d={path(BEFORE)} />
      <path className="ds-curve__line ds-curve__line--after" d={path(AFTER)} />
      {FRICTION.map(([i, t]) => (
        <g key={t} className="ds-curve__pin">
          <circle cx={px(i)} cy={py(BEFORE[i])} r="9" fill="#FF4F1F" />
          <text x={i === STAGES.length - 1 ? px(i) - 16 : px(i) + 16} y={py(BEFORE[i]) + 28} textAnchor={i === STAGES.length - 1 ? 'end' : 'start'} className="ds-curve__note">{t}</text>
        </g>
      ))}
      <circle cx={px(4)} cy={py(AFTER[4])} r="9" fill="#c8f542" />
    </svg>
  );
}

const FAQ = [
          ['What’s the difference between UI and UX?', 'UX is how it works — the steps, structure and logic. UI is how it looks and feels — layout, type, colour and components. We design both, UX first.'],
          ['Do we need user research?', 'Not always. A UX audit plus analytics often finds the biggest problems. For new products or big redesigns, a few user interviews save far more than they cost.'],
          ['Can you improve our existing product without a full redesign?', 'Yes — that’s often the best place to start. We fix the highest-impact flows first and ship improvements in small steps.'],
          ['Do you work with our developers?', 'Yes. We hand over annotated flows, specs and components, and stay available for questions during build. Our own developers can build it too.'],
          ['How long does a UX audit take?', 'Typically one to two weeks depending on the size of the product. The exact timeline is in your fixed quote.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function UiUxPage() {
  return (
    <SvcPage body="page-svc-design page-ds-ux">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Design', '/services/design'], ['UI/UX design', SEO.path]]} faq={FAQS} />
      <SvcHero
        crumb="UI/UX design"
        parent={['Design', '/services/design']}
        title={<>{'UI/UX design'}<br /><span className="it">that removes friction.</span></>}
        kicker="(UI/UX design) — Audits · Research · Flows · Prototypes · Testing"
        lead="We find where people hesitate, get lost or give up in your website or product — then design the fix and test it with real users before a line of code is written."
        primary="Book a UX review call"
        primaryHref="#brief"
        secondary="See where users drop off ↓"
        secondaryHref="#journey"
      />
      <DesignSwitch current="ui-ux-design" />

      <SeoAnswer s={SEO} />

      {/* Signature: the drop-off curve. */}
      <section className="section wrap" id="journey">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(The journey) — Illustrative example</span><h2 className="ds-h" data-split="">{'Every step '}<span className="it">loses someone</span></h2></div>
          <p className="lead" data-reveal="">UX work is about the gaps between steps. We map where people leave, find out why, and redesign those moments first.</p>
        </div>
        <div className="ds-curve" data-reveal="scale">
          <div className="ds-curve__key mono"><span><i className="b"></i>Before: friction at key steps</span><span><i className="a"></i>After: friction removed</span></div>
          <Curve />
        </div>
      </section>

      {/* UX audit: what we check, what we typically fix. */}
      <section className="section wrap">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(UX audit) — 8 lenses, one prioritised report</span><h2 className="ds-h" data-split="">{'What we '}<span className="it">look for</span></h2></div>
          <p className="lead" data-reveal="">Start with an audit if you’re unsure where the problem is. You get a ranked list of issues, each with a clear fix.</p>
        </div>
        <div className="ds-audit">
          {CHECKS.map(([t, q, fix], i) => (
            <div key={t} className="ds-audit__c" data-reveal="" style={{ '--d': `${(i % 4) * 0.05}s` }}>
              <span className="mono">{String(i + 1).padStart(2, '0')} / 08</span>
              <b>{t}</b>
              <p>{q}</p>
              <span className="ds-audit__fix mono">Typical fix — {fix}</span>
            </div>
          ))}
        </div>
      </section>

      <MidCta text="Not sure what’s wrong? Send us a link and the one task users struggle with. We’ll walk through it with you on a free call." cta="Get a free UX review" href="#brief" />

      {/* Toolkit: four phases with methods, as tabs. */}
      <section className="section wrap" data-tabs="">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(Toolkit) — Only the methods your project needs</span><h2 className="ds-h" data-split="">{'Research to '}<span className="it">release</span></h2></div>
          <p className="lead" data-reveal="">Small fix or full product? We pick the right methods for your budget and timeline, and skip the rest.</p>
        </div>
        <div className="vtabs ds-tabs" role="tablist"><span className="vtabs__ind"></span>
          {TOOLKIT.map(([k, t], i) => <button key={k} type="button" role="tab" data-tab={k}>{String(i + 1).padStart(2, '0')} {t}</button>)}
        </div>
        {TOOLKIT.map(([k, t, sub, items]) => (
          <div key={k} className="ds-panel" data-panel={k} role="tabpanel">
            <h3>{t}{' — '}<span className="it">{sub}</span></h3>
            <ul>{items.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ul>
          </div>
        ))}
      </section>

      {/* Deliverables as a stack of artefacts. */}
      <section className="section wrap split-2">
        <div>
          <h2 className="ds-h" data-split="">{'What lands '}<span className="it">in your hands</span></h2>
          <p className="lead" data-reveal="" style={{ marginTop: '28px', maxWidth: '440px' }}>Everything is shared in Figma and as PDF, organised so your team and developers can use it without us in the room.</p>
        </div>
        <div className="ds-stack" data-reveal="">
          <div style={{ '--i': 0 }}><span className="mono">PDF</span><b>UX audit report</b></div>
          <div style={{ '--i': 1 }}><span className="mono">FigJam</span><b>Journey map & user flows</b></div>
          <div style={{ '--i': 2 }}><span className="mono">Figma</span><b>Wireframes · mobile + desktop</b></div>
          <div style={{ '--i': 3 }}><span className="mono">Link</span><b>Clickable prototype</b></div>
          <div style={{ '--i': 4 }}><span className="mono">Figma</span><b>UI kit & handover specs</b></div>
        </div>
      </section>

      <CollabNote />

      <SeoGuide s={SEO} />

      <Faq items={FAQS} />

      <QuickBrief
        service="UI/UX design"
        title={<>{'Where do users '}<span className="it c-sun">get stuck?</span></>}
        lead="Tell us what you’re designing and which step feels broken. We’ll suggest whether to start with an audit, research or a redesign."
        extra={['link', 'Product or website link']}
        groups={[
          ['What is it?', 'product', 'radio', [['website', 'Website', true], ['saas', 'SaaS / web app'], ['mobile', 'Mobile app'], ['internal', 'Internal tool']]],
          ['Where to start?', 'start', 'radio', [['audit', 'UX audit'], ['redesign', 'Redesign'], ['new', 'New product'], ['unsure', 'Not sure ✺', true]]],
        ]}
      />

      <DesignSiblings current="ui-ux-design" />

      <CtaBand
        title={<>{'Less friction, '}<br /><span className="it">more yeses.</span></>}
        text="Show us the journey that isn’t working. In a free 30-minute call we’ll point out the first fixes and send a fixed quote within 3 working days."
        cta="Book a UX review call"
      />
    </SvcPage>
  );
}

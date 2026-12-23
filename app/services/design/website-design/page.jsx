import SvcPage from '@/components/svc/SvcPage';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DESIGN_SEO } from '@/components/svc/design/designSeo';
import { SvcHero, Faq, CtaBand, MidCta } from '@/components/svc/Blocks';
import { DesignSwitch, CollabNote, QuickBrief, DesignSiblings } from '@/components/svc/design/DesignKit';

const SEO = DESIGN_SEO['website-design'];
export const metadata = seoMeta(SEO);

const PINS = [
  ['01', 'A headline that says what you do', 'Visitors decide in seconds. We write the structure around one clear promise and who it’s for.'],
  ['02', 'One primary action', 'A single main call to action, repeated where people are ready — not five competing buttons.'],
  ['03', 'Proof near the promise', 'Logos, numbers and reviews placed right where doubt appears, not hidden on an About page.'],
  ['04', 'Answers before objections', 'Benefits, process and pricing cues arranged in the order your buyers actually ask questions.'],
  ['05', 'Mobile first, thumb friendly', 'Most visits start on a phone. Layouts, tap targets and forms are designed for small screens first.'],
  ['06', 'A closing that converts', 'A last clear ask with a low-effort alternative — call, email or a short form.'],
];

const PAGES = [
  ['Home', 'Explain the offer in one screen, route people to the right next page.'],
  ['Service pages', 'One page per service, written around the problem it solves and the action to take.'],
  ['Landing pages', 'Single-goal pages for ads and campaigns, with no navigation leaks.'],
  ['Pricing', 'Plans or ranges that pre-qualify leads and reduce “how much?” emails.'],
  ['Case studies', 'Problem, approach and measured result — proof your sales team can send.'],
  ['About & team', 'The people behind the work, so buyers trust who they’re hiring.'],
  ['Blog & resources', 'A clean reading layout that supports SEO and newsletter sign-ups.'],
  ['Contact', 'Short forms, clear expectations and every way to reach you.'],
];

const WEEKS = [
  ['Discovery & sitemap', 1, 1, 'Goals, audience, competitor scan, sitemap'],
  ['Wireframes & copy structure', 2, 2, 'Every key page, mobile and desktop'],
  ['Visual design', 3, 3, 'Homepage first, then templates'],
  ['Prototype & review', 5, 1, 'Clickable flow, two revision rounds'],
  ['Handover to build', 6, 1, 'Specs, assets, components'],
];

const FAQ = [
          ['How much does a website design cost?', 'It depends on the number of unique page templates, how much content needs structuring and the review rounds. After a free call you get a fixed quote. Hourly work is available for small changes.'],
          ['Will a redesign hurt our Google rankings?', 'Not if it’s planned. We keep URLs and content that rank, map any changes with redirects and design pages with SEO structure from the start.'],
          ['Do you write the copy?', 'We structure every page and write headlines, calls to action and microcopy. Full copywriting can be added to the scope if you need it.'],
          ['Can you build the website as well?', 'Yes. Our development team builds on Next.js, WordPress, Webflow or Shopify, so the design is implemented exactly as approved.'],
          ['What do you need from us?', 'Your goals, your audience, any brand files, examples you like and someone who can give feedback. We send a short checklist after the call.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function WebsiteDesignPage() {
  return (
    <SvcPage body="page-svc-design page-ds-web">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Design', '/services/design'], ['Website design', SEO.path]]} faq={FAQS} />
      <SvcHero
        crumb="Website design"
        parent={['Design', '/services/design']}
        title={<>{'Website design'}<br /><span className="it">that converts.</span></>}
        kicker="(Website design) — Marketing sites · Landing pages · Redesigns"
        lead="We design websites around one clear next step — so visitors understand what you offer within seconds and know exactly what to do about it."
        primary="Get a website design quote"
        primaryHref="#brief"
        secondary="See what we design for ↓"
        secondaryHref="#anatomy"
      />
      <DesignSwitch current="website-design" />

      <SeoAnswer s={SEO} />

      {/* Signature: annotated anatomy of a converting page. */}
      <section className="section wrap" id="anatomy">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(Anatomy) — What every page we design gets right</span><h2 className="ds-h" data-split="">{'Designed to be '}<span className="it">understood</span></h2></div>
          <p className="lead" data-reveal="">Good-looking is the minimum. Each section on the page has a job — here’s how we design them.</p>
        </div>
        <div className="ds-anat">
          <div className="ds-anat__page" data-reveal="scale" aria-hidden="true">
            <div className="ds-anat__bar"><i></i><i></i><i></i><span>yourbusiness.com</span></div>
            <div className="ds-anat__nav"><b></b><span></span><span></span><span></span><em>Book a call</em></div>
            <div className="ds-anat__hero"><span className="ds-pin" style={{ top: '-6px', left: '-6px' }}>01</span><strong>Clear promise<br /><i>for the right people.</i></strong><p></p><p className="s"></p><span className="ds-anat__cta">Primary action →<span className="ds-pin" style={{ top: '-12px', right: '-12px' }}>02</span></span></div>
            <div className="ds-anat__logos"><span className="ds-pin" style={{ top: '-12px', left: '-6px' }}>03</span><i></i><i></i><i></i><i></i><i></i></div>
            <div className="ds-anat__cards"><span className="ds-pin" style={{ top: '-12px', left: '-6px' }}>04</span><div></div><div></div><div></div></div>
            <div className="ds-anat__close"><span className="ds-pin" style={{ top: '-12px', left: '-6px' }}>06</span><strong>One last, easy ask.</strong><span className="ds-anat__cta">Get started →</span></div>
            <div className="ds-anat__phone"><span className="ds-pin" style={{ top: '-12px', left: '-12px' }}>05</span><i></i><b></b><p></p><p></p><em></em></div>
          </div>
          <ol className="ds-anat__legend">
            {PINS.map(([n, t, p], i) => (
              <li key={n} data-reveal="" style={{ '--d': `${i * 0.05}s` }}><span className="ds-pin">{n}</span><div><b>{t}</b><p>{p}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      {/* Redesign or new site: helps the visitor self-qualify. */}
      <section className="section wrap">
        <div className="ds-fork">
          <div className="ds-fork__side" data-reveal="">
            <span className="mono">(Path A)</span>
            <h3>{'Redesign '}<span className="it">what you have</span></h3>
            <p>Your site exists, gets traffic, but doesn’t turn it into enquiries. We keep what works (rankings, content, URLs) and redesign what doesn’t.</p>
            <ul><li>Good traffic, few enquiries</li><li>Looks outdated next to competitors</li><li>Hard to update or slow on mobile</li></ul>
            <span className="mono c-sun">Starts with a free homepage teardown</span>
          </div>
          <div className="ds-fork__or" aria-hidden="true">or</div>
          <div className="ds-fork__side ds-fork__side--b" data-reveal="" style={{ '--d': '.1s' }}>
            <span className="mono">(Path B)</span>
            <h3>{'A new site '}<span className="it">from scratch</span></h3>
            <p>New business, new offer or a site that can’t be saved. We start from positioning and sitemap, then design every page around a goal.</p>
            <ul><li>Launching or rebranding</li><li>New service lines or markets</li><li>No site, or a template that holds you back</li></ul>
            <span className="mono">Starts with a sitemap workshop</span>
          </div>
        </div>
      </section>

      {/* Page types: what we design and what each page is for. */}
      <section className="section wrap">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(Pages) — Each one with a single job</span><h2 className="ds-h" data-split="">{'Every page, '}<span className="it">on purpose</span></h2></div>
          <p className="lead" data-reveal="">We scope by page type, so you know exactly what’s being designed — and why it’s there.</p>
        </div>
        <ul className="ds-pages">
          {PAGES.map(([t, p], i) => (
            <li key={t} data-reveal="" style={{ '--d': `${(i % 4) * 0.05}s` }}><span className="mono">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><p>{p}</p></li>
          ))}
        </ul>
      </section>

      <MidCta text="Send us your current website. On a free call we’ll walk you through what we’d change on the homepage first — and why." cta="Get a free homepage teardown" href="#brief" />

      {/* Timeline: a typical project laid out week by week. */}
      <section className="section wrap">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(Timeline) — Typical 5–10 page website</span><h2 className="ds-h" data-split="">{'Six weeks, '}<span className="it">no mystery</span></h2></div>
          <p className="lead" data-reveal="">Your exact timeline goes in the fixed quote. Content readiness is the biggest factor — we’ll tell you upfront what we need and when.</p>
        </div>
        <div className="ds-weeks" data-reveal="">
          <div className="ds-weeks__head mono"><span></span><div>{[1, 2, 3, 4, 5, 6].map((w) => <span key={w}>Wk {w}</span>)}</div></div>
          {WEEKS.map(([t, start, len, note], i) => (
            <div key={t} className="ds-weeks__row">
              <div><b>{t}</b><span className="mono">{note}</span></div>
              <div className="ds-weeks__track"><i style={{ gridColumn: `${start} / span ${len}`, '--d': `${i * 0.12}s` }} className={i === WEEKS.length - 1 ? 'is-sun' : undefined}></i></div>
            </div>
          ))}
        </div>
      </section>

      {/* Built for how it gets built: platforms. */}
      <section className="section wrap split-2">
        <div>
          <h2 className="ds-h" data-split="">{'Designed for '}<span className="it">your platform</span></h2>
          <p className="lead" data-reveal="" style={{ marginTop: '28px', maxWidth: '460px' }}>We design with the build in mind — components, CMS fields and breakpoints that your developers (or ours) can implement without guesswork.</p>
          <p className="mono" data-reveal="" style={{ marginTop: '28px' }}><a className="ulink c-sun" href="/services/development">Need it built too? See development →</a></p>
        </div>
        <div className="tools ds-platforms" data-reveal="">
          <span>Next.js</span><span>Webflow</span><span>WordPress</span><span>Shopify</span><span>Framer</span><span>Headless CMS</span><span>Figma handover</span><span>Responsive breakpoints</span><span>SEO structure</span><span>Accessibility (WCAG)</span>
        </div>
      </section>

      <CollabNote />

      <SeoGuide s={SEO} />

      <Faq items={FAQS} />

      <QuickBrief
        service="Website design"
        title={<>{'Let’s look at '}<span className="it c-sun">your site</span></>}
        lead="Paste your current URL (or tell us about the new site). We’ll reply with first impressions and a time for your free call."
        extra={['link', 'Current website (if any)']}
        groups={[
          ['What do you need?', 'type', 'radio', [['redesign', 'Redesign', true], ['new', 'New website'], ['landing', 'Landing page']]],
          ['Roughly how many pages?', 'pages', 'radio', [['1', '1–3'], ['5', '4–10', true], ['10', '10+']]],
        ]}
      />

      <DesignSiblings current="website-design" />

      <CtaBand
        title={<>{'Your next site, '}<br /><span className="it">made clear.</span></>}
        text="Tell us where your website is falling short. In a free 30-minute call we’ll show you what to fix first and send a fixed quote within 3 working days."
        cta="Get a website design quote"
      />
    </SvcPage>
  );
}

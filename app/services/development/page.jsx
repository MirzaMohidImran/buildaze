import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DEV_SERVICES, dvHref, DvHead, DvBtn, DvCrumb, DvTrust, DvProof, DvBrief, DvSticky, DvFaq, DvOther } from '@/components/svc/dev/DevKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DEV_SEO } from '@/components/svc/dev/devSeo';

const SEO = DEV_SEO.hub;
export const metadata = seoMeta(SEO);

const T = '07';

const LOG = [
  ['p', '$', 'buildaze scope --client you'],
  ['m', '›', 'users: who uses it, and why'],
  ['m', '›', 'journeys: the 3 tasks that matter'],
  ['m', '›', 'release: smallest useful v1'],
  ['ok', '✓', 'fixed quote · milestones agreed'],
  ['p', '$', 'buildaze ship --weekly'],
  ['ok', '✓', 'tests passing · preview deployed'],
  ['o', '●', 'feedback round 2 of 2'],
  ['ok', '✓', 'live · docs + code handed over'],
];

const STACK = ['Next.js', 'React', 'Node.js', 'TypeScript', 'React Native', 'Flutter', 'PostgreSQL', 'Stripe', 'Shopify', 'WordPress', 'AWS', 'Vercel', 'OpenAI', 'Supabase'];

const STANDARDS = [
  ['01', 'Tested before you see it', 'Automated tests on the parts that matter, plus manual QA on real devices.', 'tests: unit + e2e · real devices'],
  ['02', 'Fast by default', 'Performance budgets set at the start and checked on every release.', 'core web vitals: green'],
  ['03', 'Secure from day one', 'Auth, roles, backups and dependency checks built in, not bolted on.', 'owasp top 10 · daily backups'],
  ['04', 'Accessible', 'Keyboard, screen-reader and contrast checks against WCAG 2.2 AA.', 'wcag 2.2 aa'],
  ['05', 'Documented', 'Setup, architecture and how-to docs so any developer can pick it up.', 'README · ADRs · runbook'],
  ['06', 'Yours to keep', 'Code, accounts and data in your name. No lock-in, ever.', 'repo + hosting: your account'],
];

const STEPS = [
  ['Understand', 'Users, jobs and the systems it must connect to.', 'Free call'],
  ['Scope', 'Smallest useful v1, milestones and a fixed quote.', '3–5 days'],
  ['Build', 'Weekly working releases you can click, not a big reveal.', '4–16 weeks'],
  ['Validate', 'QA on real devices, real data and the edge cases.', 'Every sprint'],
  ['Hand over', 'Code, docs and access — plus 30 days of support.', '30 days support'],
];

const FAQ = [
  ['How much does custom development cost?', 'It depends on features, integrations, data and design. After a free call you get a written scope with a fixed quote and milestones — fixed scope is our preferred way to work, and hourly work is available for ongoing changes.'],
  ['How long will it take?', 'A marketing website is often 4–8 weeks, an MVP 6–12 weeks, and larger SaaS or app builds several months. Your exact timeline is in the quote.'],
  ['Do we own the code?', 'Yes. The code, repositories, hosting accounts and data are in your name. We hand over documentation so any developer can continue the work.'],
  ['Can you work with our existing system?', 'Yes. We often improve or extend existing websites and software before any rebuild, and connect to the tools you already use through APIs.'],
  ['Can we start with a smaller first version?', 'Yes — that’s usually the best way. We define the smallest useful version, launch it and plan the next phase from real usage.'],
  ['What happens after launch?', 'Every project includes 30 days of support. After that you can continue with a monthly plan for maintenance, updates and new features.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function DevelopmentPage() {
  return (
    <SvcPage body="page-dv page-dv-hub">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Development', '/services/development']]} faq={FAQS} catalog={DEV_SERVICES.map((x) => ({ name: x.name, short: x.short, path: dvHref(x.slug) }))} />
      {/* HERO — the build log: shows how we work in one glance. */}
      <section className="dv-hero">
        <DvCrumb />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'Software development that'}<br />{'runs your '}<span className="it">business.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Websites, SaaS products, apps and internal tools — scoped around your users, shipped in weekly releases and handed over so your team stays in control.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a fixed quote</DvBtn>
              <DvBtn href="#needs" ghost>What do you need built? ↓</DvBtn>
            </div>
            <DvTrust />
          </div>
          <div className="dv-term" data-reveal="scale" aria-label="Example of a Buildaze project, from scope to launch">
            <div className="dv-term__bar"><i></i><i></i><i></i><span>~/your-project — build log</span></div>
            <div className="dv-term__body">
              {LOG.map(([c, s, t], i) => <div key={t} className="dv-term__l" style={{ '--i': i }}><span className={c}>{s}</span><span>{t}</span></div>)}
              <div className="dv-term__l dv-term__l--big" style={{ '--i': LOG.length }}>Launched on time. Your team owns everything. <span className="dv-term__cur"></span></div>
            </div>
          </div>
        </div>
      </section>

      <div className="dv-stack" aria-label="Technologies we use">
        <div className="marquee" data-marquee=""><div className="marquee__track">{[...STACK, ...STACK].map((s, i) => <span key={i}><b>/</b>{s}</span>)}</div></div>
      </div>

      <SeoAnswer s={SEO} />

      {/* 01 — Router: start from what needs to happen. */}
      <section className="section wrap" id="needs">
        <DvHead n="01" total={T} label="Start from the outcome" title={<>{'What needs to '}<span className="it">happen?</span></>} lead="Pick the line that sounds like you. Each one opens the service built for it, with scope, timeline and examples." />
        <div className="dv-needs">
          {DEV_SERVICES.map((s, i) => (
            <a key={s.slug} className="dv-need" href={dvHref(s.slug)} data-reveal="" style={{ '--d': `${i * 0.04}s` }}>
              <span className="dv-need__i" aria-hidden="true">{s.icon}</span>
              <span className="dv-need__q">{s.need}</span>
              <span className="dv-need__s"><b>{s.name}</b><span>{s.short}</span></span>
              <span className="dv-need__t">Typical · {s.time}</span>
              <span className="dv-need__go" aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </section>

      {/* 02 — Proof. */}
      <DvProof n="02" total={T} title={<>{'Measured, '}<span className="it">not promised</span></>} lead="Real results from recent builds. Each figure is measured against a stated baseline." />

      {/* 03 — Engineering standards. */}
      <section className="section wrap">
        <DvHead n="03" total={T} label="How we build" title={<>{'Six things every '}<span className="it">build gets</span></>} lead="Whatever we make, these come as standard — not as extras on the invoice." />
        <div className="dv-std">
          {STANDARDS.map(([n, t, p, c], i) => (
            <div key={t} className="dv-std__c dv-card" data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <span className="mono">{n}</span><b>{t}</b><p>{p}</p><code>{c}</code>
            </div>
          ))}
        </div>
      </section>

      {/* 04 — Process. */}
      <section className="section wrap">
        <DvHead n="04" total={T} label="Process & timeline" title={<>{'Five steps, '}<span className="it">fully handed over</span></>} lead="Timelines depend on features, integrations and data. You get written milestones before we write any code." />
        <div className="dv-rail">
          {STEPS.map(([t, p, chip], i) => (
            <div key={t} className="dv-rail__s" data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <span className="dv-rail__dot">{String(i + 1).padStart(2, '0')}</span>
              <b>{t}</b><p>{p}</p><span className="chip">{chip}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 05 — Engagement models. */}
      <section className="section wrap">
        <DvHead n="05" total={T} label="Ways to work together" title={<>{'Pick the shape '}<span className="it">that fits</span></>} lead="Every option starts with a free call and a written scope. No hourly surprises." />
        <div className="dv-models">
          <div className="dv-model dv-card" data-reveal="">
            <span className="mono">Clear brief</span>
            <h3>{'Fixed-scope '}<span className="it">project</span></h3>
            <p>You know what you need. We agree the scope, milestones and price upfront, then deliver it.</p>
            <ul><li>One fixed quote</li><li>Milestone payments</li><li>30 days of support after launch</li></ul>
          </div>
          <div className="dv-model dv-model--feat dv-card" data-reveal="" style={{ '--d': '.08s' }}>
            <span className="mono dv-model__flag">Most chosen</span>
            <h3>{'Phased '}<span className="it">build</span></h3>
            <p>Launch a focused first version, learn from real users, then plan the next phase with data.</p>
            <ul><li>v1 live in weeks</li><li>Each phase quoted separately</li><li>Roadmap based on usage</li></ul>
          </div>
          <div className="dv-model dv-card" data-reveal="" style={{ '--d': '.16s' }}>
            <span className="mono">Ongoing</span>
            <h3>{'Product '}<span className="it">team</span></h3>
            <p>A dedicated monthly team for continuous features, improvements and maintenance.</p>
            <ul><li>Agreed monthly capacity</li><li>Same developers every month</li><li>Monthly progress report</li></ul>
          </div>
        </div>
      </section>

      {/* 06 — FAQ. */}
      <SeoGuide s={SEO} />

      <DvFaq n="06" total={T} title={<>{'Before you '}<span className="it">ask</span></>} items={FAQS} />

      {/* 07 — Brief. */}
      <DvBrief
        service="Development"
        n="07" total={T}
        title={<>{'Tell us what to '}<span className="it">build</span></>}
        lead="A few lines are enough. No spec needed — we’ll help you shape it on the call."
        groups={[
          ['What are you building?', 'type', 'radio', [['website', 'Website'], ['saas', 'SaaS'], ['mvp', 'MVP'], ['webapp', 'Web app'], ['app', 'Mobile app'], ['ecom', 'Ecommerce'], ['custom', 'Custom software'], ['unsure', 'Not sure', true]]],
          ['Timeline', 'when', 'radio', [['asap', 'ASAP'], ['quarter', 'This quarter', true], ['later', 'Just exploring']]],
        ]}
      />


      <DvOther exclude="/services/development" />

      <CtaBand
        title={<>{'Let’s build the '}<br /><span className="it">next thing.</span></>}
        text="Tell us what needs to happen. In a free 30-minute call we’ll suggest the smallest useful first version and send a fixed quote within 3 working days."
        cta="Get a fixed quote"
      />
      <DvSticky />
    </SvcPage>
  );
}

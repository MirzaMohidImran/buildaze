import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvCrumb, DvTrust, DvNav, DvProof, DvBrief, DvSiblings, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DEV_SEO } from '@/components/svc/dev/devSeo';

const SEO = DEV_SEO['saas-development'];
export const metadata = seoMeta(SEO);

const T = '07';

const BARS = [34, 40, 38, 47, 52, 50, 61, 66, 64, 72, 80, 88];

const MODULES = [
  ['Sign-up, login & SSO', 'Email, Google and Microsoft sign-in, magic links, 2FA and SSO for bigger customers.', 'auth'],
  ['Multi-tenancy', 'Each customer’s data kept apart, with workspaces, invites and custom domains.', 'tenants'],
  ['Subscriptions & billing', 'Stripe plans, trials, upgrades, usage billing, invoices and dunning.', 'billing'],
  ['Roles & permissions', 'Owner, admin, member and custom roles, checked on every request.', 'rbac'],
  ['Admin console', 'See every account, impersonate safely, refund, extend trials.', 'admin'],
  ['Product analytics', 'Activation, retention and feature use tracked from the first user.', 'events'],
  ['Emails & notifications', 'Onboarding, receipts and alerts by email, in-app and Slack.', 'notify'],
  ['API & webhooks', 'A documented API and webhooks so customers can connect their tools.', 'api'],
];

const STAGES = [
  ['Idea or validated demand', 'Launch v1', 'We scope the smallest product customers will pay for, then build it with billing and onboarding in place.', 'Typical · 3–4 months'],
  ['Live with first customers', 'Scale it', 'We fix what slows you down: performance, tenancy, permissions and the features blocking bigger deals.', 'Typical · rolling sprints'],
  ['Existing product, slow team', 'Extend it', 'We join your team to ship new modules, integrations or AI features without breaking what works.', 'Typical · monthly team'],
];

const DECISIONS = [
  ['How is customer data separated?', 'Shared database with tenant IDs, or a schema per customer. Changing later means migrating every account.'],
  ['How do customers pay?', 'Per seat, per plan or by usage. It shapes your database, invoices and pricing page.'],
  ['Who can do what?', 'Roles designed early stop the “can this user see that?” bugs that lose enterprise deals.'],
  ['What does it run on?', 'Hosting, queues and background jobs sized for today, with a clear path to 10× the load.'],
];

const RELEASES = [
  ['v1', 'Launch', 'Core workflow, sign-up, billing, onboarding emails, admin.', 'Weeks 1–12', true],
  ['v1.x', 'Learn', 'Fix what first users trip on. Add the features they ask for most.', 'Every 2 weeks'],
  ['v2', 'Grow', 'Team plans, integrations, API, SSO and the reports buyers want.', 'Planned with you'],
];

const FAQ = [
  ['How much does it cost to build a SaaS product?', 'It depends on the core workflow, integrations and how much of the foundation you already have. We agree a fixed price for v1 after a free call and a short scoping phase, then work in monthly sprints after launch.'],
  ['How long until we can charge customers?', 'Most v1 products launch in 3–4 months with billing switched on. Very focused tools can be faster; the written plan shows the date.'],
  ['Which tech stack do you use?', 'Usually Next.js or React with Node.js and PostgreSQL, Stripe for billing, and hosting on Vercel or AWS. We pick what your team can hire for and maintain.'],
  ['We already have an MVP. Can you take it over?', 'Yes. We start with a code and architecture review, write down the risks, and fix the ones that block growth first.'],
  ['Will we own the code and IP?', 'Yes. Code, accounts and data are in your name from day one, and all IP is assigned to you in the contract.'],
  ['Can you add AI features?', 'Yes. Our AI team builds copilots, search and automation inside SaaS products — one of them cut first-response time by 38%.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function SaasDevelopmentPage() {
  return (
    <SvcPage body="page-dv page-sd">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Development', '/services/development'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — a sample SaaS admin dashboard. */}
      <section className="dv-hero sd-hero">
        <DvCrumb current="SaaS development" />
        <div className="sd-hero__top">
          <h1 data-split="">{'SaaS development that ships.'}<br /><span className="it">Skip the rebuild.</span></h1>
          <div className="sd-hero__side">
            <p className="dv-hero__lead" data-reveal="">Multi-tenant products with sign-up, billing, roles and analytics built in from the first release — so you don’t rewrite everything at customer one hundred.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Plan my v1</DvBtn>
              <DvBtn href="#modules" ghost>What’s included ↓</DvBtn>
            </div>
          </div>
        </div>
        <div className="sd-dash" data-reveal="scale" aria-label="Sample SaaS admin dashboard with illustrative data">
          <aside className="sd-dash__side" aria-hidden="true">
            <span className="sd-dash__ws mono"><i>A</i>acme.yourapp.com ▾</span>
            {['Overview', 'Customers', 'Plans & billing', 'Team & roles', 'Usage', 'Settings'].map((t, i) => <span key={t} className={`sd-dash__nav${i === 0 ? ' is-on' : ''}`}>{t}</span>)}
          </aside>
          <div className="sd-dash__main">
            <div className="sd-dash__hd"><b>Overview</b><span className="sd-dash__sample mono">Sample data</span></div>
            <div className="sd-kpis">
              <div><span className="mono">MRR</span><b>$48.2k</b><em>▲ 6.1%</em></div>
              <div><span className="mono">Workspaces</span><b>312</b><em>▲ 18</em></div>
              <div><span className="mono">Trial → paid</span><b>24%</b><em>▲ 2 pts</em></div>
              <div><span className="mono">Churn</span><b>2.1%</b><em className="dn">▼ 0.4</em></div>
            </div>
            <div className="sd-dash__row">
              <div className="sd-chart">
                <span className="mono">MRR · last 12 months</span>
                <div className="sd-chart__bars" aria-hidden="true">{BARS.map((v, i) => <i key={i} style={{ '--h': `${v}%`, '--i': i }}></i>)}</div>
              </div>
              <div className="sd-plans">
                <span className="mono">Plans</span>
                {[['Starter', 46], ['Pro', 38], ['Team', 16]].map(([p, v]) => <div key={p} className="sd-plan"><span>{p}</span><i><b style={{ width: `${v}%` }}></b></i><em className="mono">{v}%</em></div>)}
              </div>
            </div>
          </div>
        </div>
        <div className="sd-hero__trust"><DvTrust items={['Find us on Clutch', 'Stripe billing built in', 'Fixed price for v1', 'You own the code and IP']} /></div>
      </section>

      <DvNav current="saas-development" />


      <SeoAnswer s={SEO} />

      {/* 01 — Modules: the plumbing every SaaS needs. */}
      <section className="section wrap" id="modules">
        <DvHead n="01" total={T} label="Built in from release one" title={<>{'The plumbing every '}<span className="it">SaaS needs</span></>} lead="These eight modules take most teams months. We build them alongside your core feature, so launch day is also billing day." />
        <div className="sd-mods dv-card">
          {MODULES.map(([t, p, k], i) => (
            <div key={t} className="sd-mod" data-reveal="" style={{ '--d': `${(i % 2) * 0.06}s` }}>
              <span className="sd-mod__sw" aria-hidden="true"><i></i></span>
              <div><b>{t}</b><p>{p}</p></div>
              <code className="mono">{k}</code>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — Stage. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="Where are you now?" title={<>{'Start at '}<span className="it">your stage</span></>} lead="Whether you’re pre-launch or already selling, we pick up from there." />
        <div className="sd-stages">
          {STAGES.map(([w, h, p, t], i) => (
            <div key={h} className="sd-stage dv-card" data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <span className="sd-stage__n mono">Stage {i + 1}</span>
              <span className="sd-stage__w">{w}</span>
              <h3>{h}</h3>
              <p>{p}</p>
              <span className="chip mono">{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Early decisions. */}
      <section className="section wrap">
        <div className="sd-dec">
          <div className="sd-dec__l">
            <DvHead n="03" total={T} label="Architecture" title={<>{'Four choices you only want to '}<span className="it">make once</span></>} />
            <p className="dv-lead">We settle these in the scoping phase and write them down, so every developer — ours or yours — builds the same way.</p>
          </div>
          <ol className="sd-dec__list">
            {DECISIONS.map(([q, a], i) => (
              <li key={q} data-reveal="" style={{ '--d': `${i * 0.06}s` }}><span className="mono">Q{i + 1}</span><b>{q}</b><p>{a}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <DvProof n="04" total={T} title={<>{'Products that '}<span className="it">perform</span></>} lead="Results from SaaS and product builds, each measured against a stated baseline." />

      {/* 05 — Release train. */}
      <section className="section wrap">
        <DvHead n="05" total={T} label="Roadmap" title={<>{'Launch, learn, '}<span className="it">grow</span></>} lead="A fixed price for v1. After launch, a monthly team that ships every two weeks, planned with you sprint by sprint." />
        <div className="sd-train">
          {RELEASES.map(([v, t, p, w, on], i) => (
            <div key={v} className={`sd-ticket${on ? ' is-on' : ''}`} data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <div className="sd-ticket__v"><b>{v}</b><span className="mono">{w}</span></div>
              <div className="sd-ticket__b"><h3>{t}</h3><p>{p}</p></div>
            </div>
          ))}
        </div>
      </section>

      <SeoGuide s={SEO} />

      <DvFaq n="06" total={T} title={<>{'SaaS '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="07" total={T} service="SaaS development" title={<>{'Plan '}<span className="it">your v1</span></>} lead="Tell us who it’s for and what it must do. We’ll reply with questions and a time for your free call."
        extra={['company', 'Company or product name']}
        groups={[
          ['Where are you?', 'stage', 'radio', [['idea', 'Idea', true], ['mvp', 'Have an MVP'], ['live', 'Live with customers']]],
          ['Must-haves', 'needs', 'checkbox', [['billing', 'Billing'], ['sso', 'SSO'], ['ai', 'AI features'], ['mobile', 'Mobile app'], ['api', 'Public API']]],
        ]} cta="Send my brief" />

      <DvSiblings current="saas-development" />

      <CtaBand title={<>{'Launch day can be '}<span className="it">billing day.</span></>} text="Book a free 30-minute call. We’ll map your v1, the modules it needs and a fixed price to launch." cta="Plan my v1" />
      <DvSticky label="Plan my v1" />
    </SvcPage>
  );
}

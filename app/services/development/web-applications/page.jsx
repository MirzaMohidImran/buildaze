import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvCrumb, DvTrust, DvNav, DvProof, DvBrief, DvSiblings, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DEV_SEO } from '@/components/svc/dev/devSeo';

const SEO = DEV_SEO['web-applications'];
export const metadata = seoMeta(SEO);

const T = '07';

const ROLES = [
  { k: 'admin', n: 'Admin', title: 'Today across all locations', rows: [['Bookings', '128'], ['Revenue', '$9.4k'], ['No-shows', '3']], list: ['Approve refund · #4821', 'New staff invite · Sara K.', 'Export monthly report'] },
  { k: 'staff', n: 'Staff', title: 'Your schedule, Tuesday', rows: [['Appointments', '9'], ['Next', '10:30'], ['Free slots', '2']], list: ['10:30 · Consultation · M. Ali', '12:00 · Follow-up · J. Chen', '15:15 · New client · R. Diaz'] },
  { k: 'cust', n: 'Customer', title: 'Hi Maya — welcome back', rows: [['Next visit', 'Thu 14:00'], ['Invoices', '1 due'], ['Messages', '2']], list: ['Reschedule my visit', 'Pay invoice #2093', 'Download my documents'] },
];

const USES = [
  ['Client portals', 'Customers log in to see orders, documents, invoices and messages.', 'portal'],
  ['Booking & scheduling', 'Real-time availability, reminders, payments and calendar sync.', 'booking'],
  ['Operations dashboards', 'Live numbers from every system on one screen, with alerts.', 'dashboard'],
  ['Marketplaces', 'Two-sided platforms with listings, search, payouts and reviews.', 'marketplace'],
  ['B2B ordering', 'Price lists per customer, repeat orders and account approvals.', 'b2b'],
  ['Admin back-offices', 'Manage users, content and data without touching the database.', 'admin'],
];

const TOOLS = ['Stripe', 'Google Calendar', 'HubSpot', 'Xero', 'Slack', 'Twilio', 'Microsoft 365', 'Your database'];

const MATRIX = {
  cols: ['Admin', 'Staff', 'Customer'],
  rows: [
    ['See all bookings', [1, 1, 0]],
    ['See own bookings', [1, 1, 1]],
    ['Change prices', [1, 0, 0]],
    ['Issue refunds', [1, 0, 0]],
    ['Message customers', [1, 1, 0]],
    ['Export reports', [1, 2, 0]],
  ],
};

const STEPS = [
  ['Map the workflow', 'Who does what, in which order, and where it breaks today.', 'Week 1'],
  ['Click through it', 'A prototype of every key screen, tested with real users.', 'Weeks 2–3'],
  ['Build in sprints', 'Working features every two weeks on a private preview.', 'Weeks 3–14'],
  ['Roll out', 'Data imported, people trained, old process switched off.', 'Launch week'],
];

const FAQ = [
  ['What does a web app cost?', 'It depends on the number of roles, screens and integrations. After a free call and a short mapping session you get a written scope with a fixed quote and milestones.'],
  ['How long does it take to build?', 'Most portals and dashboards take 6–16 weeks. We often launch a first module earlier so your team gets value while the rest is built.'],
  ['Can it work on phones?', 'Yes. Every web app is responsive, and we can make it installable on phones as a progressive web app. If you need App Store apps, see our app development service.'],
  ['Can it connect to our existing systems?', 'Usually, yes — through their APIs, webhooks or a database connection. We check every integration in the scoping phase before quoting.'],
  ['How do you keep data secure?', 'Role-based access checked on the server, encrypted connections, audit logs, daily backups and dependency updates. We can work to your security questionnaire.'],
  ['Who hosts it?', 'Your own cloud account (AWS, Google Cloud, Azure or Vercel), so you own the data and the bill. We set it up and can manage it for you.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function WebApplicationsPage() {
  return (
    <SvcPage body="page-dv page-wa">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Development', '/services/development'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — a portal that changes with the selected role (pure CSS). */}
      <section className="dv-hero wa-hero">
        <DvCrumb current="Web apps & dashboards" />
        <div className="dv-hero__grid wa-hero__grid">
          <div className="wa-portal" data-reveal="scale" aria-label="Example portal: choose a role to see what each person sees">
            {ROLES.map((r, i) => <input key={r.k} type="radio" name="wa-role" id={`wa-${r.k}`} defaultChecked={i === 0} className="wa-portal__radio" />)}
            <div className="wa-portal__bar">
              <span className="wa-portal__brand mono"><i></i>yourportal.app</span>
              <div className="wa-portal__roles mono" role="group" aria-label="View as">
                <span>View as</span>
                {ROLES.map((r) => <label key={r.k} htmlFor={`wa-${r.k}`} className={`wa-role wa-role--${r.k}`}>{r.n}</label>)}
              </div>
            </div>
            <div className="wa-portal__views">
              {ROLES.map((r) => (
                <div key={r.k} className={`wa-view wa-view--${r.k}`}>
                  <b className="wa-view__t">{r.title}</b>
                  <div className="wa-view__kpis">{r.rows.map(([l, v]) => <div key={l}><span className="mono">{l}</span><b>{v}</b></div>)}</div>
                  <ul className="wa-view__list">{r.list.map((t) => <li key={t}><span>{t}</span><i aria-hidden="true">→</i></li>)}</ul>
                </div>
              ))}
            </div>
            <span className="wa-portal__note mono">Sample screens · tap a role</span>
          </div>
          <div>
            <h1 data-split="">{'Web app development: one login,'}<br />{'every role '}<span className="it">sorted.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Portals, booking systems and dashboards where customers, staff and admins each see exactly what they need — and nothing they shouldn’t.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a fixed quote</DvBtn>
              <DvBtn href="#uses" ghost>See what we build ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Clickable prototype first', 'Fixed quote after a free call', 'Hosted in your account']} />
          </div>
        </div>
      </section>

      <DvNav current="web-applications" />


      <SeoAnswer s={SEO} />

      {/* 01 — Use cases. */}
      <section className="section wrap" id="uses">
        <DvHead n="01" total={T} label="What we build" title={<>{'Apps behind '}<span className="it">a login</span></>} lead="If your customers or team need to sign in to book, manage or track something, it’s one of these." />
        <div className="wa-uses">
          {USES.map(([t, p, k], i) => (
            <div key={t} className="wa-use" data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <span className="wa-use__k mono">/{k}</span>
              <b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — Integrations hub. */}
      <section className="section wrap">
        <div className="wa-hub">
          <div className="wa-hub__l">
            <DvHead n="02" total={T} label="Integrations" title={<>{'Works with the tools '}<span className="it">you already pay for</span></>} />
            <p className="dv-lead">Payments, calendars, CRM, accounting and messaging connected both ways, so nobody copies data between screens.</p>
          </div>
          <div className="wa-orbit" aria-label={`Connects with ${TOOLS.join(', ')}`}>
            <div className="wa-orbit__c"><b>Your app</b><span className="mono">one source of truth</span></div>
            {TOOLS.map((t, i) => { const a = (Math.PI * 2 * i) / TOOLS.length; return <span key={t} className="wa-orbit__t mono" style={{ left: `${(50 + 50 * Math.sin(a)).toFixed(2)}%`, top: `${(50 - 50 * Math.cos(a)).toFixed(2)}%` }}>{t}</span>; })}
          </div>
        </div>
      </section>

      {/* 03 — Permissions matrix. */}
      <section className="section wrap">
        <DvHead n="03" total={T} label="Roles & permissions" title={<>{'Who sees what, '}<span className="it">decided first</span></>} lead="We map every role and action before building, then enforce it on the server. An example for a booking app:" />
        <div className="wa-matrix dv-card" role="table" aria-label="Example permissions matrix">
          <div className="wa-matrix__r wa-matrix__hd mono" role="row"><span role="columnheader">Action</span>{MATRIX.cols.map((c) => <span key={c} role="columnheader">{c}</span>)}</div>
          {MATRIX.rows.map(([a, v], i) => (
            <div key={a} className="wa-matrix__r" role="row" data-reveal="" style={{ '--d': `${i * 0.04}s` }}>
              <span role="cell">{a}</span>
              {v.map((x, j) => <span key={j} role="cell" className={`wa-m wa-m--${x}`}>{x === 1 ? 'Yes' : x === 2 ? 'Own only' : 'No'}</span>)}
            </div>
          ))}
        </div>
      </section>

      <DvProof n="04" total={T} title={<>{'Tools that '}<span className="it">save hours</span></>} lead="Results from Buildaze builds, each measured against a stated baseline." />

      {/* 05 — Steps. */}
      <section className="section wrap">
        <DvHead n="05" total={T} label="Process" title={<>{'Click it before '}<span className="it">we code it</span></>} lead="You test the screens with your team before development starts, so the build matches how work really happens." />
        <ol className="wa-steps">
          {STEPS.map(([t, p, w], i) => (
            <li key={t} className="dv-card" data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <span className="wa-steps__n">{i + 1}</span>
              <span className="mono">{w}</span>
              <b>{t}</b><p>{p}</p>
            </li>
          ))}
        </ol>
      </section>

      <SeoGuide s={SEO} />

      <DvFaq n="06" total={T} title={<>{'Web app '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="07" total={T} service="Web apps & dashboards" title={<>{'Describe '}<span className="it">your app</span></>} lead="Who logs in, and what do they need to do? A few lines are enough to start."
        groups={[
          ['Type', 'type', 'radio', [['portal', 'Client portal', true], ['booking', 'Booking system'], ['dashboard', 'Dashboard'], ['marketplace', 'Marketplace'], ['other', 'Other']]],
          ['Who logs in?', 'roles', 'checkbox', [['customers', 'Customers'], ['staff', 'Staff'], ['partners', 'Partners'], ['admins', 'Admins']]],
        ]} />

      <DvSiblings current="web-applications" />

      <CtaBand title={<>{'Less copy-paste. '}<span className="it">More done.</span></>} text="Book a free 30-minute call. We’ll map who logs in, what they need and a fixed quote for the first version." cta="Get a fixed quote" />
      <DvSticky />
    </SvcPage>
  );
}

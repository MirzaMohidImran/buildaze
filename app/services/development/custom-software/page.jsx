import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvCrumb, DvTrust, DvNav, DvProof, DvBrief, DvSiblings, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DEV_SEO } from '@/components/svc/dev/devSeo';

const SEO = DEV_SEO['custom-software'];
export const metadata = seoMeta(SEO);

const T = '07';

const SHEET = [
  ['Order', 'Client', 'Status', 'Owner'],
  ['1041', 'Northwind', 'Sent?', 'AK'],
  ['1042', 'Brightline', '#REF!', ''],
  ['1043', 'Northwind', 'Paid', 'AK?'],
  ['1044', 'Copy of…', 'see email', 'JB'],
];
const FLOW = [['Request', 'Form, auto-filled'], ['Approve', 'Right person, notified'], ['Invoice', 'Created in Xero'], ['Done', 'Logged, reported']];

const SIGNS = [
  ['Copy-paste between tools', 'The same data typed into a sheet, an email and the accounting system.'],
  ['One person knows how it works', 'When they’re off, the process stops — or breaks.'],
  ['Errors found too late', 'Wrong prices or missed orders spotted after the customer does.'],
  ['“What’s the status?”', 'Nobody can see where a job is without asking around.'],
  ['No audit trail', 'You can’t tell who changed what, or when.'],
  ['Software that almost fits', 'You pay for three tools and still work around all of them.'],
];

const BUILDS = [
  ['Internal tools & admin panels', 'Excel, Google Sheets'],
  ['Workflow & approvals', 'Email chains, WhatsApp'],
  ['Custom CRM', 'Spreadsheets, sticky notes'],
  ['Inventory & ERP modules', 'Stock sheets, manual counts'],
  ['Reporting & dashboards', 'Monthly copy-paste reports'],
  ['Integrations & automation', 'Re-typing between systems'],
];

const VS = [
  ['Fit to your process', 'You adapt to it', 'Built around it'],
  ['Time to start', 'Days', 'Weeks to a first module'],
  ['Upfront cost', 'Low', 'Higher, fixed-quoted'],
  ['Cost as you grow', 'Rises per user', 'Mostly hosting'],
  ['Ownership', 'Rented', 'Yours: code and data'],
  ['Competitive edge', 'Same as everyone', 'Your way of working'],
];

const ROLL = [
  ['Map', 'We sit with the people who do the work and map every step, exception and handoff.'],
  ['First module', 'The most painful step goes live first, so your team feels the change in weeks.'],
  ['Side by side', 'The new system runs next to the old one until the numbers match.'],
  ['Switch over', 'Data imported, people trained, old spreadsheets archived — not deleted.'],
];

const FAQ = [
  ['How much does custom software cost?', 'It depends on the number of workflows, users and integrations. We start with a short mapping phase, then give you a fixed quote per module, so you can start small and add more later.'],
  ['How long does it take?', 'Most systems take 8–20 weeks. The first module is often live in 4–6 weeks so your team gets value early.'],
  ['Should we buy software instead?', 'Often, yes. If an off-the-shelf tool fits 80% of your process, we’ll tell you on the call. Custom makes sense when your process is your advantage, or tools force too many workarounds.'],
  ['Can it connect to the tools we already use?', 'Usually. Accounting, CRM, email, calendars and most databases have APIs. We confirm each integration before quoting.'],
  ['What happens to our existing data?', 'We clean and import it, run old and new side by side, and keep the original files archived.'],
  ['Who maintains it?', 'We document everything and can hand it to your developers, or look after it on a support plan. The code is yours either way.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function CustomSoftwarePage() {
  return (
    <SvcPage body="page-dv page-cs">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Development', '/services/development'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — spreadsheet chaos becomes a clean workflow. */}
      <section className="dv-hero cs-hero">
        <DvCrumb current="Custom software" />
        <div className="cs-hero__top">
          <div>
            <h1 data-split="">{'Custom software development to retire the'}<br /><span className="it">spreadsheet chaos.</span></h1>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Map my workflow</DvBtn>
              <DvBtn href="#vs" ghost>Build or buy? ↓</DvBtn>
            </div>
          </div>
          <div className="cs-hero__side">
            <p className="dv-hero__lead" data-reveal="">Internal tools, workflow systems, CRMs and ERP modules shaped around how your team already works — so the work moves, and everyone can see where it is.</p>
            <DvTrust items={['Find us on Clutch', 'Fixed quote per module', 'Runs alongside your old process', 'You own the code and data']} />
          </div>
        </div>
        <div className="cs-shift" data-reveal="" aria-label="Before: a messy order spreadsheet. After: a four-step workflow.">
          <div className="cs-sheet" aria-hidden="true">
            <span className="cs-shift__lbl mono">Before · orders_FINAL_v7.xlsx</span>
            <div className="cs-sheet__g">
              {SHEET.map((r, i) => r.map((c, j) => <span key={`${i}-${j}`} className={`${i === 0 ? 'is-h' : ''}${/[?!…]|see/.test(c) ? ' is-bad' : ''}`}>{c}</span>))}
            </div>
          </div>
          <div className="cs-shift__arr" aria-hidden="true"><span>→</span></div>
          <div className="cs-flow" aria-hidden="true">
            <span className="cs-shift__lbl mono">After · one system</span>
            <div className="cs-flow__row">
              {FLOW.map(([t, s], i) => (
                <div key={t} className={`cs-node${i === FLOW.length - 1 ? ' is-end' : ''}`} style={{ '--i': i }}><b>{t}</b><span>{s}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DvNav current="custom-software" />


      <SeoAnswer s={SEO} />

      {/* 01 — Signs. */}
      <section className="section wrap">
        <DvHead n="01" total={T} label="Sound familiar?" title={<>{'Signs you’ve outgrown '}<span className="it">the sheet</span></>} lead="Spreadsheets are great until the business depends on them. If three of these are true, it’s time." />
        <div className="cs-signs">
          {SIGNS.map(([t, p], i) => (
            <div key={t} className="cs-sign dv-card" data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <span className="cs-sign__tape" aria-hidden="true"></span>
              <b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — What we build / what it replaces. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="What we build" title={<>{'What it '}<span className="it">replaces</span></>} lead="Every system starts from a process your team already runs. Here’s what usually goes away." />
        <div className="cs-builds">
          <div className="cs-builds__hd mono"><span>We build</span><span>It replaces</span></div>
          {BUILDS.map(([t, r], i) => (
            <div key={t} className="cs-build" data-reveal="" style={{ '--d': `${i * 0.04}s` }}>
              <span className="cs-build__n mono">{String(i + 1).padStart(2, '0')}</span>
              <b>{t}</b>
              <span className="cs-build__r">{r}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Build vs buy. */}
      <section className="section wrap" id="vs">
        <DvHead n="03" total={T} label="An honest comparison" title={<>{'Build, '}<span className="it">or buy?</span></>} lead="Custom isn’t always the answer. Here’s how we compare them on the call — and we’ll say so if buying is better." />
        <div className="cs-vs dv-card" role="table" aria-label="Off-the-shelf software compared with custom software">
          <div className="cs-vs__r cs-vs__hd" role="row"><span role="columnheader"></span><span role="columnheader" className="mono">Off-the-shelf</span><span role="columnheader" className="mono">Custom, by Buildaze</span></div>
          {VS.map(([k, a, b], i) => (
            <div key={k} className="cs-vs__r" role="row" data-reveal="" style={{ '--d': `${i * 0.04}s` }}>
              <span role="rowheader" className="mono">{k}</span><span role="cell">{a}</span><span role="cell">{b}</span>
            </div>
          ))}
        </div>
      </section>

      <DvProof n="04" total={T} title={<>{'Hours back, '}<span className="it">every week</span></>} lead="Results from Buildaze systems, each measured against a stated baseline."
        items={[
          { v: '−42%', label: 'Manual review time', where: 'Underwriting risk copilot · claims tooling' },
          { v: '−38%', label: 'First-response time', where: 'Support copilot · SaaS support product' },
          { v: '+12%', label: 'Add-to-cart rate', where: 'Catalogue intelligence · product discovery' },
        ]} />

      {/* 05 — Rollout. */}
      <section className="section wrap">
        <div className="cs-roll">
          <div className="cs-roll__l">
            <DvHead n="05" total={T} label="Rollout" title={<>{'Switch over without '}<span className="it">stopping work</span></>} />
            <p className="dv-lead">Your business keeps running the whole time. Nothing is switched off until the new system has proved itself.</p>
          </div>
          <ol className="cs-roll__list">
            {ROLL.map(([t, p], i) => (
              <li key={t} data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
                <span className="cs-roll__dot">{i + 1}</span>
                <div><b>{t}</b><p>{p}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SeoGuide s={SEO} />

      <DvFaq n="06" total={T} title={<>{'Custom software '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="07" total={T} service="Custom software" title={<>{'Map '}<span className="it">your workflow</span></>} lead="Which process hurts most today? Describe it in a few lines and we’ll reply with questions and a time for your free call."
        extra={['team', 'Team size and industry']}
        groups={[
          ['Today it runs on', 'tools', 'checkbox', [['sheets', 'Spreadsheets', true], ['email', 'Email'], ['saas', 'Several SaaS tools'], ['legacy', 'Old software'], ['paper', 'Paper']]],
          ['Most urgent', 'need', 'radio', [['workflow', 'Workflow', true], ['crm', 'CRM'], ['inventory', 'Inventory'], ['reporting', 'Reporting'], ['integration', 'Integration']]],
        ]} cta="Send my workflow" />

      <DvSiblings current="custom-software" />

      <CtaBand title={<>{'One system. '}<span className="it">Zero copy-paste.</span></>} text="Book a free 30-minute call. We’ll pick the process to fix first and send a fixed quote for that module." cta="Map my workflow" />
      <DvSticky label="Map my workflow" />
    </SvcPage>
  );
}

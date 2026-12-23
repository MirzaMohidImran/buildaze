import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvProof, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { AiCrumb, AiNav, AiSiblings, AiModels, aiMeta, aiFaq, AiLd, AiAnswer, AiGuide } from '@/components/svc/ai/AiKit';

export const metadata = aiMeta('ai-workflow-automation');

const T = '08';

const RECIPES = [
  ['Lead intake', 'New form or email lead', 'Reads it, scores fit, finds the company', 'CRM record + Slack alert for hot leads'],
  ['Invoices to accounts', 'Invoice lands in inbox', 'Extracts supplier, totals, VAT', 'Draft bill in Xero or QuickBooks'],
  ['Support triage', 'New ticket', 'Tags topic, urgency and sentiment', 'Routed to the right person, draft reply ready'],
  ['Client onboarding', 'Deal marked won', 'Writes welcome pack from the deal notes', 'Folders, invites, tasks and kickoff booked'],
  ['Weekly reporting', 'Every Monday 8:00', 'Pulls numbers, writes the summary', 'Report in email and Slack'],
  ['Order sync', 'New order in the store', 'Checks address and fraud signals', 'Warehouse, accounting and CRM updated'],
];

const TOOLS = [
  ['No-code platforms', 'n8n · Make · Zapier', 'Fast to build, easy for your team to tweak. Best for most business workflows.', ['Launch in days', 'Visual editing', 'Monthly platform fee']],
  ['Custom code', 'Node.js · Python · queues', 'For high volume, complex logic or strict data rules. Runs in your own cloud.', ['Scales with volume', 'Full control', 'No per-task fees']],
];

const LOG = [
  ['ok', '08:02', 'Trigger · invoice email received'],
  ['ok', '08:02', 'AI · extracted 14 fields (confidence 0.97)'],
  ['warn', '08:03', 'Xero · timeout, retrying in 30s'],
  ['ok', '08:03', 'Xero · draft bill created'],
  ['hold', '08:03', 'Over $5k → sent to Sam for approval'],
];

const FAQ = [
  ['Should we use n8n, Make, Zapier or custom code?', 'It depends on volume, complexity and who will maintain it. We often start on a no-code platform and move heavy workflows to custom code when it pays off. We’ll recommend one after looking at your processes.'],
  ['Where does AI fit into automation?', 'In the steps that used to need a person to read or decide: understanding emails, pulling data out of documents, scoring leads, writing summaries. Rules handle the rest.'],
  ['What happens when something fails?', 'Every workflow has retries, alerts and a clear log. Anything unusual — a big amount, low AI confidence, missing data — waits for a person instead of guessing.'],
  ['How much does automation cost?', 'Simple workflows are small fixed-price projects. Larger systems start with a short mapping session and a fixed quote. Platform fees, if any, are shown upfront.'],
  ['Can our team change the workflows later?', 'Yes. On no-code platforms your team can edit steps directly, and we document every workflow either way.'],
  ['Which apps can you connect?', 'Most tools with an API: CRMs, accounting, helpdesks, ecommerce, spreadsheets, email and chat. We check every integration before quoting.'],
];
const FAQS = aiFaq('ai-workflow-automation', FAQ);

export default function AiWorkflowPage() {
  return (
    <SvcPage body="page-dv page-ai page-wf">
      <AiLd page="ai-workflow-automation" faq={FAQS} />
      {/* HERO — a live workflow graph with an AI step and a branch. */}
      <section className="dv-hero">
        <AiCrumb current="AI & workflow automation" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'AI workflow automation: your tools, '}<span className="it">finally talking.</span></h1>
            <p className="dv-hero__lead" data-reveal="">We connect your CRM, inbox, accounting and spreadsheets so work moves on its own — with AI handling the reading and deciding, and a person stepping in only when it matters.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Map my workflow</DvBtn>
              <DvBtn href="#recipes" ghost>See common automations ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'n8n · Make · Zapier · custom', 'Alerts and approvals built in', 'You own every workflow']} />
          </div>
          <div className="wf-graph" data-reveal="scale" aria-label="Example workflow: new lead, AI qualifies it, then routes it">
            <span className="wf-graph__t mono">Workflow · New lead</span>
            <div className="wf-node wf-node--trig" style={{ '--i': 0 }}><span className="mono">Trigger</span><b>Form submitted</b></div>
            <div className="wf-wire wf-wire--1" aria-hidden="true"><i></i></div>
            <div className="wf-node wf-node--ai" style={{ '--i': 1 }}><span className="mono">AI step</span><b>Read, score, enrich</b><em className="mono">fit score · 86</em></div>
            <div className="wf-split" aria-hidden="true"><i className="l"></i><i className="r"></i></div>
            <div className="wf-row">
              <div className="wf-node" style={{ '--i': 2 }}><span className="mono">If hot</span><b>CRM + Slack alert</b></div>
              <div className="wf-node" style={{ '--i': 3 }}><span className="mono">If not yet</span><b>Nurture email</b></div>
            </div>
            <div className="wf-graph__ft mono"><span>Runs today · 148</span><b>0 errors</b></div>
          </div>
        </div>
      </section>

      <AiNav current="ai-workflow-automation" />


      <AiAnswer page="ai-workflow-automation" />

      {/* 01 — Recipes. */}
      <section className="section wrap" id="recipes">
        <DvHead n="01" total={T} label="Automations we build most" title={<>{'When this happens, '}<span className="it">that happens</span></>} lead="Six workflows almost every business can use. Yours will be shaped around your tools and rules." />
        <div className="wf-recipes">
          {RECIPES.map(([t, w, a, d], i) => (
            <div key={t} className="wf-rec dv-card" data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <b>{t}</b>
              <ol>
                <li><span className="mono">When</span>{w}</li>
                <li className="is-ai"><span className="mono">AI</span>{a}</li>
                <li><span className="mono">Then</span>{d}</li>
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — Tools. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="Right tool for the job" title={<>{'No-code, '}<span className="it">or custom code?</span></>} lead="We build on both and pick per workflow. Many clients run a mix." />
        <div className="wf-tools">
          {TOOLS.map(([t, s, p, li], i) => (
            <div key={t} className={`wf-tool${i === 0 ? ' dv-card' : ' wf-tool--on'}`} data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <span className="mono">{s}</span><h3>{t}</h3><p>{p}</p>
              <ul>{li.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Checks. */}
      <section className="section wrap">
        <div className="wf-checks">
          <div>
            <DvHead n="03" total={T} label="Checks where they matter" title={<>{'Automatic, '}<span className="it">not unsupervised</span></>} />
            <ul className="wf-checks__list">
              <li><b>Retries</b> when an app is slow or down</li>
              <li><b>Approval steps</b> for big amounts or low AI confidence</li>
              <li><b>Alerts</b> in Slack or email when something needs a look</li>
              <li><b>A full log</b> of every run, kept for audits</li>
            </ul>
          </div>
          <div className="wf-log" data-reveal="" aria-label="Example run log">
            <span className="wf-log__hd mono">Run log · invoice-to-xero</span>
            {LOG.map(([k, t, m], i) => (
              <div key={m} className={`wf-log__r is-${k}`} style={{ '--i': i }}>
                <span className="mono">{t}</span><i aria-hidden="true"></i><span>{m}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — Worth automating. */}
      <section className="section wrap">
        <DvHead n="04" total={T} label="Is it worth automating?" title={<>{'Do the maths '}<span className="it">first</span></>} lead="We work this out with you before building, so every automation has a clear payback." />
        <div className="wf-calc dv-card">
          <div className="wf-calc__t"><span className="mono">Minutes per task</span><b>6</b></div>
          <span className="wf-calc__op">×</span>
          <div className="wf-calc__t"><span className="mono">Tasks per week</span><b>400</b></div>
          <span className="wf-calc__op">=</span>
          <div className="wf-calc__t wf-calc__t--on"><span className="mono">Hours back per week</span><b>40</b></div>
          <p className="wf-calc__note mono">Example numbers. That’s a full-time week of copy-paste, every week.</p>
        </div>
      </section>

      <DvProof n="05" total={T} title={<>{'Hours back, '}<span className="it">measured</span></>} lead="Results from Buildaze AI builds, each measured against a stated baseline."
        items={[
          { v: '−42%', label: 'Manual review time', where: 'Underwriting risk copilot · claims tooling' },
          { v: '−38%', label: 'First-response time', where: 'Support copilot · SaaS support product' },
          { v: '+12%', label: 'Add-to-cart rate', where: 'Catalogue intelligence · product discovery' },
        ]} />

      <AiModels n="06" total={T} title={<>{'One workflow, '}<span className="it">then the rest</span></>} />

      <AiGuide page="ai-workflow-automation" />

      <DvFaq n="07" total={T} title={<>{'Automation '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="AI & workflow automation" title={<>{'Map '}<span className="it">your workflow</span></>} lead="Which task do people repeat every day, and which tools does it touch? We’ll reply with an approach and a time for a free call."
        groups={[
          ['Tools involved', 'tools', 'checkbox', [['crm', 'CRM'], ['email', 'Email'], ['accounting', 'Accounting'], ['sheets', 'Spreadsheets'], ['store', 'Online store'], ['helpdesk', 'Helpdesk']]],
          ['Platform', 'platform', 'radio', [['unsure', 'Not sure', true], ['n8n', 'n8n'], ['make', 'Make'], ['zapier', 'Zapier'], ['custom', 'Custom']]],
        ]} cta="Send my workflow" />

      <AiSiblings current="ai-workflow-automation" />

      <CtaBand title={<>{'Less copy-paste. '}<span className="it">More flow.</span></>} text="Book a free 30-minute call. We’ll pick the workflow with the best payback and show how it would run." cta="Map my workflow" />
      <DvSticky label="Map my workflow" />
    </SvcPage>
  );
}

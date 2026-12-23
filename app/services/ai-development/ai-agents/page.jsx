import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvProof, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { AiCrumb, AiNav, AiSiblings, AiModels, aiMeta, aiFaq, AiLd, AiAnswer, AiGuide } from '@/components/svc/ai/AiKit';

export const metadata = aiMeta('ai-agents');

const T = '08';

const RUN = [
  ['plan', 'Plan', 'Find today’s 30 new leads, score them, draft replies for the top 10'],
  ['tool', 'crm.search', '30 leads found · created today'],
  ['tool', 'web.read', 'Company sites checked · size, industry, tech'],
  ['tool', 'score', '10 leads above your fit threshold'],
  ['tool', 'email.draft', '10 personal replies written in your tone'],
];

const TEAMS = [
  ['Sales', ['Research and score new leads', 'Update the CRM after every call', 'Draft follow-ups in your tone']],
  ['Support', ['Triage tickets and pull order data', 'Process returns within your policy', 'Escalate angry or VIP customers']],
  ['Operations', ['Match invoices to purchase orders', 'Reschedule jobs when plans change', 'Chase missing information by email']],
  ['Claims & review', ['Prepare case files for reviewers', 'Flag missing documents and risks', 'Summarise history in one page']],
  ['Marketing', ['Turn reports into weekly summaries', 'Draft briefs from search data', 'Keep product listings up to date']],
  ['Internal', ['Answer IT and HR questions', 'Create accounts and access requests', 'Book rooms, travel and meetings']],
];

const DIAL = [
  ['Suggest', 'The agent recommends. A person decides and acts.', 'New or high-risk tasks'],
  ['Draft', 'The agent prepares the work. A person approves in one click.', 'Emails, refunds, quotes'],
  ['Act within limits', 'The agent acts on its own up to a set amount or rule.', 'Refunds under $50, rebookings'],
  ['Act and report', 'Fully automatic, with a daily log of every action.', 'Data updates, routine lookups'],
];

const TOOLS = ['CRM', 'Email', 'Calendar', 'Slack & Teams', 'Helpdesk', 'Databases', 'Spreadsheets', 'Your APIs', 'Web pages', 'Documents', 'Payments', 'Ecommerce'];

const FAQ = [
  ['What is the difference between a chatbot and an AI agent?', 'A chatbot answers questions. An agent completes tasks: it plans the steps, uses your tools — CRM, email, databases — and reports back, asking for approval where you want it.'],
  ['Can an agent make expensive mistakes?', 'We set limits for every action: what it can touch, how much it can spend or refund, and when it must ask a person. Every step is logged and reversible where possible.'],
  ['How much does an AI agent cost?', 'It depends on how many tools and steps are involved. We start with a fixed-price pilot on one task, measure the time saved, then quote the production build.'],
  ['How long until it’s live?', 'A pilot on one task usually takes 3–6 weeks. Connecting more tools and teams follows in phases.'],
  ['Which frameworks and models do you use?', 'We use proven model APIs (OpenAI, Anthropic, Google) and standard tool-calling, keeping the design simple so it’s easy to test and maintain.'],
  ['Can we see what the agent did?', 'Yes. Every run has a readable log: the plan, each tool call, the result and who approved it.'],
];
const FAQS = aiFaq('ai-agents', FAQ);

export default function AiAgentsPage() {
  return (
    <SvcPage body="page-dv page-ai page-ag">
      <AiLd page="ai-agents" faq={FAQS} />
      {/* HERO — a live agent run that stops for approval. */}
      <section className="dv-hero">
        <AiCrumb current="AI agents" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'AI agents that finish the '}<span className="it">whole task.</span></h1>
            <p className="dv-hero__lead" data-reveal="">AI agents that plan the steps, use your CRM, inbox and databases, and get the job done — stopping for your approval wherever you want a person to decide.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Plan my first agent</DvBtn>
              <DvBtn href="#dial" ghost>How much control do we keep? ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Approval steps built in', 'Every action logged', 'Your data is never used for training']} />
          </div>
          <div className="ag-run" data-reveal="scale" aria-label="Example agent run: qualifying leads, then waiting for approval">
            <div className="ag-run__hd"><span className="mono">Agent run · #2041</span><b className="mono">Running</b></div>
            <div className="ag-run__task"><span className="mono">Task</span>Qualify today’s leads and draft replies</div>
            <ol className="ag-run__steps">
              {RUN.map(([k, t, d], i) => (
                <li key={t} className={`ag-step ag-step--${k}`} style={{ '--i': i }}>
                  <i aria-hidden="true">✓</i>
                  <div><b className={k === 'tool' ? 'mono' : undefined}>{t}</b><span>{d}</span></div>
                </li>
              ))}
              <li className="ag-step ag-step--wait" style={{ '--i': RUN.length }}>
                <i aria-hidden="true"></i>
                <div><b>Waiting for your approval</b><span>Send 10 replies?</span>
                  <span className="ag-step__btns"><em className="is-yes">Approve</em><em>Edit</em></span>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <AiNav current="ai-agents" />


      <AiAnswer page="ai-agents" />

      {/* 01 — Chatbot vs agent. */}
      <section className="section wrap">
        <DvHead n="01" total={T} label="Why an agent" title={<>{'A chatbot answers. '}<span className="it">An agent acts.</span></>} lead="Same question, two very different results. Agents take the next ten steps for you." />
        <div className="ag-vs">
          <div className="ag-vs__c dv-card" data-reveal="">
            <span className="ag-vs__lbl mono">Chatbot</span>
            <div className="ag-bubble ag-bubble--u">Can you reschedule the Smith job to Friday?</div>
            <div className="ag-bubble">To reschedule, open the calendar, find the job and change the date. Then let the crew and customer know.</div>
            <p className="ag-vs__res mono">Result · you still do the work</p>
          </div>
          <div className="ag-vs__c ag-vs__c--on" data-reveal="" style={{ '--d': '.08s' }}>
            <span className="ag-vs__lbl mono">AI agent</span>
            <div className="ag-bubble ag-bubble--u">Can you reschedule the Smith job to Friday?</div>
            <ul className="ag-acts mono">
              <li>✓ Calendar · moved to Fri 9:00</li>
              <li>✓ Crew · Ali and Ben notified</li>
              <li>✓ Customer · confirmation sent</li>
              <li>✓ CRM · job notes updated</li>
            </ul>
            <p className="ag-vs__res mono">Result · done in 40 seconds</p>
          </div>
        </div>
        <p className="ag-note mono">Illustrative example.</p>
      </section>

      {/* 02 — Use cases by team. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="Where agents help" title={<>{'Pick a team, '}<span className="it">pick a task</span></>} lead="The best first agent takes a task people repeat every day, with clear rules and tools it can reach." />
        <div className="ag-teams">
          {TEAMS.map(([t, li], i) => (
            <div key={t} className="ag-team dv-card" data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <div className="ag-team__hd"><b>{t}</b><span className="mono">{String(i + 1).padStart(2, '0')}</span></div>
              <ul>{li.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Autonomy dial. */}
      <section className="section wrap" id="dial">
        <DvHead n="03" total={T} label="Guardrails" title={<>{'You set how much '}<span className="it">it can do alone</span></>} lead="Each task gets its own level. Most agents start at “Draft” and earn more freedom as accuracy is proven." />
        <div className="ag-dial">
          <div className="ag-dial__bar" aria-hidden="true"><i></i></div>
          {DIAL.map(([t, p, e], i) => (
            <div key={t} className={`ag-dial__s${i === 1 ? ' is-on' : ''}`} data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <span className="ag-dial__n mono">Level {i + 1}</span>
              <b>{t}</b><p>{p}</p><span className="chip mono">{e}</span>
            </div>
          ))}
        </div>
        <div className="ag-guards mono">
          {['Spending and refund limits', 'Read-only by default', 'Full action log', 'One-click undo where possible', 'Human handover on low confidence'].map((g) => <span key={g}>{g}</span>)}
        </div>
      </section>

      {/* 04 — Tools. */}
      <section className="section wrap">
        <div className="ag-tools">
          <div>
            <DvHead n="04" total={T} label="Connected" title={<>{'Tools your agent '}<span className="it">can use</span></>} />
            <p className="dv-lead">We connect only what the task needs, with the least access possible — and add more as you trust it.</p>
          </div>
          <div className="ag-tools__grid">
            {TOOLS.map((t, i) => <span key={t} className="ag-tool mono" data-reveal="" style={{ '--d': `${(i % 4) * 0.04}s` }}><i aria-hidden="true">{'{ }'}</i>{t}</span>)}
          </div>
        </div>
      </section>

      <DvProof n="05" total={T} title={<>{'Agents that '}<span className="it">gave time back</span></>} lead="Results from Buildaze AI builds, each measured against a stated baseline."
        items={[
          { v: '−42%', label: 'Manual review time', where: 'Underwriting risk copilot · claims tooling' },
          { v: '−38%', label: 'First-response time', where: 'Support copilot · SaaS support product' },
          { v: '+12%', label: 'Add-to-cart rate', where: 'Catalogue intelligence · product discovery' },
        ]} />

      <AiModels n="06" total={T} title={<>{'One task first, '}<span className="it">then more</span></>} />

      <AiGuide page="ai-agents" />

      <DvFaq n="07" total={T} title={<>{'AI agent '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="AI agents" title={<>{'Plan your '}<span className="it">first agent</span></>} lead="Describe one task your team repeats every day. We’ll reply with how an agent could handle it and a time for a free call."
        groups={[
          ['Team', 'team', 'radio', [['sales', 'Sales', true], ['support', 'Support'], ['ops', 'Operations'], ['finance', 'Finance'], ['other', 'Other']]],
          ['Tools involved', 'tools', 'checkbox', [['crm', 'CRM'], ['email', 'Email'], ['sheets', 'Spreadsheets'], ['helpdesk', 'Helpdesk'], ['db', 'Database']]],
        ]} cta="Send my task" />

      <AiSiblings current="ai-agents" />

      <CtaBand title={<>{'Give the busywork '}<span className="it">to an agent.</span></>} text="Book a free 30-minute call. We’ll pick one task, set the guardrails and show how we’d measure the time saved." cta="Plan my first agent" />
      <DvSticky label="Plan my agent" />
    </SvcPage>
  );
}

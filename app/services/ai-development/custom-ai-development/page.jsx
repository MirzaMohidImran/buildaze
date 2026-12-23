import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvProof, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { AiCrumb, AiNav, AiSiblings, AiModels, aiMeta, aiFaq, AiLd, AiAnswer, AiGuide } from '@/components/svc/ai/AiKit';

export const metadata = aiMeta('custom-ai-development');

const T = '08';

const DOCS = [['Underwriting guide v4.pdf', '§3.2', 92], ['Claims policy 2026.docx', 'p. 11', 87], ['Case notes · #8812', 'note 4', 74]];

const BUILDS = [
  ['Knowledge assistants', 'Answers from thousands of pages, with sources', 'Policies, manuals, research'],
  ['Document Q&A', 'Ask questions across contracts, reports and files', 'Legal, finance, compliance'],
  ['Classification', 'Sort tickets, leads, claims or emails automatically', 'Support, sales, ops'],
  ['Scoring & risk', 'Flag the cases a person should look at first', 'Insurance, lending, fraud'],
  ['Domain-tuned models', 'A model that writes and labels like your experts', 'High-volume, specialised tasks'],
  ['Private LLMs', 'Open-source models running inside your own cloud', 'Strict data rules'],
];

const PIPE = [
  ['Ingest', 'Docs, databases, tickets'],
  ['Index', 'Split, embed, tag access'],
  ['Retrieve', 'Find the right passages'],
  ['Generate', 'Answer only from them'],
  ['Evaluate', 'Score on your test set'],
  ['Monitor', 'Log, review, improve'],
];

const EVAL = [
  ['Max cover for a 2-car household?', 'Section 3.2 limits', 'Cites §3.2, correct limit', 1],
  ['Is flood damage covered in zone C?', 'Excluded, rider needed', 'Excluded, mentions rider', 1],
  ['Who approves claims over $20k?', 'Senior adjuster', 'Says “manager”, no source', 0],
  ['Deadline to report a theft?', '30 days', '30 days, cites p. 11', 1],
];

const DEPLOY = [
  ['Managed API', 'Enterprise model APIs with no training on your data. Fastest to launch.', 2, 'Most projects'],
  ['Your cloud', 'Models and data inside your AWS, Azure or Google Cloud account.', 3, 'Regulated data'],
  ['Fully private', 'Open-source models on your own servers. Nothing leaves your network.', 4, 'Strictest rules'],
];

const FAQ = [
  ['What is RAG, in plain words?', 'Retrieval-augmented generation: before answering, the AI looks up the most relevant passages in your documents and answers only from them, showing its sources. It’s the most reliable way to use AI on your own knowledge.'],
  ['Do you train a model from scratch?', 'Rarely. Most problems are solved better and cheaper by combining strong existing models with your data. We fine-tune or train only when tests show it beats that approach.'],
  ['How do you measure accuracy?', 'We build a test set from your real questions with correct answers agreed by your experts, then score every version against it. You see the pass rate before launch.'],
  ['Can it respect who is allowed to see what?', 'Yes. Access rules are stored with every document, so people only get answers from content they’re allowed to read.'],
  ['How much does custom AI cost?', 'It depends on data volume, accuracy targets and where it runs. A fixed-price pilot on a slice of your data comes first, then a quote for production.'],
  ['What if our data is messy?', 'Most is. Cleaning and structuring it is part of the project, and the assessment tells you upfront how much work that is.'],
];
const FAQS = aiFaq('custom-ai-development', FAQ);

export default function CustomAiPage() {
  return (
    <SvcPage body="page-dv page-ai page-ca">
      <AiLd page="custom-ai-development" faq={FAQS} />
      {/* HERO — question → retrieved passages → grounded answer. */}
      <section className="dv-hero">
        <AiCrumb current="Custom AI development" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'Custom AI development that knows '}<span className="it">your business.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Custom AI built on your own documents and data — knowledge assistants, classification and private models that answer with sources and are tested for accuracy before launch.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Discuss my use case</DvBtn>
              <DvBtn href="#eval" ghost>How we prove accuracy ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', '−42% manual review time', 'Answers with sources', 'Can run in your own cloud']} />
          </div>
          <div className="ca-rag" data-reveal="scale" aria-label="Example: a question answered from retrieved documents">
            <div className="ca-rag__q"><span className="mono">Question</span>Does policy B cover water damage from a burst pipe?</div>
            <div className="ca-rag__docs">
              <span className="ca-rag__lbl mono">Retrieved from your documents</span>
              {DOCS.map(([f, s, v], i) => (
                <div key={f} className="ca-doc" style={{ '--i': i, '--v': `${v}%` }}>
                  <span className="ca-doc__f">{f}<em className="mono">{s}</em></span>
                  <span className="ca-doc__bar" aria-hidden="true"><i></i></span>
                  <b className="mono">{v}%</b>
                </div>
              ))}
            </div>
            <div className="ca-rag__a">
              <span className="mono">Answer</span>
              <p>Yes, if the pipe burst suddenly. Gradual leaks are excluded. <sup>[1]</sup> Claims must be reported within 30 days. <sup>[2]</sup></p>
            </div>
            <div className="ca-rag__ev mono"><span>Grounded in sources</span><b>✓ Passes test</b></div>
          </div>
        </div>
      </section>

      <AiNav current="custom-ai-development" />


      <AiAnswer page="custom-ai-development" />

      {/* 01 — What we build. */}
      <section className="section wrap">
        <DvHead n="01" total={T} label="What we build" title={<>{'Six kinds of '}<span className="it">custom AI</span></>} lead="Each one starts from a real job your team does today, and a way to measure if AI does it well." />
        <div className="ca-builds">
          <div className="ca-builds__hd mono"><span></span><span>What it does</span><span>Good for</span></div>
          {BUILDS.map(([t, p, g], i) => (
            <div key={t} className="ca-build" data-reveal="" style={{ '--d': `${i * 0.04}s` }}>
              <b>{t}</b><p>{p}</p><span className="chip mono">{g}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — Pipeline. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="Under the hood" title={<>{'How your data becomes '}<span className="it">answers</span></>} lead="Six stages, each tested on its own, so when something is off we know exactly where to fix it." />
        <ol className="ca-pipe">
          <span className="ca-pipe__ln" aria-hidden="true"><i></i></span>
          {PIPE.map(([t, p], i) => (
            <li key={t} data-reveal="" style={{ '--d': `${i * 0.07}s` }}>
              <span className="ca-pipe__n mono">{String(i + 1).padStart(2, '0')}</span>
              <b>{t}</b><p>{p}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 03 — Evaluation. */}
      <section className="section wrap" id="eval">
        <DvHead n="03" total={T} label="Evaluation" title={<>{'Accuracy, proven '}<span className="it">before launch</span></>} lead="Your experts write the questions and correct answers. Every version of the AI is scored against them — failures included." />
        <div className="ca-eval dv-card" role="table" aria-label="Sample evaluation results">
          <div className="ca-eval__r ca-eval__hd mono" role="row"><span role="columnheader">Test question</span><span role="columnheader">Expected</span><span role="columnheader">AI answer</span><span role="columnheader">Result</span></div>
          {EVAL.map(([q, e, a, ok], i) => (
            <div key={q} className="ca-eval__r" role="row" data-reveal="" style={{ '--d': `${i * 0.05}s` }}>
              <span role="cell">{q}</span><span role="cell">{e}</span><span role="cell">{a}</span>
              <span role="cell" className={`ca-eval__res mono${ok ? ' is-ok' : ' is-no'}`}>{ok ? 'Pass' : 'Fail → fix'}</span>
            </div>
          ))}
          <div className="ca-eval__ft mono"><span>Sample results, not client data</span><span>Launch only above the pass rate you agree</span></div>
        </div>
      </section>

      {/* 04 — Deployment. */}
      <section className="section wrap">
        <DvHead n="04" total={T} label="Where it runs" title={<>{'As private as '}<span className="it">you need</span></>} lead="Pick the setup that matches your data rules. We can start on one and move to another later." />
        <div className="ca-dep">
          {DEPLOY.map(([t, p, lvl, tag], i) => (
            <div key={t} className={`ca-dep__c dv-card${i === 1 ? ' is-on' : ''}`} data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <span className="ca-dep__tag mono">{tag}</span>
              <h3>{t}</h3><p>{p}</p>
              <div className="ca-dep__lvl" aria-label={`Privacy level ${lvl} of 4`}>{[1, 2, 3, 4].map((x) => <i key={x} className={x <= lvl ? 'on' : undefined}></i>)}<span className="mono">Privacy</span></div>
            </div>
          ))}
        </div>
      </section>

      <DvProof n="05" total={T} title={<>{'Data in, '}<span className="it">hours back</span></>} lead="Results from Buildaze AI builds, each measured against a stated baseline."
        items={[
          { v: '−42%', label: 'Manual review time', where: 'Underwriting risk copilot · claims tooling' },
          { v: '−38%', label: 'First-response time', where: 'Support copilot · SaaS support product' },
          { v: '+12%', label: 'Add-to-cart rate', where: 'Catalogue intelligence · product discovery' },
        ]} />

      <AiModels n="06" total={T} title={<>{'Prove it on '}<span className="it">a slice first</span></>} />

      <AiGuide page="custom-ai-development" />

      <DvFaq n="07" total={T} title={<>{'Custom AI '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="Custom AI development" title={<>{'Discuss '}<span className="it">your use case</span></>} lead="What should the AI know or decide, and where does that knowledge live today? We’ll reply with an approach and a time for a free call."
        groups={[
          ['Goal', 'goal', 'radio', [['answers', 'Answers from docs', true], ['classify', 'Classify / sort'], ['score', 'Score / flag'], ['other', 'Other']]],
          ['Data rules', 'privacy', 'radio', [['standard', 'Standard', true], ['cloud', 'Must stay in our cloud'], ['onprem', 'Fully private']]],
        ]} />

      <AiSiblings current="custom-ai-development" />

      <CtaBand title={<>{'Your knowledge, '}<span className="it">on tap.</span></>} text="Book a free 30-minute call. We’ll look at your data, pick a slice for a pilot and agree how we’ll measure accuracy." cta="Discuss my use case" />
      <DvSticky label="Discuss my use case" />
    </SvcPage>
  );
}

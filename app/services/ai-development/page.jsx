import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvProof, DvBrief, DvSticky, DvFaq, DvOther } from '@/components/svc/dev/DevKit';
import { AI_SERVICES, aiHref, AiCrumb, AiSafe, AiModels, aiMeta, aiFaq, AiLd, AiAnswer, AiGuide } from '@/components/svc/ai/AiKit';

export const metadata = aiMeta('hub');

const T = '08';

const ROUTES = [
  ['Website chat', '“Where is my order #4821?”', '❝', 'AI chatbot'],
  ['Inbox · 240 PDFs', 'Extract totals from this month’s invoices', '▤', 'Document AI'],
  ['CRM', 'Research this lead and draft a reply', '◎', 'AI agent'],
  ['Store search', '“Linen shirt for a beach wedding”', '◍', 'Ecommerce AI'],
  ['Phone · 21:40', 'Missed call, wants to book Thursday', '◖', 'Voice agent'],
];

const YES = ['The same questions or tasks come up every day', 'The answer lives in your documents, data or tools', 'Mistakes can be checked or caught by a person', 'You can measure time saved or sales gained'];
const NO = ['Every case is unique and needs expert judgment', 'There’s no data or written process yet', 'A simple form or rule would do the job'];

const STAIRS = [
  ['Assess', 'Pick the use case with the clearest return. Check the data.', '1–2 weeks'],
  ['Prototype', 'A working version on your real data — not a demo.', '2–4 weeks'],
  ['Evaluate', 'Measure accuracy on your own test set. Fix, then measure again.', 'Until it passes'],
  ['Launch & improve', 'Live with monitoring, human review and weekly tuning.', 'Ongoing'],
];

const FAQ = [
  ['How much does an AI project cost?', 'It depends on the use case, data and integrations. Most clients start with a short assessment or a pilot on their own data, each with a fixed price, so you see results before committing to a full build.'],
  ['Is our data safe?', 'We use enterprise model APIs that don’t train on your data, keep access role-based, and can host everything in your own cloud account. We can sign an NDA and follow your security requirements.'],
  ['How accurate will it be?', 'We build a test set from your real questions or documents and report the pass rate before launch. Anything below the agreed bar doesn’t go live, and sensitive cases go to a person.'],
  ['Which AI models do you use?', 'Whichever fits the job — OpenAI, Anthropic, Google or open-source models. We design it so the model can be swapped later without a rebuild.'],
  ['Will AI replace our team?', 'Our builds take the repetitive part of the work, so people spend time on the cases that need them. In one project, manual review time dropped by 42%.'],
  ['Do we own what you build?', 'Yes. Code, prompts, test sets and data stay yours, in accounts in your name.'],
];
const FAQS = aiFaq('hub', FAQ);

export default function AiPage() {
  return (
    <SvcPage body="page-dv page-ai page-ai-hub">
      <AiLd page="hub" faq={FAQS} />
      {/* HERO — the router: every request goes to the AI built for it. */}
      <section className="dv-hero">
        <AiCrumb />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'AI development'}<br />{'that '}<span className="it">pays.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Agents, chatbots, voice and document AI built on your own data and tools — tested before launch, watched after it, with a person in the loop where it matters.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Book a free AI assessment</DvBtn>
              <DvBtn href="#wants" ghost>What can AI do for us? ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', '−42% manual review on a recent build', 'Your data is never used for training', 'Human handover built in']} />
          </div>
          <div className="ai-con" data-reveal="scale" aria-label="Example: incoming requests routed to the right AI">
            <div className="ai-con__bar mono"><span>Incoming work</span><b>Routing live</b></div>
            <div className="ai-con__body">
              {ROUTES.map(([src, q, ic, a], i) => (
                <div key={a} className="ai-route" style={{ '--i': i }}>
                  <div className="ai-route__q"><small>{src}</small>{q}</div>
                  <div className="ai-route__ln" aria-hidden="true"><i></i></div>
                  <div className="ai-route__a"><span aria-hidden="true">{ic}</span>{a}</div>
                </div>
              ))}
            </div>
            <div className="ai-con__foot mono"><span>Sensitive requests</span><b>→ handed to a person</b></div>
          </div>
        </div>
      </section>

      <AiAnswer page="hub" />

      {/* 01 — Router by intent. */}
      <section className="section wrap" id="wants">
        <DvHead n="01" total={T} label="Start from the job" title={<>{'What do you '}<span className="it">want AI to do?</span></>} lead="Pick the sentence that sounds like you. Each opens the service built for it." />
        <div className="ai-wants">
          {AI_SERVICES.map((s, i) => (
            <a key={s.slug} className="ai-want" href={aiHref(s)} data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <span className="ai-want__i" aria-hidden="true">{s.icon}</span>
              <span className="ai-want__q">{s.want.charAt(0).toLowerCase() + s.want.slice(1)}</span>
              <span className="ai-want__s"><span>{s.name}</span><span aria-hidden="true">→</span></span>
            </a>
          ))}
        </div>
      </section>

      {/* 02 — Honest fit. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="Is AI right for this?" title={<>{'When AI pays off, '}<span className="it">and when it doesn’t</span></>} lead="We’ll tell you on the first call if ordinary software or a simple rule is the better answer." />
        <div className="ai-fit">
          <div className="ai-fit__c ai-fit__c--yes" data-reveal=""><h3>Good fit</h3><ul>{YES.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div className="ai-fit__c ai-fit__c--no" data-reveal="" style={{ '--d': '.08s' }}><h3>Not yet</h3><ul>{NO.map((t) => <li key={t}>{t}</li>)}</ul><p>In these cases we’ll suggest a simpler fix — often a custom tool from our development team.</p></div>
        </div>
      </section>

      <AiSafe n="03" total={T} />

      <DvProof n="04" total={T} title={<>{'AI that '}<span className="it">moved a number</span></>} lead="Results from Buildaze AI builds, each measured against a stated baseline." />

      {/* 05 — Process staircase. */}
      <section className="section wrap">
        <DvHead n="05" total={T} label="Process" title={<>{'From idea to '}<span className="it">production</span></>} lead="Each step raises confidence before the next one costs more. Nothing goes live until it passes your test set." />
        <div className="ai-stairs">
          {STAIRS.map(([t, p, c], i) => (
            <div key={t} className="ai-stair" data-reveal="" style={{ '--i': i, '--d': `${i * 0.08}s` }}>
              <span className="ai-stair__n">{String(i + 1).padStart(2, '0')}</span>
              <b>{t}</b><p>{p}</p><span className="chip">{c}</span>
            </div>
          ))}
        </div>
        <div className="ai-stairs__base"></div>
      </section>

      <AiModels n="06" total={T} />

      <AiGuide page="hub" />

      <DvFaq n="07" total={T} title={<>{'AI '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="AI development" title={<>{'Book a free '}<span className="it">AI assessment</span></>} lead="Tell us the task you want AI to handle. We’ll reply with first ideas and a time for a 30-minute call."
        groups={[
          ['Interested in', 'interest', 'checkbox', [['agent', 'AI agent'], ['chatbot', 'Chatbot'], ['voice', 'Voice'], ['docs', 'Documents'], ['automation', 'Automation'], ['ecommerce', 'Ecommerce'], ['unsure', 'Not sure yet', true]]],
          ['Data lives in', 'data', 'checkbox', [['docs', 'Docs & PDFs'], ['crm', 'CRM'], ['db', 'Database'], ['store', 'Online store'], ['email', 'Email']]],
        ]} cta="Book my assessment" />

      <DvOther exclude="/services/ai-development" />

      <CtaBand title={<>{'Less busywork. '}<span className="it">Same team.</span></>} text="Book a free 30-minute AI assessment. We’ll pick the use case with the clearest return and show you how we’d test it." cta="Book a free assessment" />
      <DvSticky label="Free AI assessment" />
    </SvcPage>
  );
}

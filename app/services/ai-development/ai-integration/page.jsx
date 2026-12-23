import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvProof, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { AiCrumb, AiNav, AiSiblings, AiModels, AiSafe, aiMeta, aiFaq, AiLd, AiAnswer, AiGuide } from '@/components/svc/ai/AiKit';

export const metadata = aiMeta('ai-integration');

const T = '08';

const FEATS = [
  ['Search in plain English', '“invoices over $5k from March”', 'Finds the right records without filters'],
  ['Summaries', '42-message thread → 3 lines', 'Catch up on tickets, calls and documents'],
  ['Drafted replies', 'Reply ready in your tone', 'Staff edit and send instead of typing'],
  ['Auto-tagging', 'Ticket → “Billing · urgent”', 'Routes and sorts work on arrival'],
  ['Recommendations', '“Customers also needed…”', 'Next best product, article or action'],
  ['Ask your data', '“Which plan churns most?”', 'Answers and charts from your own database'],
];

const LAYER = ['Prompts & instructions', 'Retrieval from your data', 'Guardrails & permissions', 'Logs & evaluation'];
const STACK = ['React', 'Next.js', 'Vue', 'Node.js', 'Python', 'Laravel', 'Rails', '.NET', 'WordPress', 'Shopify', 'iOS & Android'];

const COST = [
  ['Right model per task', 'Small, fast models for tagging; larger ones only where quality needs it.', 72],
  ['Caching', 'Repeated questions are answered from cache, not paid for twice.', 48],
  ['Usage limits', 'Per user and per plan, so one account can’t run up the bill.', 60],
  ['Cost dashboard', 'See spend per feature and per customer, every day.', 85],
];

const FAQ = [
  ['Do we have to rebuild our app?', 'No. We add an AI layer next to your existing code and connect it through your API or backend. Most features ship without touching the rest of the product.'],
  ['Which AI models will you use?', 'The one that fits each feature — OpenAI, Anthropic, Google or open-source. The design keeps models swappable, so you’re not locked into one provider.'],
  ['What will it cost to run?', 'Running cost depends on usage. We estimate it during the pilot, then keep it low with the right model per task, caching and usage limits.'],
  ['Is our customers’ data safe?', 'Data goes only to enterprise model APIs that don’t train on it, permissions are checked on every request, and sensitive fields can be masked before anything leaves your system.'],
  ['How long does an AI feature take?', 'A first feature in an existing product usually takes 3–6 weeks including testing. More features follow in sprints.'],
  ['Can you work with our developers?', 'Yes. We often work inside a client’s repo alongside their team, with code reviews and handover docs.'],
];
const FAQS = aiFaq('ai-integration', FAQ);

export default function AiIntegrationPage() {
  return (
    <SvcPage body="page-dv page-ai page-ig">
      <AiLd page="ai-integration" faq={FAQS} />
      {/* HERO — an existing app with an AI copilot panel. */}
      <section className="dv-hero">
        <AiCrumb current="AI integration" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'AI integration for the app '}<span className="it">you already have.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Copilots, smart search, summaries and drafted replies — built into your existing web app, SaaS product or website, without a rebuild.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Plan my AI feature</DvBtn>
              <DvBtn href="#features" ghost>See AI features ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', '−38% first response with a support copilot', 'No rebuild needed', 'Models you can swap']} />
          </div>
          <div className="ig-app" data-reveal="scale" aria-label="Example: a helpdesk app with an AI copilot panel">
            <div className="ig-app__bar"><i></i><i></i><i></i><span className="mono">yourapp.com/tickets/4821</span></div>
            <div className="ig-app__body">
              <div className="ig-app__main" aria-hidden="true">
                <b>Delivery arrived damaged</b>
                <span className="ig-app__meta mono">Maya R. · 3 messages · 2h ago</span>
                <p></p><p></p><p className="s"></p>
                <p></p><p className="s"></p>
              </div>
              <aside className="ig-pilot">
                <span className="ig-pilot__hd mono"><i></i>Copilot</span>
                <div className="ig-pilot__c" style={{ '--i': 0 }}><span className="mono">Summary</span>Box crushed in transit. Wants replacement, not refund. 2nd contact.</div>
                <div className="ig-pilot__c" style={{ '--i': 1 }}><span className="mono">Suggested reply</span>Sorry, Maya — a replacement ships today by express, no need to return the damaged one.</div>
                <div className="ig-pilot__c ig-pilot__c--tags" style={{ '--i': 2 }}><span className="mono">Tags</span><em>Shipping</em><em>Replacement</em><em className="o">Priority</em></div>
                <span className="ig-pilot__btn" style={{ '--i': 3 }}>Insert reply</span>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <AiNav current="ai-integration" />


      <AiAnswer page="ai-integration" />

      {/* 01 — Features. */}
      <section className="section wrap" id="features">
        <DvHead n="01" total={T} label="AI features users notice" title={<>{'Small features, '}<span className="it">big time savings</span></>} lead="These fit into most products in weeks. We pick the one your users will feel first." />
        <div className="ig-feats">
          {FEATS.map(([t, ex, p], i) => (
            <div key={t} className="ig-feat dv-card" data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <span className="ig-feat__n mono">{String(i + 1).padStart(2, '0')}</span>
              <b>{t}</b>
              <code className="mono">{ex}</code>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — Architecture. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="How it plugs in" title={<>{'An AI layer, '}<span className="it">not a rewrite</span></>} lead="Your app talks to one AI layer we build and own the tests for. Behind it, models can change without touching your product." />
        <div className="ig-arch">
          <div className="ig-arch__b dv-card" data-reveal=""><span className="mono">Your product</span><b>Web app, SaaS or site</b><p>Existing UI, users and database stay as they are.</p></div>
          <div className="ig-arch__ln" aria-hidden="true"><i></i></div>
          <div className="ig-arch__b ig-arch__b--on" data-reveal="" style={{ '--d': '.08s' }}><span className="mono">AI layer · by Buildaze</span><b>Your AI engine</b><ul>{LAYER.map((l) => <li key={l}>{l}</li>)}</ul></div>
          <div className="ig-arch__ln" aria-hidden="true"><i></i></div>
          <div className="ig-arch__b dv-card" data-reveal="" style={{ '--d': '.16s' }}><span className="mono">Models</span><b>Swappable</b><div className="ig-arch__m mono"><span>OpenAI</span><span>Anthropic</span><span>Google</span><span>Open-source</span></div></div>
        </div>
        <div className="ig-stack mono"><span className="ig-stack__t">Works with</span>{STACK.map((s) => <span key={s} className="chip">{s}</span>)}</div>
      </section>

      {/* 03 — Cost control. */}
      <section className="section wrap">
        <div className="ig-cost">
          <div>
            <DvHead n="03" total={T} label="Running costs" title={<>{'AI that doesn’t '}<span className="it">eat your margin</span></>} />
            <p className="dv-lead">Every AI request costs money. We design for it from day one, so the feature stays profitable as usage grows.</p>
          </div>
          <div className="ig-cost__list">
            {COST.map(([t, p, v], i) => (
              <div key={t} className="ig-cost__r" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
                <div><b>{t}</b><p>{p}</p></div>
                <span className="ig-meter" style={{ '--v': `${v}%` }} aria-hidden="true"><i></i></span>
              </div>
            ))}
            <p className="ig-cost__note mono">Meters are illustrative.</p>
          </div>
        </div>
      </section>

      <AiSafe n="04" total={T} />

      <DvProof n="05" total={T} title={<>{'A copilot that '}<span className="it">paid off</span></>} lead="A support copilot inside a SaaS product cut first-response time by 38%. More results from Buildaze AI builds:" />

      <AiModels n="06" total={T} title={<>{'One feature, '}<span className="it">then the next</span></>} />

      <AiGuide page="ai-integration" />

      <DvFaq n="07" total={T} title={<>{'AI integration '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="AI integration" title={<>{'Plan your '}<span className="it">AI feature</span></>} lead="Tell us about your product and the feature you have in mind. We’ll reply with an approach and a time for a free call."
        extra={['product', 'Product URL (if public)']}
        groups={[
          ['Product type', 'type', 'radio', [['saas', 'SaaS product', true], ['webapp', 'Internal app'], ['site', 'Website'], ['mobile', 'Mobile app']]],
          ['Feature', 'feature', 'checkbox', [['search', 'Smart search'], ['summary', 'Summaries'], ['reply', 'Drafted replies'], ['data', 'Ask your data'], ['unsure', 'Not sure yet']]],
        ]} />

      <AiSiblings current="ai-integration" />

      <CtaBand title={<>{'Your product, '}<span className="it">smarter.</span></>} text="Book a free 30-minute call. We’ll pick the AI feature your users will notice first and estimate build and running costs." cta="Plan my AI feature" />
      <DvSticky label="Plan my AI feature" />
    </SvcPage>
  );
}

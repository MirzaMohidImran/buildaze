import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvProof, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { AiCrumb, AiNav, AiSiblings, AiModels, aiMeta, aiFaq, AiLd, AiAnswer, AiGuide } from '@/components/svc/ai/AiKit';

export const metadata = aiMeta('ai-chatbots');

const T = '08';

const CHANNELS = [
  ['Website', 'A chat widget that matches your brand and knows every page.', '◐'],
  ['WhatsApp', 'Answer and update orders where customers already message you.', '◑'],
  ['Instagram & Messenger', 'Reply to DMs about products, prices and stock.', '◒'],
  ['Slack & Teams', 'An internal assistant for policies, IT and how-tos.', '◓'],
  ['Inside your app', 'Help and onboarding right where users get stuck.', '◔'],
];

const SOURCES = [['PDF', 'Policies & manuals'], ['WEB', 'Help center & FAQs'], ['SHOP', 'Product catalogue'], ['DOC', 'Google Drive & Notion'], ['CRM', 'Order & account data']];

const ASK = {
  cust: ['Do you deliver to Leeds on Saturdays?', 'Which size should I order?', 'Can I change my booking to 3pm?', 'Is this jacket waterproof?'],
  team: ['How many leave days do I have left?', 'What’s our refund policy for B2B?', 'Where is the latest pitch deck?', 'How do I reset a customer’s 2FA?'],
};

const HAND = [
  ['Answers', 'Most questions answered in seconds, with links to the source.', 'bot'],
  ['Spots the limit', 'Low confidence, sensitive topic, or an angry customer.', 'flag'],
  ['Hands over', 'A person gets the chat plus a short summary — no repeating.', 'human'],
];

const FAQ = [
  ['How is this different from an old-style chatbot?', 'Old chatbots follow fixed scripts. Ours understand free text, answer from your own documents and data, cite their sources and can take actions like checking an order.'],
  ['Will it make things up?', 'It only answers from your approved content. When it isn’t sure, it says so and hands over. We test it on your real questions before launch and track accuracy after.'],
  ['How much does an AI chatbot cost?', 'It depends on channels, data sources and actions. We start with a fixed-price pilot on your content, so you can see real answers before a full rollout.'],
  ['How long does it take?', 'A website chatbot on your existing content can be live in 3–6 weeks. More channels and actions are added in phases.'],
  ['Does it work in other languages?', 'Yes. Modern models handle most major languages. We test the languages your customers use.'],
  ['How does it stay up to date?', 'It reads from your sources on a schedule, so when you update a policy or product, the answers update too.'],
];
const FAQS = aiFaq('ai-chatbots', FAQ);

export default function AiChatbotsPage() {
  return (
    <SvcPage body="page-dv page-ai page-cb">
      <AiLd page="ai-chatbots" faq={FAQS} />
      {/* HERO — a chat that cites its sources. */}
      <section className="dv-hero">
        <AiCrumb current="AI chatbots" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'AI chatbots that answer from '}<span className="it">your own content.</span></h1>
            <p className="dv-hero__lead" data-reveal="">AI chatbots for your website, WhatsApp and Slack that answer from your documents and data, show where each answer came from, and hand over to a person when it matters.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a chatbot pilot</DvBtn>
              <DvBtn href="#knowledge" ghost>How it learns your business ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', '−38% first-response time', 'Answers cite their sources', 'Human handover built in']} />
          </div>
          <div className="cb-chat" data-reveal="scale" aria-label="Example chat: an answer with sources, then an action">
            <div className="cb-chat__hd">
              <span className="cb-chat__av" aria-hidden="true">b</span>
              <div><b>Help assistant</b><span className="mono">Usually replies instantly</span></div>
              <span className="cb-chat__ch mono">Website · WhatsApp · Slack</span>
            </div>
            <div className="cb-chat__body">
              <div className="cb-msg cb-msg--u" style={{ '--i': 0 }}>Can I return shoes I’ve worn once?</div>
              <div className="cb-msg" style={{ '--i': 1 }}>
                Yes — unworn or lightly worn shoes can be returned within 30 days if the soles are clean. Return shipping is free.
                <span className="cb-src mono"><b>Sources</b><em>Returns policy · §2</em><em>Shipping FAQ</em></span>
              </div>
              <div className="cb-msg cb-msg--u" style={{ '--i': 2 }}>Great, start a return for order #4821</div>
              <div className="cb-msg cb-msg--act mono" style={{ '--i': 3 }}>✓ Return created · label sent to your email</div>
              <div className="cb-typing" style={{ '--i': 4 }} aria-hidden="true"><i></i><i></i><i></i></div>
            </div>
            <div className="cb-chat__in"><span>Ask anything…</span><i aria-hidden="true">↑</i></div>
          </div>
        </div>
      </section>

      <AiNav current="ai-chatbots" />


      <AiAnswer page="ai-chatbots" />

      {/* 01 — Channels. */}
      <section className="section wrap">
        <DvHead n="01" total={T} label="Where it lives" title={<>{'One brain, '}<span className="it">every channel</span></>} lead="Build it once. The same assistant answers on your site, in messaging apps and inside your team’s tools." />
        <div className="cb-ch">
          {CHANNELS.map(([t, p, g], i) => (
            <div key={t} className="cb-ch__c dv-card" data-reveal="" style={{ '--d': `${i * 0.05}s` }}>
              <span className="cb-ch__g" aria-hidden="true">{g}</span>
              <b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — Knowledge base (RAG). */}
      <section className="section wrap" id="knowledge">
        <div className="cb-kb">
          <div className="cb-kb__flow" aria-hidden="true">
            <div className="cb-kb__src">{SOURCES.map(([k, t], i) => <span key={k} style={{ '--i': i }}><b className="mono">{k}</b>{t}</span>)}</div>
            <div className="cb-kb__pipe"><i></i><i></i><i></i></div>
            <div className="cb-kb__idx"><span className="mono">Knowledge index</span><b>Your business, searchable</b><em className="mono">Synced daily</em></div>
          </div>
          <div>
            <DvHead n="02" total={T} label="Knowledge-base chatbot" title={<>{'Learns from what '}<span className="it">you already have</span></>} />
            <ul className="cb-kb__list">
              <li><b>No retraining needed.</b> It searches your documents for each question, then answers from what it finds.</li>
              <li><b>Every answer shows its source,</b> so customers and staff can check it.</li>
              <li><b>Private by default.</b> Staff-only content stays behind login, and your data never trains public models.</li>
              <li><b>Always current.</b> Update a policy or product and the answers follow.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 03 — Customer vs internal. */}
      <section className="section wrap">
        <DvHead n="03" total={T} label="Two kinds of assistant" title={<>{'For customers, '}<span className="it">or for your team</span></>} lead="Real questions each one handles every day. Most businesses start with one and add the other." />
        <div className="cb-two">
          <div className="cb-two__c dv-card" data-reveal="">
            <span className="mono">Customer assistant</span><h3>Fewer tickets, faster replies</h3>
            <div className="cb-two__q">{ASK.cust.map((q) => <span key={q}>{q}</span>)}</div>
          </div>
          <div className="cb-two__c dv-card" data-reveal="" style={{ '--d': '.08s' }}>
            <span className="mono">Internal assistant</span><h3>Answers without asking around</h3>
            <div className="cb-two__q">{ASK.team.map((q) => <span key={q}>{q}</span>)}</div>
          </div>
        </div>
      </section>

      {/* 04 — Handover. */}
      <section className="section wrap">
        <DvHead n="04" total={T} label="Knows when to stop" title={<>{'Hands over '}<span className="it">before it hurts</span></>} lead="Refunds, complaints and anything unclear go to a person — with the whole conversation and a summary attached." />
        <div className="cb-hand">
          {HAND.map(([t, p, k], i) => (
            <div key={t} className={`cb-hand__s cb-hand__s--${k}`} data-reveal="" style={{ '--d': `${i * 0.1}s` }}>
              <span className="cb-hand__n mono">{String(i + 1).padStart(2, '0')}</span>
              <b>{t}</b><p>{p}</p>
            </div>
          ))}
          <div className="cb-hand__card" data-reveal="" style={{ '--d': '.3s' }}>
            <span className="mono">Handover summary → helpdesk</span>
            <p><b>Customer:</b> Maya R. · order #4821<br /><b>Wants:</b> refund for damaged item<br /><b>Mood:</b> frustrated · 2nd contact<br /><b>Bot did:</b> checked order, shared policy</p>
          </div>
        </div>
      </section>

      <DvProof n="05" total={T} title={<>{'Faster answers, '}<span className="it">measured</span></>} lead="Results from Buildaze AI builds, each measured against a stated baseline." />

      <AiModels n="06" total={T} title={<>{'See real answers '}<span className="it">first</span></>} lead="The pilot runs on your own content, so you judge real answers — not a demo — before rolling out." />

      <AiGuide page="ai-chatbots" />

      <DvFaq n="07" total={T} title={<>{'Chatbot '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="AI chatbots" title={<>{'Get a '}<span className="it">chatbot pilot</span></>} lead="Tell us who it should help and where your answers live today. We’ll reply with ideas and a time for a free call."
        groups={[
          ['For', 'audience', 'radio', [['customers', 'Customers', true], ['team', 'Our team'], ['both', 'Both']]],
          ['Channels', 'channels', 'checkbox', [['web', 'Website', true], ['whatsapp', 'WhatsApp'], ['social', 'Instagram'], ['slack', 'Slack / Teams'], ['app', 'In-app']]],
        ]} cta="Send my brief" />

      <AiSiblings current="ai-chatbots" />

      <CtaBand title={<>{'Answer every question, '}<span className="it">day or night.</span></>} text="Book a free 30-minute call. We’ll look at your top questions and show how a chatbot would answer them." cta="Get a chatbot pilot" />
      <DvSticky label="Chatbot pilot" />
    </SvcPage>
  );
}

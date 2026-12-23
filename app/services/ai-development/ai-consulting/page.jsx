import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvProof, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { AiCrumb, AiNav, AiSiblings, AiModels, aiMeta, aiFaq, AiLd, AiAnswer, AiGuide } from '@/components/svc/ai/AiKit';

export const metadata = aiMeta('ai-consulting');

const T = '08';

// [label, x = effort (0–100, left = low), y = impact (0–100, bottom = low), quick win?]
const DOTS = [
  ['Support chatbot', 20, 74, true],
  ['Invoice extraction', 30, 61, true],
  ['Lead scoring', 34, 86, true],
  ['Sales call notes', 18, 40],
  ['Demand forecasting', 78, 80],
  ['Custom model', 86, 52],
  ['Chat on old wiki', 62, 22],
];

const WHO = [
  ['“The board wants an AI plan.”', 'You need a clear, realistic plan with costs and returns — not a slide of buzzwords.'],
  ['“We tried tools. Nothing stuck.”', 'Licences bought, little used. We find the few use cases that will actually save time.'],
  ['“Everyone uses ChatGPT, no rules.”', 'Your team is already using AI. You need guidelines, safe tools and training.'],
];

const REPORT = [
  ['Opportunity map', 'Every idea scored on impact and effort'],
  ['Return estimates', 'Time or money saved per use case, with assumptions'],
  ['Data readiness', 'What data you have, where it lives, what’s missing'],
  ['Build, buy or skip', 'An honest call for each use case'],
  ['90-day roadmap', 'What to do first, who owns it, what it costs'],
  ['AI usage policy', 'Simple rules for your team, ready to share'],
];

const WEEKS = [
  ['Day 1–2', 'Interviews', 'We talk to the people who do the work, not just leadership.'],
  ['Day 3–5', 'Map & measure', 'Processes mapped, time spent and data sources noted.'],
  ['Week 2', 'Score & plan', 'Use cases scored, returns estimated, roadmap drafted.'],
  ['Final day', 'Present', 'Walk-through with your team and a clear first step.'],
];

const TRAIN = [
  ['Team workshops', 'Hands-on sessions on using AI tools well and safely in daily work.'],
  ['Prompt libraries', 'Ready-made prompts for your common tasks, tested on your examples.'],
  ['Tool selection', 'Which AI tools to buy, which to avoid, and how to roll them out.'],
];

const FAQ = [
  ['What does an AI assessment cost?', 'It’s a fixed-price engagement, usually 1–2 weeks depending on the size of the business. You get the price before we start.'],
  ['Do we have to build with you afterwards?', 'No. The roadmap is yours. Many clients build the first use case with us because we already know their processes, but you can hand it to anyone.'],
  ['Do you only recommend AI?', 'No. If a simple automation, a better process or off-the-shelf software solves it, we say so. That’s often the best value.'],
  ['Who needs to be involved from our side?', 'A sponsor who can make decisions, plus 30–60 minutes each with the people who do the work in the areas we look at.'],
  ['Can you help with AI policy and compliance?', 'Yes. We write a practical AI usage policy and flag data and privacy questions. For formal legal advice we work alongside your lawyers.'],
  ['Is this only for large companies?', 'No. Smaller businesses often see the fastest returns because one good automation changes a lot.'],
];
const FAQS = aiFaq('ai-consulting', FAQ);

export default function AiConsultingPage() {
  return (
    <SvcPage body="page-dv page-ai page-co">
      <AiLd page="ai-consulting" faq={FAQS} />
      {/* HERO — the opportunity matrix. */}
      <section className="dv-hero">
        <AiCrumb current="AI consulting" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'AI consulting: know where AI pays, '}<span className="it">before you spend.</span></h1>
            <p className="dv-hero__lead" data-reveal="">A short, fixed-price assessment that finds the AI use cases worth doing, estimates the return, checks your data and gives you a 90-day plan — from a team that also builds it.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Book an AI assessment</DvBtn>
              <DvBtn href="#report" ghost>What you get ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Fixed price, 1–2 weeks', 'Honest “don’t use AI” calls', 'We also build it']} />
          </div>
          <div className="co-matrix" data-reveal="scale" aria-label="Example opportunity matrix: impact against effort">
            <div className="co-matrix__hd mono"><span>Opportunity map</span><span>Sample</span></div>
            <div className="co-matrix__plot">
              <span className="co-q co-q--win mono">Quick wins</span>
              <span className="co-q co-q--big mono">Big bets</span>
              <span className="co-q co-q--fill mono">Nice to have</span>
              <span className="co-q co-q--skip mono">Skip</span>
              {DOTS.map(([l, x, y, w], i) => (
                <span key={l} className={`co-dot${w ? ' is-win' : ''}`} style={{ left: `${x}%`, bottom: `${y}%`, '--i': i }}><i></i><em>{l}</em></span>
              ))}
              <span className="co-ax co-ax--y mono">Impact ↑</span>
              <span className="co-ax co-ax--x mono">Effort →</span>
            </div>
          </div>
        </div>
      </section>

      <AiNav current="ai-consulting" />


      <AiAnswer page="ai-consulting" />

      {/* 01 — Who it's for. */}
      <section className="section wrap">
        <DvHead n="01" total={T} label="Sound familiar?" title={<>{'Three reasons teams '}<span className="it">call us</span></>} lead="Whichever one fits, the goal is the same: a few AI projects that clearly pay off, and nothing wasted on the rest." />
        <div className="co-who">
          {WHO.map(([q, p], i) => (
            <div key={q} className="co-who__c dv-card" data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <b>{q}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — The report. */}
      <section className="section wrap" id="report">
        <div className="co-rep">
          <div className="co-rep__doc" aria-hidden="true">
            <div className="co-rep__pg co-rep__pg--3"></div>
            <div className="co-rep__pg co-rep__pg--2"></div>
            <div className="co-rep__pg co-rep__pg--1">
              <span className="mono">Buildaze · AI assessment</span>
              <b>AI roadmap</b>
              <em>Your company · 2026</em>
              <i></i><i></i><i className="s"></i>
              <span className="co-rep__chip mono">3 quick wins found</span>
            </div>
          </div>
          <div>
            <DvHead n="02" total={T} label="What you get" title={<>{'A plan you can '}<span className="it">act on Monday</span></>} />
            <ol className="co-rep__list">
              {REPORT.map(([t, p], i) => (
                <li key={t} data-reveal="" style={{ '--d': `${i * 0.05}s` }}><span className="mono">{String(i + 1).padStart(2, '0')}</span><div><b>{t}</b><p>{p}</p></div></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 03 — Two weeks. */}
      <section className="section wrap">
        <DvHead n="03" total={T} label="How it runs" title={<>{'Two weeks, '}<span className="it">start to plan</span></>} lead="Short enough to keep momentum, long enough to talk to the people who do the work." />
        <div className="co-weeks">
          <span className="co-weeks__ln" aria-hidden="true"><i></i></span>
          {WEEKS.map(([w, t, p], i) => (
            <div key={t} className="co-week" data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <span className="co-week__dot" aria-hidden="true"></span>
              <span className="mono">{w}</span><b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 04 — Team enablement. */}
      <section className="section wrap">
        <DvHead n="04" total={T} label="Your team & AI" title={<>{'Get everyone using AI '}<span className="it">safely</span></>} lead="Optional add-ons for teams already experimenting with AI tools." />
        <div className="co-train">
          {TRAIN.map(([t, p], i) => (
            <div key={t} className="co-train__c dv-card" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
              <span className="co-train__n">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <DvProof n="05" total={T} title={<>{'Where our roadmaps '}<span className="it">led</span></>} lead="Results from Buildaze AI builds, each measured against a stated baseline." />

      <AiModels n="06" total={T} title={<>{'Roadmap first, '}<span className="it">then build</span></>} lead="The assessment is step one. Every step after it is optional, and ends with a clear go or no-go." />

      <AiGuide page="ai-consulting" />

      <DvFaq n="07" total={T} title={<>{'AI consulting '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="AI consulting" title={<>{'Book an '}<span className="it">AI assessment</span></>} lead="Tell us about your business and where you think AI could help. We’ll reply with a proposal and a time for a free call."
        extra={['company', 'Company and team size']}
        groups={[
          ['Main goal', 'goal', 'radio', [['plan', 'An AI plan', true], ['savings', 'Save team time'], ['revenue', 'Grow revenue'], ['policy', 'AI policy & training']]],
          ['Areas', 'areas', 'checkbox', [['support', 'Support'], ['sales', 'Sales'], ['ops', 'Operations'], ['finance', 'Finance'], ['marketing', 'Marketing']]],
        ]} cta="Request a proposal" />

      <AiSiblings current="ai-consulting" />

      <CtaBand title={<>{'Spend on AI '}<span className="it">that pays.</span></>} text="Book a free 30-minute call. We’ll scope a fixed-price assessment around the areas that matter most to you." cta="Book an AI assessment" />
      <DvSticky label="AI assessment" />
    </SvcPage>
  );
}

import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvCrumb, DvTrust, DvNav, DvProof, DvBrief, DvSiblings, DvSticky, DvFaq, dvHref } from '@/components/svc/dev/DevKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DEV_SEO } from '@/components/svc/dev/devSeo';

const SEO = DEV_SEO['mvp-development'];
export const metadata = seoMeta(SEO);

const T = '07';

const TRACK = [
  [1, 'Scope', 'One user, one problem, one path'],
  [2, 'Prototype', 'Clickable flows, tested with 5 users'],
  [4, 'Build', 'Weekly releases on a live preview'],
  [7, 'Beta', 'First real users, feedback loop on'],
  [10, 'Launch', 'Live, measured, ready to learn'],
];

const IN = ['Sign-up with email or Google', 'The one core workflow, start to finish', 'Payments, if charging is part of the test', 'Basic admin to see users and data', 'Analytics on the 3 numbers that matter', 'Onboarding email and help page'];
const OUT = ['Team accounts and permissions', 'Native mobile apps', 'Integrations nobody has asked for yet', 'Custom reports and exports', 'Dark mode, themes, settings pages', 'Anything a spreadsheet can do for now'];

const KIT = [
  ['Clickable prototype', 'Tested with real users before code is written.'],
  ['The working product', 'Live on your domain, built on a stack that can grow.'],
  ['Analytics dashboard', 'Activation, retention and conversion from day one.'],
  ['Launch checklist', 'Waitlist, app listing or outreach plan, ready to go.'],
  ['Learning report', 'What users did, what to build next, what to drop.'],
];

const LOOP = [
  ['Build', 'Ship the smallest version that tests the riskiest assumption.'],
  ['Measure', 'Track sign-ups, activation and repeat use — not page views.'],
  ['Learn', 'Decide with data: double down, change course or stop.'],
];

const FORK = [
  ['Keep going', 'Users come back and pay. We turn the MVP into a full product.', dvHref('saas-development'), 'Scale with SaaS development'],
  ['Change course', 'Some parts work, some don’t. We rework the core flow and test again.', '#brief', 'Plan the next test'],
  ['Stop early', 'The data says no. You’ve spent weeks, not a year, finding out.', '#faq', 'How we keep cost low'],
];

const FAQ = [
  ['How much does an MVP cost?', 'It depends on the core workflow and what has to be real versus faked. After a free call and a short scoping phase you get a fixed price for the whole MVP, so the budget is set before we start.'],
  ['How fast can you launch?', 'Most MVPs launch in 6–12 weeks. We set the date in the written plan and protect it by cutting scope, not quality.'],
  ['Will we have to rebuild it later?', 'Not if it works. We use the same production stack we use for full products, so the MVP becomes version one rather than a throwaway.'],
  ['Can you build a no-code MVP?', 'Yes, when it is the faster way to learn. We’ll tell you on the call if Webflow, Bubble or a simple tool will test your idea for less.'],
  ['Do you help find the first users?', 'We set up the waitlist, onboarding and analytics, and help plan launch outreach. Our marketing team can run ads or SEO if needed.'],
  ['What do you need from us?', 'A decision-maker who can answer questions within a day, access to a few target users, and about an hour a week for reviews.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function MvpDevelopmentPage() {
  return (
    <SvcPage body="page-dv page-mv">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Development', '/services/development'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — centred promise + the launch track. */}
      <section className="dv-hero mv-hero">
        <DvCrumb current="MVP development" />
        <div className="mv-hero__c">
          <span className="mv-hero__pill mono" data-reveal="">Typical launch · 6–12 weeks</span>
          <h1 data-split="">{'MVP development: real users, real data.'}<br /><span className="it">Weeks, not months.</span></h1>
          <p className="dv-hero__lead" data-reveal="">We build the smallest version of your product that real people can use — and set up the numbers that tell you if it’s working.</p>
          <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
            <DvBtn href="#brief">Scope my MVP</DvBtn>
            <DvBtn href="#scope" ghost>What goes into v1? ↓</DvBtn>
          </div>
        </div>
        <div className="mv-track" data-reveal="" aria-label="Example MVP timeline from week 1 to launch in week 10">
          <div className="mv-track__line" aria-hidden="true"><i></i></div>
          {TRACK.map(([w, t, p], i) => (
            <div key={t} className={`mv-track__s${i === TRACK.length - 1 ? ' is-end' : ''}`} style={{ '--x': `${(i / (TRACK.length - 1)) * 100}%`, '--i': i }}>
              <span className="mv-track__dot" aria-hidden="true"></span>
              <span className="mono">Week {w}</span>
              <b>{t}</b>
              <p>{p}</p>
            </div>
          ))}
        </div>
        <div className="mv-hero__trust"><DvTrust items={['Find us on Clutch', 'Fixed price for the MVP', 'Production-grade code', 'You own the code and IP']} /></div>
      </section>

      <DvNav current="mvp-development" />


      <SeoAnswer s={SEO} />

      {/* 01 — Scope cut. */}
      <section className="section wrap" id="scope">
        <DvHead n="01" total={T} label="The hard part is what to leave out" title={<>{'In v1, '}<span className="it">or later?</span></>} lead="An example cut for a typical product. In the scoping phase we make this list with you, feature by feature." />
        <div className="mv-cut">
          <div className="mv-cut__col mv-cut__col--in dv-card">
            <span className="mv-cut__h mono"><b>In v1</b>Needed to test the idea</span>
            <ul>{IN.map((t, i) => <li key={t} data-reveal="" style={{ '--d': `${i * 0.04}s` }}>{t}</li>)}</ul>
          </div>
          <div className="mv-cut__mid" aria-hidden="true"><span>✂</span></div>
          <div className="mv-cut__col mv-cut__col--out dv-card">
            <span className="mv-cut__h mono"><b>Later</b>Build when users ask</span>
            <ul>{OUT.map((t, i) => <li key={t} data-reveal="" style={{ '--d': `${i * 0.04}s` }}>{t}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* 02 — Launch kit. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="What you get" title={<>{'Five things on '}<span className="it">launch day</span></>} lead="Not just code. Everything you need to put it in front of users and learn from them." />
        <div className="mv-kit">
          {KIT.map(([t, p], i) => (
            <div key={t} className="mv-kit__c dv-card" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
              <span className="mv-kit__n">{String(i + 1).padStart(2, '0')}</span>
              <b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Build / measure / learn loop. */}
      <section className="section wrap">
        <div className="mv-loop">
          <div className="mv-loop__l">
            <DvHead n="03" total={T} label="Built to learn" title={<>{'Every release answers '}<span className="it">a question</span></>} />
            <ol className="mv-loop__list">
              {LOOP.map(([t, p], i) => <li key={t} data-reveal="" style={{ '--d': `${i * 0.08}s` }}><b>{t}</b><p>{p}</p></li>)}
            </ol>
          </div>
          <div className="mv-ring" aria-hidden="true">
            <div className="mv-ring__c"><span className="mono">Riskiest assumption</span><b>“People will pay for this.”</b></div>
            {LOOP.map(([t], i) => <span key={t} className={`mv-ring__n mv-ring__n--${i}`}>{t}</span>)}
          </div>
        </div>
      </section>

      <DvProof n="04" total={T} title={<>{'Proof from '}<span className="it">shipped products</span></>} lead="Results from Buildaze builds, each measured against a stated baseline." />

      {/* 05 — After the MVP. */}
      <section className="section wrap">
        <DvHead n="05" total={T} label="After launch" title={<>{'Three honest '}<span className="it">outcomes</span></>} lead="An MVP is a test. Whatever the result, you’ll know what to do next — and we’ll tell you straight." />
        <div className="mv-fork">
          {FORK.map(([t, p, h, l], i) => (
            <a key={t} href={h} className={`mv-fork__c dv-card${i === 0 ? ' is-on' : ''}`} data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
              <span className="mv-fork__n mono">Outcome {String.fromCharCode(65 + i)}</span>
              <h3>{t}</h3><p>{p}</p>
              <span className="mv-fork__go mono">{l} →</span>
            </a>
          ))}
        </div>
      </section>

      <SeoGuide s={SEO} />

      <DvFaq n="06" total={T} title={<>{'MVP '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="07" total={T} service="MVP development" title={<>{'Scope '}<span className="it">your MVP</span></>} lead="Describe the idea in a few lines. We’ll reply with the questions that shape v1 and a time for your free call."
        groups={[
          ['Where is the idea?', 'stage', 'radio', [['idea', 'Just an idea', true], ['research', 'Talked to users'], ['design', 'Have designs'], ['code', 'Have some code']]],
          ['Launch on', 'platform', 'radio', [['web', 'Web', true], ['mobile', 'Mobile'], ['both', 'Both'], ['unsure', 'Not sure']]],
        ]} cta="Send my idea" />

      <DvSiblings current="mvp-development" />

      <CtaBand title={<>{'Find out in weeks, '}<span className="it">not a year.</span></>} text="Book a free 30-minute call. We’ll help you pick the riskiest assumption and the smallest product that tests it." cta="Scope my MVP" />
      <DvSticky label="Scope my MVP" />
    </SvcPage>
  );
}

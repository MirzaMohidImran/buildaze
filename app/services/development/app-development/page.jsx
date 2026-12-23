import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvCrumb, DvTrust, DvNav, DvProof, DvBrief, DvSiblings, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DEV_SEO } from '@/components/svc/dev/devSeo';

const SEO = DEV_SEO['app-development'];
export const metadata = seoMeta(SEO);

const T = '07';

const PIPE = [
  ['Commit', 'main · #218', 'ok'],
  ['Tests', '214 passed', 'ok'],
  ['iOS build', 'TestFlight', 'ok'],
  ['Android build', 'Internal track', 'ok'],
  ['Store review', 'Submitted', 'run'],
];

const PICK = [
  ['You need iOS and Android at the same time, on one budget', 'React Native or Flutter', 'One codebase, two stores. Our default for most products.'],
  ['Your team already writes React for the web', 'React Native', 'Share logic and people between web and mobile.'],
  ['You want pixel-perfect custom UI and smooth animation', 'Flutter', 'Its own rendering engine, identical on every device.'],
  ['You rely on the newest device features, AR or heavy graphics', 'Native (Swift / Kotlin)', 'Full access to each platform, at the cost of two codebases.'],
];

const FEATS = [
  ['Push notifications', 'Reminders and updates that bring people back.', 'lg'],
  ['Works offline', 'Data syncs when the signal returns.', ''],
  ['Apple Pay & Google Pay', 'One-tap checkout and subscriptions.', ''],
  ['Maps & location', 'Live tracking, geofences and directions.', ''],
  ['Camera & scanning', 'Photos, barcodes, documents and ID checks.', ''],
  ['Face ID & fingerprint', 'Fast, secure sign-in.', ''],
  ['Chat & real-time', 'Messages and live updates without refresh.', ''],
];

const STORE = [
  ['Accounts', 'Apple and Google developer accounts in your company name.'],
  ['Listing', 'Store copy, screenshots and preview video that convert.'],
  ['Privacy', 'Data safety forms and privacy labels filled correctly.'],
  ['Review', 'Submission, reviewer notes and fixes if anything is flagged.'],
  ['Release', 'Staged rollout, crash monitoring and a release-day plan.'],
];

const CARE = [
  ['Yearly OS updates', 'iOS and Android change every year. We test and update before release day.'],
  ['Crash & performance monitoring', 'We see issues before your reviews do.'],
  ['Analytics', 'Know which screens people use and where they drop off.'],
  ['New features', 'Planned in sprints, released through the stores.'],
];

const FAQ = [
  ['How much does an app cost?', 'It depends on screens, features, back-end and integrations. After a free call and a short scoping phase you get a fixed quote and milestones for the first release.'],
  ['How long does it take to build an app?', 'Most first releases take 3–6 months including design, back-end and store approval. A focused MVP can be quicker.'],
  ['Do you publish to the App Store and Google Play?', 'Yes. We prepare listings, privacy forms and builds, submit for review and handle any feedback from Apple or Google.'],
  ['Do we need a back-end too?', 'Most apps do, for accounts, data and notifications. We build it alongside the app, or connect to your existing systems.'],
  ['Can you take over an existing app?', 'Yes. We start with a code review and a test build, then fix what’s risky before adding features.'],
  ['Will we own the app and the store accounts?', 'Yes. Code, store listings and developer accounts are in your company’s name.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function AppDevelopmentPage() {
  return (
    <SvcPage body="page-dv page-ad">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Development', '/services/development'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — phone + live build pipeline. */}
      <section className="dv-hero ad-hero">
        <DvCrumb current="App development" />
        <div className="ad-hero__grid">
          <div className="ad-hero__copy">
            <h1 data-split="">{'Mobile apps people keep on their '}<span className="it">home screen.</span></h1>
            <p className="dv-hero__lead" data-reveal="">iOS and Android apps — designed, built, tested on real devices and published to both stores. One team from first sketch to five-star review.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a fixed quote</DvBtn>
              <DvBtn href="#pick" ghost>Native or cross-platform? ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'iOS + Android', 'Store submission included', 'You own the app']} />
          </div>
          <div className="ad-stage" aria-label="Illustration of an app and its build pipeline">
            <div className="ad-phone" data-reveal="scale" aria-hidden="true">
              <span className="ad-phone__notch"></span>
              <div className="ad-phone__scr">
                <div className="ad-app__top"><span className="mono">9:41</span><span className="mono">●●●</span></div>
                <span className="ad-app__hi">Good morning, Sam</span>
                <div className="ad-app__card"><span className="mono">Today</span><b>3 of 5</b><i><em style={{ width: '60%' }}></em></i></div>
                <div className="ad-app__row"><span></span><span></span></div>
                <div className="ad-app__list"><span></span><span></span><span></span></div>
                <div className="ad-app__tab"><i className="is-on"></i><i></i><i></i><i></i></div>
              </div>
              <span className="ad-push mono"><b>●</b>Your order is on the way</span>
            </div>
            <ol className="ad-pipe" data-reveal="" style={{ '--d': '.2s' }}>
              <li className="ad-pipe__hd mono">Release 1.4.0 — pipeline</li>
              {PIPE.map(([t, s, st], i) => (
                <li key={t} className={`ad-pipe__s is-${st}`} style={{ '--i': i }}><i aria-hidden="true">{st === 'ok' ? '✓' : ''}</i><b>{t}</b><span className="mono">{s}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <DvNav current="app-development" />


      <SeoAnswer s={SEO} />

      {/* 01 — Pick a technology. */}
      <section className="section wrap" id="pick">
        <DvHead n="01" total={T} label="Pick the right approach" title={<>{'Native or '}<span className="it">cross-platform?</span></>} lead="Find the line that sounds like you. We confirm the choice on the call, based on your features, team and budget." />
        <div className="ad-pick">
          {PICK.map(([q, a, why], i) => (
            <div key={q} className="ad-pick__r" data-reveal="" style={{ '--d': `${i * 0.05}s` }}>
              <span className="ad-pick__if mono">If</span>
              <span className="ad-pick__q">{q}</span>
              <span className="ad-pick__a"><b>{a}</b><span>{why}</span></span>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — Feature bento. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="Features we build often" title={<>{'Everything a phone '}<span className="it">can do</span></>} lead="These come up in most app projects. We’ve built each of them before, so they’re planned, not guessed." />
        <div className="ad-bento">
          {FEATS.map(([t, p, s], i) => (
            <div key={t} className={`ad-feat dv-card${s ? ` ad-feat--${s}` : ''}`} data-reveal="" style={{ '--d': `${(i % 4) * 0.05}s` }}>
              <span className="ad-feat__n mono">{String(i + 1).padStart(2, '0')}</span>
              <b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Store launch. */}
      <section className="section wrap">
        <DvHead n="03" total={T} label="App Store & Google Play" title={<>{'We handle the '}<span className="it">stores, too</span></>} lead="Approval is where many apps stall. We prepare every step so review is a formality." />
        <ol className="ad-store">
          {STORE.map(([t, p], i) => (
            <li key={t} data-reveal="" style={{ '--d': `${i * 0.07}s` }}>
              <span className="ad-store__dot">{i === STORE.length - 1 ? '★' : i + 1}</span>
              <b>{t}</b><p>{p}</p>
            </li>
          ))}
        </ol>
      </section>

      <DvProof n="04" total={T} title={<>{'Built to '}<span className="it">be used</span></>} lead="Results from Buildaze product builds, each measured against a stated baseline." />

      {/* 05 — After launch. */}
      <section className="section wrap">
        <div className="ad-care">
          <div>
            <DvHead n="05" total={T} label="After launch" title={<>{'Apps need '}<span className="it">looking after</span></>} />
            <p className="dv-lead">Phones, operating systems and store rules change every year. Keep us on a care plan, or take everything in-house with full docs.</p>
          </div>
          <ul className="ad-care__list dv-card">
            {CARE.map(([t, p], i) => <li key={t} data-reveal="" style={{ '--d': `${i * 0.05}s` }}><b>{t}</b><p>{p}</p></li>)}
          </ul>
        </div>
      </section>

      <SeoGuide s={SEO} />

      <DvFaq n="06" total={T} title={<>{'App '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="07" total={T} service="App development" title={<>{'Tell us about '}<span className="it">your app</span></>} lead="Who is it for, and what should it do? We’ll reply with questions and a time for your free call."
        groups={[
          ['Platforms', 'platform', 'radio', [['both', 'iOS + Android', true], ['ios', 'iOS only'], ['android', 'Android only'], ['unsure', 'Not sure']]],
          ['Starting point', 'stage', 'radio', [['new', 'New app', true], ['designs', 'Have designs'], ['existing', 'Existing app']]],
        ]} />

      <DvSiblings current="app-development" />

      <CtaBand title={<>{'From sketch to '}<span className="it">the store.</span></>} text="Book a free 30-minute call. We’ll suggest the right approach, the first release and a fixed quote." cta="Get a fixed quote" />
      <DvSticky />
    </SvcPage>
  );
}

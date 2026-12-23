import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvCrumb, DvTrust, DvNav, DvProof, DvBrief, DvSiblings, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DEV_SEO } from '@/components/svc/dev/devSeo';

const SEO = DEV_SEO['web-development'];
export const metadata = seoMeta(SEO);

const T = '08';

const RINGS = [['Performance', 95, '95+'], ['Accessibility', 100, '100'], ['Best practices', 100, '100'], ['SEO', 100, '100']];

const FIX = [
  ['Pages take 4+ seconds to load on a phone', 'Loads in under 2.5 s on mobile, checked on every release'],
  ['Every text change needs a developer', 'Your team edits pages, posts and images in a simple CMS'],
  ['You rank below competitors with weaker offers', 'Clean structure, schema and speed Google can read'],
  ['Visitors leave without getting in touch', 'Clear paths to call, book or enquire on every page'],
  ['Nobody knows which page brings leads', 'GA4 and conversion events set up before launch'],
];

const SPOTS = [
  ['Header that guides', 'Short menu, a visible call to action and a phone tap target on mobile.'],
  ['Hero with one job', 'Says what you do, for whom, and the next step, above the fold.'],
  ['Proof near the decision', 'Reviews, logos and results placed where people hesitate.'],
  ['Content Google understands', 'Headings, internal links and schema built into each template.'],
  ['Forms that get answered', 'Short forms, spam protection and leads sent to your inbox or CRM.'],
  ['Footer that still sells', 'Contact details, service links and trust marks on every page.'],
];

const PLATFORMS = [
  { n: 'WordPress', best: 'Content-heavy sites, blogs, many editors', edit: 'Familiar editor, huge plugin choice', speed: 'Fast with a lean custom theme', own: 'Self-hosted, fully yours', tag: 'Most flexible' },
  { n: 'Webflow', best: 'Marketing sites that change often', edit: 'Visual editing, no plugins to update', speed: 'Fast hosting included', own: 'Hosted on Webflow plans', tag: 'Easiest to edit', feat: true },
  { n: 'Next.js + headless CMS', best: 'High-traffic sites, apps and integrations', edit: 'Structured CMS such as Sanity', speed: 'Fastest possible, edge-hosted', own: 'Code in your repo', tag: 'Fastest' },
];

const PLAN = [
  ['Discovery & sitemap', 1, 2, 'Goals, pages, keywords'],
  ['Design', 2, 4, 'Key pages, then the rest'],
  ['Build & CMS', 3, 7, 'Weekly previews you can click'],
  ['Content & SEO', 4, 7, 'Copy, redirects, schema'],
  ['QA & launch', 7, 9, 'Devices, speed, go-live'],
];

const HANDOVER = [
  'The site live on your domain, with SSL',
  'CMS logins and a recorded walkthrough for your team',
  'Redirects from your old URLs, so rankings carry over',
  'GA4, Search Console and conversion events connected',
  'Speed and accessibility report at launch',
  'Code, hosting and accounts in your name',
  '30 days of fixes and small changes included',
];

const CARE = [
  ['Ad-hoc help', 'Ask when you need a change. Agreed estimate before any work.'],
  ['Monthly care', 'Updates, backups, uptime checks and a set amount of change time.'],
  ['Growth sprints', 'New pages, landing pages and tests planned around your goals.'],
];

const FAQ = [
  ['How much does a website cost?', 'It depends on the number of templates, features and integrations. After a free 30-minute call you get a written scope with a fixed quote and milestones, so the price does not move unless the scope does.'],
  ['How long does it take?', 'A typical 5–10 page business site takes 4–8 weeks from kickoff to launch. Larger sites, migrations and custom features take longer; the written plan shows the exact dates.'],
  ['Will we be able to edit the site ourselves?', 'Yes. Every site comes with a CMS set up for your content, plus a recorded walkthrough. Most teams change text, images and blog posts without us.'],
  ['Will we lose our Google rankings?', 'We map every old URL to its new page with 301 redirects, keep titles and content that already rank, and check Search Console after launch.'],
  ['Do you write the content?', 'We can. We also work from your copy, or improve it for clarity and SEO. You approve every page before launch.'],
  ['Can you redesign our current site instead?', 'Yes. We start with an audit of speed, SEO and conversion, then keep what works and rebuild what does not.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function WebDevelopmentPage() {
  return (
    <SvcPage body="page-dv page-wd">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Development', '/services/development'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — a browser with the scores every site is built to. */}
      <section className="dv-hero wd-hero">
        <DvCrumb current="Web development" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'Web development.'}<br />{'Found on Google.'}<br /><span className="it">Easy to edit.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Business websites built on WordPress, Webflow or Next.js — quick on every phone, structured for search, and simple enough that your team updates them without us.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a fixed quote</DvBtn>
              <DvBtn href="#platform" ghost>Which platform suits us? ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Built to Lighthouse targets', 'Fixed quote after a free call', 'You own the site']} />
          </div>
          <div className="wd-browser" data-reveal="scale" aria-label="Illustration of a website with its Lighthouse target scores">
            <div className="wd-browser__bar"><i></i><i></i><i></i><span className="wd-browser__url mono"><b>🔒</b>yourbrand.com</span></div>
            <div className="wd-browser__page" aria-hidden="true">
              <div className="wd-wf__nav"><span></span><em></em><em></em><em></em><strong></strong></div>
              <div className="wd-wf__h"><span></span><span></span></div>
              <div className="wd-wf__p"></div>
              <div className="wd-wf__cta"></div>
              <div className="wd-wf__cards"><span></span><span></span><span></span></div>
            </div>
            <div className="wd-scores">
              <span className="wd-scores__t mono">Lighthouse targets we build to</span>
              <div className="wd-scores__row">
                {RINGS.map(([l, v, s], i) => (
                  <div key={l} className="wd-ring" style={{ '--v': v, '--i': i }}>
                    <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" /><circle className="wd-ring__fg" cx="32" cy="32" r="27" pathLength="100" /></svg>
                    <b>{s}</b><span>{l}</span>
                  </div>
                ))}
              </div>
            </div>
            <span className="wd-tag wd-tag--a mono">✎ Edit any page</span>
            <span className="wd-tag wd-tag--b mono">schema ✓ sitemap ✓</span>
          </div>
        </div>
      </section>

      <DvNav current="web-development" />


      <SeoAnswer s={SEO} />

      {/* 01 — Fit: today vs after launch. */}
      <section className="section wrap">
        <DvHead n="01" total={T} label="Is your site holding you back?" title={<>{'From today to '}<span className="it">after launch</span></>} lead="If two or more of these sound familiar, a rebuild will pay for itself faster than more ads." />
        <div className="wd-fix dv-card">
          <div className="wd-fix__hd mono"><span>Today</span><span></span><span>After we launch</span></div>
          {FIX.map(([a, b], i) => (
            <div key={a} className="wd-fix__r" data-reveal="" style={{ '--d': `${i * 0.05}s` }}>
              <span className="wd-fix__a">{a}</span><span className="wd-fix__arr" aria-hidden="true">→</span><span className="wd-fix__b">{b}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — What every page is built to do (blueprint with hotspots). */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="What’s included" title={<>{'Every page is built '}<span className="it">to convert</span></>} lead="Design, build, CMS, SEO and tracking in one project. Here is what goes into each template." />
        <div className="wd-bp">
          <div className="wd-bp__map dv-card" aria-hidden="true">
            <div className="wd-bp__blk wd-bp__blk--nav"><i>1</i></div>
            <div className="wd-bp__blk wd-bp__blk--hero"><i>2</i></div>
            <div className="wd-bp__blk wd-bp__blk--proof"><span></span><span></span><span></span><i>3</i></div>
            <div className="wd-bp__blk wd-bp__blk--txt"><i>4</i></div>
            <div className="wd-bp__blk wd-bp__blk--form"><i>5</i></div>
            <div className="wd-bp__blk wd-bp__blk--ft"><i>6</i></div>
          </div>
          <ol className="wd-bp__list">
            {SPOTS.map(([t, p], i) => (
              <li key={t} data-reveal="" style={{ '--d': `${i * 0.05}s` }}><i>{i + 1}</i><div><b>{t}</b><p>{p}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      {/* 03 — Platform choice. */}
      <section className="section wrap" id="platform">
        <DvHead n="03" total={T} label="Pick the right platform" title={<>{'WordPress, Webflow '}<span className="it">or Next.js?</span></>} lead="We build on all three and recommend one after the call, based on who edits the site and what it must connect to." />
        <div className="wd-plat">
          {PLATFORMS.map((p, i) => (
            <div key={p.n} className={`wd-plat__c dv-card${p.feat ? ' is-feat' : ''}`} data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
              <span className="wd-plat__tag mono">{p.tag}</span>
              <h3>{p.n}</h3>
              <dl>
                <div><dt className="mono">Best for</dt><dd>{p.best}</dd></div>
                <div><dt className="mono">Editing</dt><dd>{p.edit}</dd></div>
                <div><dt className="mono">Speed</dt><dd>{p.speed}</dd></div>
                <div><dt className="mono">Ownership</dt><dd>{p.own}</dd></div>
              </dl>
            </div>
          ))}
        </div>
        <p className="wd-note">Not sure? Tick “Not sure yet” in the brief below and we’ll compare them for your site on the call.</p>
      </section>

      {/* 04 — Proof. */}
      <DvProof n="04" total={T} title={<>{'Speed you can '}<span className="it">measure</span></>} lead="Results from recent Buildaze builds, each measured against a stated baseline."
        items={[
          { v: '28→91', label: 'Lighthouse performance score', where: 'Shopify store rebuild · mobile' },
          { v: '+12%', label: 'Add-to-cart rate', where: 'Catalogue intelligence · product discovery' },
          { v: '−38%', label: 'First-response time', where: 'Support copilot · SaaS support product' },
        ]} />

      {/* 05 — Timeline (gantt). */}
      <section className="section wrap">
        <DvHead n="05" total={T} label="Timeline" title={<>{'Live in about '}<span className="it">eight weeks</span></>} lead="A typical 5–10 page business site. Bigger sites, migrations and custom features add time; your written plan has the exact dates." />
        <div className="wd-gantt dv-card">
          <div className="wd-gantt__wk mono" aria-hidden="true"><span></span><div className="wd-gantt__weeks">{Array.from({ length: 8 }, (_, i) => <span key={i}>Wk {i + 1}</span>)}</div></div>
          {PLAN.map(([t, a, b, s], i) => (
            <div key={t} className="wd-gantt__r" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
              <div className="wd-gantt__l"><b>{t}</b><span>{s}</span></div>
              <div className="wd-gantt__track"><span className={`wd-gantt__bar${i === PLAN.length - 1 ? ' is-end' : ''}`} style={{ gridColumn: `${a} / ${b}` }}><em className="mono">Wk {a}{b - a > 1 ? `–${b - 1}` : ''}</em></span></div>
            </div>
          ))}
        </div>
      </section>

      {/* 06 — Handover & care. */}
      <section className="section wrap">
        <DvHead n="06" total={T} label="Launch & after" title={<>{'What you get '}<span className="it">on launch day</span></>} lead="No loose ends and no lock-in. After launch, keep us on call only if it helps." />
        <div className="wd-hand">
          <ul className="wd-hand__list dv-card">
            {HANDOVER.map((h, i) => <li key={h} data-reveal="" style={{ '--d': `${i * 0.04}s` }}>{h}</li>)}
          </ul>
          <div className="wd-hand__care">
            <span className="dv-kick mono">After launch — optional</span>
            {CARE.map(([t, p], i) => (
              <div key={t} className="wd-care dv-card" data-reveal="" style={{ '--d': `${i * 0.06}s` }}><b>{t}</b><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      <SeoGuide s={SEO} />

      <DvFaq n="07" total={T} title={<>{'Website '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="Web development" title={<>{'Tell us about '}<span className="it">your site</span></>} lead="A few details are enough. We’ll come back with questions, a platform recommendation and a time for your free call."
        extra={['site', 'Current website (if any)']}
        groups={[
          ['What do you need?', 'need', 'radio', [['new', 'New website', true], ['redesign', 'Redesign'], ['migration', 'Platform move'], ['landing', 'Landing pages']]],
          ['Platform', 'platform', 'radio', [['unsure', 'Not sure yet', true], ['wordpress', 'WordPress'], ['webflow', 'Webflow'], ['nextjs', 'Next.js']]],
        ]} />

      <DvSiblings current="web-development" />

      <CtaBand title={<>{'A site that '}<span className="it">brings work in.</span></>} text="Book a free 30-minute call. You’ll get a platform recommendation, a written scope and a fixed quote." />
      <DvSticky />
    </SvcPage>
  );
}

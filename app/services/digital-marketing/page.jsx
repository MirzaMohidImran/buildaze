import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvProof, DvBrief, DvSticky, DvFaq, DvOther } from '@/components/svc/dev/DevKit';
import { MK_SERVICES, mkHref, MkCrumb, MkNav, MkHonest, MkModels, MK_PROOF } from '@/components/svc/mkt/MkKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { MKT_SEO } from '@/components/svc/mkt/mktSeo';

const SEO = MKT_SEO['hub'];
export const metadata = seoMeta(SEO);

const T = '08';
const GROUPS = ['Get found', 'Paid growth', 'Keep them', 'Convert & measure'];

const STACKS = [
  ['Local business, small budget', 'You serve one city or area and need the phone to ring.', ['local-seo', 'google-ads', 'web-analytics-data-tracking']],
  ['B2B or SaaS company', 'Long sales cycle, a few high-value deals, decision-makers to reach.', ['linkedin-ads', 'content-strategy', 'seo']],
  ['Online store', 'Lots of products, repeat buyers and margins to protect.', ['meta-ads', 'email-sms-marketing', 'conversion-rate-optimization']],
  ['Established site, flat growth', 'Traffic is there, but leads and sales stopped climbing.', ['conversion-rate-optimization', 'ai-search-optimization', 'seo']],
];

const FUNNEL = [
  ['Visitors', 'From search, ads, social and AI answers', 100],
  ['Leads', 'Forms, calls, trials, carts', 62],
  ['Customers', 'Tracked back to the channel', 34],
];

const FAQ = [
  ['Which channel is right for us?', 'It depends on your goal, buyers and budget. Start with the “Which channel first?” section above, or tell us the goal and we’ll recommend where your budget will work hardest.'],
  ['How is pricing set?', 'By scope, channels, creative and measurement needs. We prefer a fixed quote agreed before we start; hourly help is available for smaller jobs. Media spend is separate and paid directly to Google, Meta and other platforms.'],
  ['Do you guarantee results?', 'No one can honestly guarantee rankings, ROAS or lead counts. We guarantee clear work, proper tracking and honest reporting against your own baseline.'],
  ['How soon will we see results?', 'Paid ads can bring traffic within days. SEO and content usually take 3–6 months to build. Your plan sets expectations for each channel.'],
  ['Can you work with our in-house team?', 'Yes. We can run everything, or handle the channels your team doesn’t have time for and report into the same dashboard.'],
  ['Can marketing work with your design and development teams?', 'Yes. When landing pages, tracking or site fixes are needed, our designers and developers handle them in the same plan.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function MarketingPage() {
  return (
    <SvcPage body="page-dv page-mk page-mk-hub">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Digital marketing', '/services/digital-marketing']]} faq={FAQS} catalog={MK_SERVICES.map((x) => ({ name: x.name, short: x.short, path: mkHref(x) }))} />
      {/* HERO — a funnel: every channel feeds one goal, tracked to customers. */}
      <section className="dv-hero">
        <MkCrumb />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'Digital marketing agency: '}<span className="it">every channel, one goal.</span></h1>
            <p className="dv-hero__lead" data-reveal="">SEO, ads, social, email and CRO planned as one budget, aimed at leads and sales, and reported in plain words every month. Built by a team that also designs and builds websites.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a free marketing plan</DvBtn>
              <DvBtn href="#goals" ghost>Start from your goal ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'No ranking or ROAS guarantees', 'Your accounts, your data', 'Design & dev in-house']} />
          </div>
          <div className="mh-fun" data-reveal="scale" aria-label="Illustration: channels feed one funnel from visitors to customers">
            <div className="mh-fun__hd mono"><span>Goal · qualified leads</span><em>Illustrative</em></div>
            <div className="mh-fun__ch">
              {['SEO', 'Google Ads', 'Meta', 'Email', 'AI search'].map((c, i) => <span key={c} className="mh-fun__chip mono" style={{ '--i': i }}>{c}<i aria-hidden="true"></i></span>)}
            </div>
            <div className="mh-fun__body">
              {FUNNEL.map(([t, p, w], i) => (
                <div key={t} className="mh-fun__row" style={{ '--w': `${w}%`, '--i': i }}>
                  <div className="mh-fun__bar"><b>{t}</b><span>{p}</span></div>
                </div>
              ))}
              <span className="mh-fun__drop" aria-hidden="true"><i></i><i></i><i></i></span>
            </div>
            <div className="mh-fun__ft mono"><span>Every lead tagged with its channel</span><b>✓ Tracked</b></div>
          </div>
        </div>
      </section>

      <MkNav />


      <SeoAnswer s={SEO} />

      {/* 01 — Goals mapped to services, grouped by stage. */}
      <section className="section wrap" id="goals">
        <DvHead n="01" total={T} label="Start from your goal" title={<>{'What do you want '}<span className="it">to fix first?</span></>} lead="Pick the sentence that sounds like you. Each one opens the service that solves it." />
        <div className="mh-goals">
          {GROUPS.map((g, gi) => (
            <div key={g} className="mh-goals__col" data-reveal="" style={{ '--d': `${gi * 0.06}s` }}>
              <span className="mh-goals__g mono"><b>{String(gi + 1).padStart(2, '0')}</b>{g}</span>
              {MK_SERVICES.filter((s) => s.group === g).map((s) => (
                <a key={s.slug} href={mkHref(s)} className="mh-goal">
                  <span className="mh-goal__w">“{s.want}”</span>
                  <span className="mh-goal__s mono">{s.name} <i aria-hidden="true">↗</i></span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 02 — Which channel first: recommended stacks by business type. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="Which channel first?" title={<>{'Typical starting '}<span className="it">stacks</span></>} lead="A good first plan uses two or three channels, not all of them. Here is where we usually start." />
        <div className="mh-stacks">
          {STACKS.map(([t, p, list], i) => (
            <div key={t} className="mh-stack dv-card" data-reveal="" style={{ '--d': `${(i % 2) * 0.08}s` }}>
              <span className="mono">If you are a…</span>
              <h3>{t}</h3><p>{p}</p>
              <div className="mh-stack__list">
                {list.map((slug, j) => { const s = MK_SERVICES.find((x) => x.slug === slug); return (
                  <a key={slug} href={mkHref(s)} className="mh-stack__s"><span className="mono">{j + 1}</span>{s.name}</a>
                ); })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — A sample monthly report: the thing clients actually receive. */}
      <section className="section wrap">
        <div className="mh-rep">
          <div>
            <DvHead n="03" total={T} label="What you get every month" title={<>{'A report you can '}<span className="it">actually read</span></>} />
            <p className="mh-rep__p">One page, three questions: what did we do, what changed, and what happens next. Every number is tied to leads or sales and compared with your starting point.</p>
          </div>
          <div className="mh-doc" data-reveal="" aria-label="Example monthly report layout">
            <div className="mh-doc__hd mono"><span>Monthly report · layout example</span><em>Sample</em></div>
            <div className="mh-doc__sec"><span className="mono">01 · What we did</span><ul><li>Fixed 14 indexing errors</li><li>Launched 2 new ad tests</li><li>Published 3 service pages</li></ul></div>
            <div className="mh-doc__sec"><span className="mono">02 · What changed</span>
              <div className="mh-doc__bars" aria-hidden="true">{[38, 44, 41, 52, 57, 63].map((h, i) => <i key={i} style={{ '--h': `${h}%`, '--i': i }}></i>)}</div>
              <p>Qualified leads vs. baseline, by channel</p>
            </div>
            <div className="mh-doc__sec mh-doc__sec--next"><span className="mono">03 · Next month</span><p>Move budget from the weakest campaign to the best one; test a shorter form.</p></div>
          </div>
        </div>
      </section>

      <MkHonest n="04" total={T} />

      <DvProof n="05" total={T} title={<>{'Built by a team that '}<span className="it">ships</span></>} lead="Marketing works better when the same team can fix the site. Two results from our store and product work, measured against a stated baseline." items={MK_PROOF} />

      <MkModels n="06" total={T} />

      <SeoGuide s={SEO} />


      <DvFaq n="07" total={T} title={<>{'Marketing '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="Digital marketing" title={<>{'Get a free '}<span className="it">marketing plan</span></>} lead="Tell us what you want to grow. We’ll reply with where we’d start and a time for a free call." ask="What do you want to grow?"
        groups={[
          ['Main goal', 'goal', 'radio', [['leads', 'More leads', true], ['sales', 'More online sales'], ['local', 'Local customers'], ['tracking', 'Clear tracking']]],
          ['Channels you use now', 'channels', 'checkbox', [['seo', 'SEO'], ['google', 'Google Ads'], ['meta', 'Meta Ads'], ['linkedin', 'LinkedIn'], ['email', 'Email'], ['none', 'None yet']]],
        ]} cta="Get my plan" />

      <DvOther exclude="/services/digital-marketing" />

      <CtaBand title={<>{'Let’s get you '}<span className="it">found.</span></>} text="Tell us your growth goal. In a free 30-minute call we’ll suggest the right channels and send a fixed quote within 3 working days." cta="Get a free marketing plan" />
      <DvSticky label="Get a free marketing plan" />
    </SvcPage>
  );
}

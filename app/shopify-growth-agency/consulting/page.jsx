import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'consulting';
const NAME = 'Shopify consulting';
const DESC = 'Shopify consulting: a senior second opinion on platform, apps, Plus, headless, migrations and growth, ending in a clear 90-day plan.';

export const metadata = {
  title: 'Shopify Consulting & Shopify Consultant | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Shopify Consulting | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['What does a Shopify consultant do?', 'A Shopify consultant reviews your store, data and goals, answers the big decisions (which plan, which apps, whether to migrate or go headless) and turns them into a prioritised plan. Some also oversee the work.'],
  ['When should I hire a Shopify consultant?', 'Before a big decision or spend: choosing a platform, moving to Plus, a redesign, a migration, or when growth has stalled and you are not sure why.'],
  ['What do I get at the end?', 'A written 90-day plan with what to do, in what order, why, and roughly what effort each step takes, plus a call to walk through it.'],
  ['Do you also do the work?', 'If you want. Many clients use the plan with their own team; others ask us to build it. There is no obligation.'],
  ['How is consulting priced?', 'As a fixed-scope engagement for a plan, or hourly for ongoing advice. Price depends on scope. Terms apply.'],
];

const BARS = [
  ['Fix checkout drop-off', 0, 30, 'p'],
  ['Remove 4 overlapping apps', 5, 20, 'o'],
  ['Collection SEO', 20, 55, 'p'],
  ['B2B price lists', 40, 75, 'o'],
  ['UAE market launch', 60, 95, 'p'],
];

function Stage() {
  return (
    <div className="sp-cn">
      <div className="sp-cn__win">
        <div className="sp-cn__hd mono"><span>90-day plan</span><span>Example</span></div>
        <div className="sp-cn__scale mono"><span>Day 0</span><span>30</span><span>60</span><span>90</span></div>
        <div className="sp-cn__rows">
          {BARS.map(([t, a, b, c], i) => (
            <div key={t} className="sp-cn__row">
              <span className="sp-cn__t">{t}</span>
              <span className="sp-cn__trk"><i className={`sp-cn__bar sp-cn__bar--${c}`} style={{ '--a': `${a}%`, '--w': `${b - a}%`, '--i': i }}></i></span>
            </div>
          ))}
          <span className="sp-cn__now" aria-hidden="true"></span>
        </div>
      </div>
      <div className="sp-float sp-float--lime sp-float--a"><span className="mono">Priority</span>Ranked by impact</div>
    </div>
  );
}

const DECISIONS = [
  ['Shopify or Shopify Plus?', 'Do your volume, B2B needs or checkout plans justify Plus yet?'],
  ['Theme or headless?', 'Will a fast custom theme do, or do you really need a custom front end?'],
  ['Which apps stay?', 'Which apps earn their cost and which slow the store down?'],
  ['Migrate now or later?', 'What a move to Shopify would cost, risk and save.'],
  ['Which market next?', 'Where your data says to expand, and what it takes.'],
  ['Why did growth stall?', 'Traffic, conversion or retention: where the real gap is.'],
];

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero secondaryHref="/work#shopify"
        name="Consulting"
        kicker="Shopify consulting + strategy"
        title={<>{'Decide first. '}<span className="it">Then build.</span></>}
        lead="Shopify consulting for brands facing a big decision. A senior Shopify consultant reviews your store, apps and data, answers the hard questions and hands you a 90-day plan, ranked by impact."
        stage={<Stage />}
        chips={['Second opinion', '90-day plan', 'Plus + headless advice', 'App review']}
        tone="orange"
      />

      <SpAnswer
        q="What does a Shopify consultant do?"
        a="A Shopify consultant reviews a store’s setup, apps, data and goals, answers big decisions such as Plus, headless or migration, and turns them into a ranked plan. BUILDAZE delivers a written 90-day plan and a walkthrough, and can build it if you want."
        facts={[['90 days', 'Plan, ranked by impact'], ['Senior', 'Shopify consultant'], ['No obligation', 'Use it with any team']]}
      />

      {/* Signature: decision cards. */}
      <section className="section wrap">
        <SpHead n="01" label="Questions we answer" title={<>{'Six decisions '}<span className="it">worth a second opinion</span></>} lead="Each one can cost months if it goes the wrong way. We answer them with your data, not a sales pitch." />
        <div className="sp-dec">
          {DECISIONS.map(([q, p], i) => (
            <div key={q} className="sp-dec__c" data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <span className="sp-dec__q mono">Q{i + 1}</span>
              <b>{q}</b><p>{p}</p>
              <span className="sp-dec__a mono" aria-hidden="true">→ Answered in your plan</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="sp-need" data-reveal="">
          <div>
            <span className="sp-kick mono"><b>02</b>What you get</span>
            <h2 className="sp-h2">{'A plan your team '}<span className="it">can act on</span></h2>
            <p className="sp-lead">Not a slide deck of ideas. A short, ranked list of what to do in the next 90 days, with the reason and effort for each step.</p>
          </div>
          <ul>
            {['Store, apps and data review', 'Answers to your big decisions', 'Ranked 90-day plan', 'Effort and owner for each step', 'Walkthrough call with your team'].map((t, i) => (
              <li key={t}><span className="mono">{String(i + 1).padStart(2, '0')}</span>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <SpCheckout
        n="03"
        title={<>{'How consulting '}<span className="it">runs</span></>}
        steps={[
          ['Intro', 'Day 1', 'Your goals, questions and constraints.'],
          ['Review', 'Week 1', 'Store, apps, analytics and code reviewed.'],
          ['Workshop', 'Week 2', 'Options discussed with your team.'],
          ['Plan', 'Week 2–3', 'Written 90-day plan, ranked by impact.'],
          ['Follow-up', 'Day 30', 'Check-in on progress and blockers.'],
        ]}
      />

      <SpReceipts n="04" title={<>{'Where good plans '}<span className="it">lead</span></>} pick={['speed', 'cart', 'stores']} />

      <SpFit
        n="05"
        yes={['You face a big Shopify decision', 'Growth has stalled and you don’t know why', 'You want a plan before you spend']}
        no={['You already know what to build (see Store design)', 'You need a quick list of fixes (see Store audit)', 'You want someone to do the work now (see Hire a developer)']}
      />

      <SpFaq n="06" title={<>{'Consulting '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="07" title={<>{'Bring your '}<span className="it">big question</span></>} lead="Tell us the decision you’re facing. We reply within 2 working hours." goals={['Plus or not', 'Headless or theme', 'Migration', 'Growth plan']} />

      <SpRelated current={SLUG} n="08" pick={['audit', 'shopify-plus', 'headless', 'migrations']} />

      <SpClose title={<>{'Make the next move '}<span className="it">the right one.</span></>} line="Bring the question. Leave with a plan." />
      <SpSticky />
    </SvcPage>
  );
}

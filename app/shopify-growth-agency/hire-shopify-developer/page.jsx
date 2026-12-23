import SvcPage from '@/components/svc/SvcPage';
import {
  spHref, SpLd, SpHero, SpAnswer, SpHead, SpCheckout, SpReceipts, SpWork,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const SLUG = 'hire-shopify-developer';
const NAME = 'Hire a Shopify developer';
const DESC = 'Hire a Shopify developer or Shopify expert: Liquid, theme, app and Shopify Plus developers, on fixed-scope projects, hourly or dedicated.';

export const metadata = {
  title: 'Hire a Shopify Developer or Shopify Expert | BUILDAZE',
  description: DESC,
  alternates: { canonical: spHref(SLUG) },
  openGraph: { type: 'website', title: 'Hire a Shopify Developer | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['How do I hire a Shopify developer from BUILDAZE?', 'Send your store and what you need. We reply within 2 working hours, suggest a way of working (fixed scope, hourly or dedicated), and start once the scope and terms are agreed.'],
  ['Freelancer, agency or dedicated developer?', 'A freelancer suits small, one-off tasks. An agency suits projects that need design, development and testing together. A dedicated developer suits teams with a steady flow of work. We offer the last two.'],
  ['What does a Shopify developer cost?', 'It depends on the work: size, complexity and time. We prefer fixed-scope quotes so you know the cost up front, and we also work hourly. Terms apply.'],
  ['Will the developer work in my time zone?', 'We agree working hours that overlap with your team, and you get a named developer and a shared board for updates.'],
  ['What skills do your developers have?', 'Liquid and Online Store 2.0 themes, JavaScript, Shopify APIs and apps, Shopify Functions, checkout extensions, Hydrogen and integrations.'],
  ['Can I hire a Shopify developer who works US hours?', 'Yes. Our Shopify developers overlap with US working hours and book calls from Eastern to Pacific time. Hire for a fixed project, by the hour, or as a dedicated developer.'],
];

const ZONES = [['US East', 'UTC−5'], ['UK', 'UTC+0'], ['UAE', 'UTC+4'], ['Singapore / Malaysia', 'UTC+8'], ['Australia East', 'UTC+10']];

function Stage() {
  return (
    <div className="sp-hd">
      <div className="sp-hd__card">
        <div className="sp-hd__top">
          <span className="sp-hd__av" aria-hidden="true">{'{ }'}</span>
          <div><b>Shopify developer</b><span className="mono">Assigned to your store</span></div>
          <span className="sp-hd__on mono"><i></i>Available</span>
        </div>
        <ul className="sp-hd__skills mono">{['Liquid', 'OS 2.0', 'JavaScript', 'Shopify APIs', 'Functions', 'Hydrogen'].map((s) => <li key={s}>{s}</li>)}</ul>
        <div className="sp-hd__zones">
          <span className="mono">Overlap with your team</span>
          {ZONES.map(([z, u], i) => (
            <div key={z} className="sp-hd__z" style={{ '--i': i }}>
              <span>{z}</span><em className="mono">{u}</em><i aria-hidden="true"><b></b></i>
            </div>
          ))}
        </div>
      </div>
      <div className="sp-float sp-float--lime sp-float--a"><span className="mono">Preferred</span>Fixed scope</div>
    </div>
  );
}

const MODELS = [
  ['Fixed scope', 'Preferred', 'A clear scope and one agreed quote. Best for projects with a known outcome.', ['Scope written first', 'Price agreed up front', 'Milestones you approve']],
  ['Hourly', 'Flexible', 'Pay for the hours used. Best for small tasks or work that is hard to scope.', ['Time logged per task', 'Estimate before each task', 'Stop any time']],
  ['Dedicated developer', 'Ongoing', 'A named developer working with your team every week. Best for steady roadmaps.', ['Same developer each week', 'Agreed hours + overlap', 'Shared board + reports']],
];

export default function Page() {
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={SLUG} name={NAME} desc={DESC} faq={FAQ} />

      <SpHero
        name="Hire a developer"
        kicker="Hire Shopify developers + experts"
        title={<>{'Hire a Shopify '}<span className="it">developer who ships.</span></>}
        lead="Hire a Shopify developer or Shopify expert for a project, by the hour, or as a dedicated part of your team. Liquid, apps, Plus and integrations, with a named developer and clear updates."
        stage={<Stage />}
        chips={['Fixed scope', 'Hourly', 'Dedicated', 'Shopify Plus']}
        primary="Tell us what you need"
      />

      <SpAnswer
        q="How do I hire a Shopify expert?"
        a="Decide whether you need a one-off project, hourly help or a dedicated developer, then check real Shopify work and how they communicate. BUILDAZE offers all three, prefers fixed-scope quotes, and gives every client a named developer and a shared board."
        facts={[['3 ways', 'Fixed, hourly, dedicated'], ['300+', 'Shopify projects'], ['Named', 'Developer per client']]}
      />

      {/* Signature: three ways to hire. */}
      <section className="section wrap">
        <SpHead n="01" label="Ways to work" title={<>{'Three ways '}<span className="it">to hire</span></>} lead="Pick the one that fits your work. Price always depends on size, complexity and time. Terms apply." />
        <div className="sp-models">
          {MODELS.map(([t, tag, p, list], i) => (
            <div key={t} className={`sp-models__c${i === 0 ? ' sp-models__c--on' : ''}`} data-reveal="" style={{ '--d': `${i * 0.07}s` }}>
              <span className="sp-models__tag mono">{tag}</span>
              <b>{t}</b><p>{p}</p>
              <ul>{list.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <SpHead n="02" label="Honest comparison" title={<>{'Freelancer, agency '}<span className="it">or dedicated?</span></>} center />
        <div className="sp-vs sp-vs--4" data-reveal="">
          <div className="sp-vs__row sp-vs__row--hd mono"><span></span><span>Freelancer</span><span>Agency project</span><span>Dedicated developer</span></div>
          {[
            ['Best for', 'Small one-off tasks', 'Projects with design + dev', 'Steady weekly work'],
            ['Cover when away', 'Usually none', 'Team cover', 'Team cover'],
            ['Design + QA', 'Rarely', 'Included', 'Available'],
            ['Pricing', 'Hourly', 'Fixed scope', 'Monthly hours'],
          ].map(([k, a, b, c]) => <div key={k} className="sp-vs__row"><b>{k}</b><span>{a}</span><span>{b}</span><span>{c}</span></div>)}
        </div>
      </section>

      <SpCheckout
        n="03"
        title={<>{'From brief to '}<span className="it">first commit</span></>}
        steps={[
          ['Brief', 'Day 1', 'You send the store and what you need.'],
          ['Reply', 'Within 1 day', 'Questions, approach and way of working.'],
          ['Scope', 'Days 2–4', 'Fixed quote or hourly estimate agreed.'],
          ['Start', 'Week 1', 'Named developer, board and access set.'],
          ['Ship', 'Ongoing', 'Work reviewed with you before it goes live.'],
        ]}
      />

      <SpWork n="04" title={<>{'Work our developers '}<span className="it">shipped</span></>} />

      <SpReceipts n="05" title={<>{'Results from '}<span className="it">real projects</span></>} pick={['speed', 'cart', 'stores']} />

      <SpFaq n="06" title={<>{'Hiring '}<span className="it">questions</span></>} items={FAQ} />

      <SpBrief service={NAME} n="07" title={<>{'Tell us what '}<span className="it">you need</span></>} lead="Send your store and the work. We reply within 2 working hours." goals={['Fixed-scope project', 'Hourly help', 'Dedicated developer', 'Not sure']} />

      <SpRelated current={SLUG} n="08" pick={['maintenance-support', 'theme-development', 'apps-integrations', 'shopify-plus']} />

      <SpClose title={<>{'Your next Shopify developer '}<span className="it">is one reply away.</span></>} line="Fixed scope preferred. Hourly available. Terms apply." />
      <SpSticky />
    </SvcPage>
  );
}

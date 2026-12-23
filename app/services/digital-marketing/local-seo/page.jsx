import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { MkCrumb, MkNav, MkSiblings, MkModels, MkHonest, MkProve } from '@/components/svc/mkt/MkKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { MKT_SEO } from '@/components/svc/mkt/mktSeo';

const SEO = MKT_SEO['local-seo'];
export const metadata = seoMeta(SEO);

const T = '08';

// Sample local pack.
const PACK = [
  ['Your Dental Studio', '4.9', '212', 'Open · closes 7pm', true],
  ['City Smile Clinic', '4.6', '98', 'Open · closes 6pm'],
  ['Northside Dental', '4.4', '61', 'Closes soon'],
];

const WHO = [
  ['Clinics & dentists', '✚'], ['Trades & home services', '⚒'], ['Restaurants & cafés', '☕'], ['Law & accounting firms', '§'],
  ['Salons & studios', '✂'], ['Gyms & fitness', '◉'], ['Real estate', '⌂'], ['Multi-location brands', '⌖'],
];

const PROFILE = [
  ['Categories & services', 'The right primary category is the biggest single ranking factor we can change.'],
  ['Photos & posts', 'Fresh photos and weekly posts show Google the business is active.'],
  ['Hours, area & attributes', 'Accurate details, holiday hours and the service area you really cover.'],
  ['Q&A and products', 'Answers to common questions and products listed right in the profile.'],
  ['Name, address, phone everywhere', 'The same details on every directory, so Google trusts them.'],
];

const REVIEW_FLOW = [
  ['Job done', 'Appointment or order marked complete'],
  ['Friendly ask', 'SMS or email with a direct review link'],
  ['Review posted', 'Most come within a day of the ask'],
  ['Reply sent', 'Every review answered, good or bad'],
];

const FAQ = [
  ['What is the map pack?', 'The box of three businesses with a map that Google shows for local searches like “dentist near me”. Most local clicks and calls go to those three.'],
  ['How long does local SEO take?', 'Profile fixes can show within a few weeks. Reviews and local authority build over 3–6 months, depending on competition in your area.'],
  ['We don’t have a shop front. Can we still rank?', 'Yes. Service-area businesses can rank across the areas they cover. We set the profile up correctly so it stays within Google’s rules.'],
  ['Do you buy or write fake reviews?', 'Never. Fake reviews break Google’s rules and can get your profile suspended. We help you ask real customers at the right moment.'],
  ['We have several locations. Do you handle that?', 'Yes. Each location gets its own profile and its own page on your site, managed from one plan and one report.'],
  ['What do you report on?', 'Calls, direction requests, website clicks and bookings from your profile, plus where you appear on the map across your area.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function LocalSeoPage() {
  return (
    <SvcPage body="page-dv page-mk page-ls">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Digital marketing', '/services/digital-marketing'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — a local map with pins and the top-3 local pack. */}
      <section className="dv-hero">
        <MkCrumb current="Local SEO" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'Local SEO: be the first pin '}<span className="it">they tap.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Google Business Profile, reviews and local pages that put you in the map pack for “near me” searches — reported in calls, directions and bookings.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a free local check</DvBtn>
              <DvBtn href="#profile" ghost>What we fix ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Single & multi-location', 'Real reviews only', 'Calls & bookings reporting']} />
          </div>
          <div className="ls-map" data-reveal="scale" aria-label="Sample map search with your business ranked first">
            <div className="ls-map__q"><span aria-hidden="true">⌕</span>dentist near me</div>
            <div className="ls-map__area" aria-hidden="true">
              <i className="ls-road ls-road--1"></i><i className="ls-road ls-road--2"></i><i className="ls-road ls-road--3"></i><i className="ls-park"></i>
              <span className="ls-pin ls-pin--you" style={{ '--x': '48%', '--y': '46%' }}><b>1</b></span>
              <span className="ls-pin" style={{ '--x': '24%', '--y': '28%', '--i': 1 }}><b>2</b></span>
              <span className="ls-pin" style={{ '--x': '74%', '--y': '64%', '--i': 2 }}><b>3</b></span>
              <span className="ls-ping" style={{ '--x': '48%', '--y': '46%' }}></span>
              <span className="ls-map__tag mono">Sample</span>
            </div>
            <div className="ls-pack">
              {PACK.map(([n, r, c, h, you], i) => (
                <div key={n} className={`ls-biz${you ? ' ls-biz--you' : ''}`} style={{ '--i': i }}>
                  <div><b>{n}</b><span className="ls-biz__r">{r} <i aria-hidden="true">★★★★★</i> ({c})</span><span className="ls-biz__h">{h}</span></div>
                  {you && <span className="ls-biz__acts mono"><em>Call</em><em>Directions</em></span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MkNav current="local-seo" />


      <SeoAnswer s={SEO} />

      {/* 01 — Who it's for. */}
      <section className="section wrap">
        <DvHead n="01" total={T} label="Who it’s for" title={<>{'If customers come '}<span className="it">from nearby</span></>} lead="Local SEO pays off for any business whose customers search with a place in mind, or with “near me”." />
        <div className="ls-who">
          {WHO.map(([t, ic], i) => (
            <div key={t} className="ls-who__c" data-reveal="" style={{ '--d': `${(i % 4) * 0.05}s` }}><span aria-hidden="true">{ic}</span><b>{t}</b></div>
          ))}
        </div>
      </section>

      {/* 02 — Profile checklist. */}
      <section className="section wrap" id="profile">
        <div className="ls-prof">
          <div>
            <DvHead n="02" total={T} label="Google Business Profile" title={<>{'Your profile, '}<span className="it">fully tuned</span></>} lead="Your profile is your new home page for local searches. We fix every part Google looks at." />
          </div>
          <div className="ls-card dv-card" data-reveal="" aria-label="Profile optimisation checklist">
            <div className="ls-card__hd"><span className="ls-card__logo" aria-hidden="true">YD</span><div><b>Your Dental Studio</b><span className="mono">Dentist · Profile strength</span></div><span className="ls-card__pct mono"><i></i></span></div>
            {PROFILE.map(([t, p], i) => (
              <div key={t} className="ls-check" style={{ '--i': i }}><span className="ls-check__b" aria-hidden="true">✓</span><div><b>{t}</b><p>{p}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — Reviews engine. */}
      <section className="section wrap">
        <DvHead n="03" total={T} label="Reviews on autopilot" title={<>{'More real reviews, '}<span className="it">without asking twice</span></>} lead="Reviews drive both rankings and trust. We set up a simple flow that asks happy customers at the right moment." />
        <div className="ls-flow" data-reveal="">
          {REVIEW_FLOW.map(([t, p], i) => (
            <div key={t} className="ls-flow__s" style={{ '--i': i }}>
              <span className="ls-flow__dot mono">{i + 1}</span><b>{t}</b><p>{p}</p>
            </div>
          ))}
          <div className="ls-flow__sms" aria-label="Example review request message">
            <span className="mono">SMS · example</span>
            <p>Thanks for visiting today, Sam! Mind sharing how it went? It takes 30 seconds: <u>g.page/r/your-link</u></p>
          </div>
        </div>
      </section>

      <MkHonest n="04" total={T} />

      <MkProve n="05" total={T} kpis={['Calls from your profile', 'Direction requests', 'Website clicks from the map', 'Map rank across your area', 'Reviews and average rating']} />

      <MkModels n="06" total={T} title={<>{'Fix it, '}<span className="it">then keep it fresh</span></>} />

      <SeoGuide s={SEO} />


      <DvFaq n="07" total={T} title={<>{'Local SEO '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="Local SEO" title={<>{'Get a free '}<span className="it">local check</span></>} lead="Tell us your business and the area you serve. We’ll check where you show on the map and reply with the quickest wins." ask="Which area and services matter most?" extra={['site', 'Business name or website']}
        groups={[
          ['Locations', 'locations', 'radio', [['one', 'One', true], ['2-5', '2–5'], ['6+', '6 or more'], ['area', 'Service area, no shop']]],
        ]} cta="Check my listing" />

      <MkSiblings pick={['seo', 'google-ads', 'ai-search-optimization', 'social-media-marketing', 'web-analytics-data-tracking', 'content-strategy']} />

      <CtaBand title={<>{'Win your '}<span className="it">local market.</span></>} text="Book a free 30-minute call. We’ll show where you appear on the map today and what it takes to reach the top three." cta="Get a free local check" />
      <DvSticky label="Get a free local check" />
    </SvcPage>
  );
}

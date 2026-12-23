import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { MkCrumb, MkNav, MkSiblings, MkModels, MkHonest, MkProve } from '@/components/svc/mkt/MkKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { MKT_SEO } from '@/components/svc/mkt/mktSeo';

const SEO = MKT_SEO['linkedin-ads'];
export const metadata = seoMeta(SEO);

const T = '08';

const FILTERS = [
  ['Job title', 'Head of Finance, CFO'],
  ['Company size', '50–500 staff'],
  ['Industry', 'Software, IT services'],
  ['Region', 'UK & Ireland'],
];

const WHO = [
  ['B2B SaaS', 'Trials, demos and expansion into target accounts.'],
  ['Professional services', 'Consultancies, agencies, legal and finance firms.'],
  ['Recruitment & HR', 'Reach hiring managers and candidates by role.'],
  ['Enterprise tech', 'Long sales cycles with many people in the buying group.'],
];

const FORMATS = [
  ['Lead gen forms', 'Pre-filled forms inside LinkedIn. Fewer clicks, more leads.', 'in-form'],
  ['Document ads', 'A guide or report people can read in the feed, unlocked with a form.', 'doc'],
  ['Thought leader ads', 'Your founder’s or expert’s own posts, promoted to the right audience.', 'person'],
  ['Conversation ads', 'A message in the inbox with clear choices: book, download, learn.', 'chat'],
  ['Video & single image', 'Simple, clear ads that build awareness inside target accounts.', 'media'],
];

const ABM = [
  ['Target list', 'Your ideal accounts, uploaded and matched'],
  ['Warm up', 'Thought leader and video ads build familiarity'],
  ['Convert', 'Lead forms and offers for engaged accounts'],
  ['CRM sync', 'Leads land in HubSpot or Salesforce with source'],
];

const FAQ = [
  ['Isn’t LinkedIn too expensive?', 'Clicks cost more than on other platforms, but the audience is precise. For high-value B2B deals, a few qualified leads can pay for the whole campaign. We judge it on pipeline, not cost per click.'],
  ['What budget do we need?', 'Enough to reach your audience several times a month. It depends on audience size and goal; we recommend a starting budget in your plan. Ad spend is paid straight to LinkedIn.'],
  ['Can you connect leads to our CRM?', 'Yes. We sync lead forms to HubSpot, Salesforce or your CRM, so sales sees every lead with its campaign and ad.'],
  ['Do you write the ads and offers?', 'Yes. We write ads, plan offers like guides or audits, and design document ads and creative in-house.'],
  ['How do you measure success?', 'Qualified leads, meetings booked and pipeline created from LinkedIn — tracked in your CRM, not just in the ad platform.'],
  ['Do you guarantee leads?', 'No. We guarantee careful targeting, steady testing and honest reporting against your baseline.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function LinkedinAdsPage() {
  return (
    <SvcPage body="page-dv page-mk page-li">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Digital marketing', '/services/digital-marketing'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — an audience builder narrowing to the right decision-makers. */}
      <section className="dv-hero">
        <MkCrumb current="LinkedIn Ads" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'LinkedIn ads that reach the people '}<span className="it">who sign off.</span></h1>
            <p className="dv-hero__lead" data-reveal="">LinkedIn Ads for B2B and SaaS: target decision-makers by job title, company and industry, then follow every lead through to pipeline in your CRM.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a free LinkedIn plan</DvBtn>
              <DvBtn href="#abm" ghost>Account-based approach ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'B2B & SaaS focus', 'HubSpot · Salesforce sync', 'Measured in pipeline']} />
          </div>
          <div className="li-aud" data-reveal="scale" aria-label="Sample audience builder narrowing to decision-makers">
            <div className="li-aud__hd mono"><span>Audience builder</span><em>Sample</em></div>
            <div className="li-aud__filters">
              {FILTERS.map(([k, v], i) => (
                <div key={k} className="li-f" style={{ '--i': i }}><span className="mono">{k}</span><b>{v}</b><i aria-hidden="true">✓</i></div>
              ))}
            </div>
            <div className="li-aud__size">
              <span className="mono">Audience size</span>
              <div className="li-aud__num" aria-hidden="true"><span>Millions</span><span>Thousands</span><span>The right few</span></div>
              <div className="li-aud__bar" aria-hidden="true"><i></i></div>
            </div>
            <div className="li-post">
              <div className="li-post__hd"><span className="li-post__av" aria-hidden="true"></span><div><b>YourBrand</b><span className="mono">Promoted</span></div></div>
              <p>Finance leaders: close the month in 3 days, not 10. Get the free playbook.</p>
              <span className="li-post__btn">Download</span>
            </div>
          </div>
        </div>
      </section>

      <MkNav current="linkedin-ads" />


      <SeoAnswer s={SEO} />

      {/* 01 — Who it's for. */}
      <section className="section wrap">
        <DvHead n="01" total={T} label="Who it’s for" title={<>{'Best when one deal '}<span className="it">is worth a lot</span></>} lead="LinkedIn costs more per click, so it pays when your deals are valuable and your buyers are easy to describe." />
        <div className="li-who">
          {WHO.map(([t, p], i) => (
            <div key={t} className="li-who__c dv-card" data-reveal="" style={{ '--d': `${i * 0.06}s` }}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — Formats. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="Ad formats" title={<>{'Formats that '}<span className="it">earn the lead</span></>} lead="We match the format to the offer and the stage of the buyer. Most campaigns use two or three." />
        <div className="li-formats">
          {FORMATS.map(([t, p, k], i) => (
            <div key={t} className="li-fmt" data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <span className={`li-fmt__ic li-fmt__ic--${k}`} aria-hidden="true"><i></i><i></i><i></i></span>
              <b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Account-based flow. */}
      <section className="section wrap" id="abm">
        <DvHead n="03" total={T} label="Account-based marketing" title={<>{'From target list '}<span className="it">to pipeline</span></>} lead="For bigger deals we start from the accounts you want, not from a broad audience — and keep sales in the loop." />
        <div className="li-abm" data-reveal="">
          {ABM.map(([t, p], i) => (
            <div key={t} className="li-abm__s" style={{ '--i': i }}>
              <span className="li-abm__c mono">{String(i + 1).padStart(2, '0')}</span>
              <b>{t}</b><p>{p}</p>
            </div>
          ))}
          <div className="li-abm__track" aria-hidden="true"><i></i></div>
        </div>
      </section>

      <MkHonest n="04" total={T} />

      <MkProve n="05" total={T} kpis={['Cost per qualified lead', 'Lead-to-meeting rate', 'Pipeline created from LinkedIn', 'Target accounts engaged', 'Revenue closed from LinkedIn leads']} />

      <MkModels n="06" total={T} title={<>{'Plan first, '}<span className="it">then launch</span></>} />

      <SeoGuide s={SEO} />


      <DvFaq n="07" total={T} title={<>{'LinkedIn Ads '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="LinkedIn Ads" title={<>{'Get a free '}<span className="it">LinkedIn plan</span></>} lead="Tell us who you sell to and what a deal is worth. We’ll reply with an audience, an offer idea and a time for a free call." ask="Who are your ideal buyers?" extra={['site', 'Company website']}
        groups={[
          ['Average deal size', 'deal', 'radio', [['lt5k', 'Under £5k', true], ['5-50k', '£5k–50k'], ['50k+', '£50k+']]],
          ['CRM', 'crm', 'radio', [['hubspot', 'HubSpot', true], ['salesforce', 'Salesforce'], ['other', 'Other'], ['none', 'None']]],
        ]} cta="Get my plan" />

      <MkSiblings pick={['content-strategy', 'seo', 'web-analytics-data-tracking', 'conversion-rate-optimization', 'google-ads', 'email-sms-marketing']} />

      <CtaBand title={<>{'Fewer clicks. '}<span className="it">Better deals.</span></>} text="Book a free 30-minute call. We’ll size your audience, suggest an offer and send a fixed quote." cta="Get a free LinkedIn plan" />
      <DvSticky label="Get a free LinkedIn plan" />
    </SvcPage>
  );
}

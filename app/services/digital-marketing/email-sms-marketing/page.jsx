import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { MkCrumb, MkNav, MkSiblings, MkModels, MkHonest, MkProve, MkIsYou } from '@/components/svc/mkt/MkKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { MKT_SEO } from '@/components/svc/mkt/mktSeo';

const SEO = MKT_SEO['email-sms-marketing'];
export const metadata = seoMeta(SEO);

const T = '08';

const PROBLEMS = [
  ['We only email when there’s a sale.', 'Automated flows that run every day: welcome, cart, post-purchase and win-back.'],
  ['Half our emails land in spam.', 'Domain authentication, list cleaning and sending habits that inboxes trust.'],
  ['Everyone gets the same message.', 'Segments by behaviour and purchase, so messages match where each person is.'],
  ['Our emails look dated.', 'Templates designed by our team, on brand and easy to read on a phone.'],
];

const FLOWS = [
  ['Welcome', 'New subscriber', ['Day 0', 'Day 2', 'Day 5'], 'Introduce the brand and the best sellers'],
  ['Abandoned cart', 'Left items in cart', ['1 hour', '1 day', 'SMS'], 'Remind, answer doubts, make it easy'],
  ['Browse abandonment', 'Viewed, didn’t add', ['4 hours', '2 days'], 'Show the product again with reviews'],
  ['Post-purchase', 'First order placed', ['Thanks', 'How to use', 'Review ask'], 'Turn a first order into a second'],
  ['Win-back', 'No order in 90 days', ['Check-in', 'Offer', 'Last call'], 'Bring lapsed customers back'],
  ['Lead nurture (B2B)', 'Downloaded a guide', ['Week 1', 'Week 2', 'Sales hand-off'], 'Warm up leads before sales calls'],
];

const TOOLS = ['Klaviyo', 'HubSpot', 'Mailchimp', 'ActiveCampaign', 'Shopify Email', 'Postscript', 'Attentive', 'Brevo'];

const FAQ = [
  ['Which email platform should we use?', 'For online stores, usually Klaviyo. For B2B, often HubSpot or ActiveCampaign. We work in most major tools and will recommend one if you’re choosing.'],
  ['Do you design the emails?', 'Yes. Our designers create on-brand templates that are easy to read on phones, and our writers handle the copy.'],
  ['Is SMS worth it?', 'For many stores, yes, especially for cart reminders and launches. We add SMS where it fits and always follow consent rules.'],
  ['How do you stop emails going to spam?', 'We set up domain authentication (SPF, DKIM, DMARC), clean the list, warm up sending and watch inbox placement.'],
  ['Can you connect AI to our emails?', 'Yes. Product recommendations, smart send times and AI-assisted content can be added, and our AI team can build custom automation.'],
  ['How do you measure results?', 'Revenue or leads from each flow and campaign, measured in your platform and checked against your store or CRM.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function EmailSmsPage() {
  return (
    <SvcPage body="page-dv page-mk page-em">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Digital marketing', '/services/digital-marketing'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — a lifecycle flow: cart abandoned → email → SMS → order. */}
      <section className="dv-hero">
        <MkCrumb current="Email, SMS & automation" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'Email and SMS marketing: sales that arrive '}<span className="it">while you sleep.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Email, SMS and marketing automation that bring buyers back on their own — welcome, cart, post-purchase and win-back flows, designed in-house and measured in revenue.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a free flow audit</DvBtn>
              <DvBtn href="#flows" ghost>Flows we build ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Klaviyo · HubSpot · more', 'Designed in-house', 'Measured in revenue']} />
          </div>
          <div className="em-flow" data-reveal="scale" aria-label="Sample abandoned cart flow">
            <div className="em-flow__hd mono"><span>Flow · abandoned cart</span><em>Sample</em></div>
            <div className="em-n em-n--trig" style={{ '--i': 0 }}><span className="mono">Trigger</span><b>Left 2 items in cart</b></div>
            <span className="em-w mono" style={{ '--i': 1 }}>wait 1 hour</span>
            <div className="em-mail" style={{ '--i': 2 }}>
              <span className="mono">Email · subject</span><b>Still thinking it over?</b>
              <div className="em-mail__body" aria-hidden="true"><i className="em-mail__img"></i><span><i></i><i className="s"></i><em>Back to cart</em></span></div>
            </div>
            <span className="em-w mono" style={{ '--i': 3 }}>no order after 1 day</span>
            <div className="em-sms" style={{ '--i': 4 }}><span className="mono">SMS</span><p>Your cart’s saved! Free delivery ends tonight 👉 yourbrand.co/cart</p></div>
            <div className="em-n em-n--done" style={{ '--i': 5 }}><span className="mono">Result</span><b>✓ Order placed</b></div>
          </div>
        </div>
      </section>

      <MkNav current="email-sms-marketing" />


      <SeoAnswer s={SEO} />

      <MkIsYou n="01" total={T} title={<>{'Your list is '}<span className="it">worth more</span></>} lead="The people who already know you are the cheapest sales you’ll ever make. These are the usual blockers." items={PROBLEMS} />

      {/* 02 — Flows. */}
      <section className="section wrap" id="flows">
        <DvHead n="02" total={T} label="Flows we build" title={<>{'Set up once, '}<span className="it">earning every day</span></>} lead="Automated flows usually do the heavy lifting. Campaigns and newsletters sit on top." />
        <div className="em-flows">
          {FLOWS.map(([t, trig, steps, p], i) => (
            <div key={t} className="em-fl dv-card" data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <span className="em-fl__trig mono">When · {trig}</span>
              <b>{t}</b>
              <div className="em-fl__steps">{steps.map((s, j) => <span key={s} className="mono" style={{ '--j': j }}>{s}</span>)}</div>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Deliverability + tools. */}
      <section className="section wrap">
        <div className="em-del">
          <div>
            <DvHead n="03" total={T} label="Inbox, not spam" title={<>{'Built to '}<span className="it">get delivered</span></>} />
            <p className="em-del__p">The best email is worthless in a spam folder. We fix the technical setup first, then keep the list healthy.</p>
            <div className="em-tools">{TOOLS.map((x) => <span key={x}>{x}</span>)}</div>
          </div>
          <ul className="em-checks dv-card" data-reveal="" aria-label="Deliverability checklist">
            {[['SPF, DKIM & DMARC', 'Your domain proves it’s really you'], ['List cleaning', 'Bounces and inactive contacts removed'], ['Consent & preferences', 'Clear opt-in, easy opt-out, GDPR-friendly'], ['Sending warm-up', 'Volume raised gradually on new domains'], ['Inbox monitoring', 'Placement and complaints watched weekly']].map(([t, p], i) => (
              <li key={t} style={{ '--i': i }}><span className="em-checks__b" aria-hidden="true">✓</span><div><b>{t}</b><p>{p}</p></div></li>
            ))}
          </ul>
        </div>
      </section>

      <MkHonest n="04" total={T} />

      <MkProve n="05" total={T} kpis={['Revenue from flows and campaigns', 'Share of store revenue from email & SMS', 'Inbox placement and spam rate', 'Click rate by flow', 'Repeat purchase rate']} />

      <MkModels n="06" total={T} title={<>{'Fix the flows, '}<span className="it">then grow</span></>} />

      <SeoGuide s={SEO} />


      <DvFaq n="07" total={T} title={<>{'Email & SMS '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="Email, SMS & automation" title={<>{'Get a free '}<span className="it">flow audit</span></>} lead="Tell us your platform and list size. We’ll check which flows are missing and reply with the quickest wins." ask="What do you want email and SMS to do?" extra={['site', 'Your website or store']}
        groups={[
          ['Platform', 'platform', 'radio', [['klaviyo', 'Klaviyo', true], ['hubspot', 'HubSpot'], ['mailchimp', 'Mailchimp'], ['other', 'Other'], ['none', 'None yet']]],
          ['List size', 'list', 'radio', [['lt5k', 'Under 5k', true], ['5-50k', '5k–50k'], ['50k+', '50k+']]],
        ]} cta="Audit my flows" />

      <MkSiblings pick={['ecommerce-growth-marketing', 'meta-ads', 'conversion-rate-optimization', 'web-analytics-data-tracking', 'content-strategy', 'social-media-marketing']} />

      <CtaBand title={<>{'Your list, '}<span className="it">working daily.</span></>} text="Book a free 30-minute call. We’ll review your flows and show which ones would earn the most first." cta="Get a free flow audit" />
      <DvSticky label="Get a free flow audit" />
    </SvcPage>
  );
}

import SvcPage from '@/components/svc/SvcPage';
import { SvcHero, SHead, Faq, CtaBand, MidCta, Related, Plans, Btn, PHONE } from '@/components/svc/Blocks';

const TITLE = 'Aiva — AI Voice Agent & AI Receptionist with CRM | Buildaze';
const DESC = 'Aiva is an AI voice agent by Buildaze: answers every call 24/7, books and reschedules appointments, and logs each call in your own CRM and app.';
const URL = 'https://buildaze.com/ai-voice-agent';

export const metadata = {
  title: TITLE,
  description: DESC,
  keywords: ['Aiva', 'Aiva AI voice agent', 'AI voice agent', 'AI receptionist', 'AI phone answering service', 'AI appointment booking', 'voice AI for small business', 'AI call answering with CRM'],
  alternates: { canonical: '/ai-voice-agent' },
  openGraph: { type: 'website', url: URL, title: 'Aiva — AI Voice Agent + CRM, built for your business', description: DESC, images: ['/brand/og-image.png'] },
  twitter: { card: 'summary_large_image', title: 'Aiva — AI Voice Agent + CRM by Buildaze', description: DESC, images: ['/brand/og-image.png'] },
};

// Eight jobs the agent takes off your team — each card shows a call moment.
const JOBS = [
  ['Answers', 'every call', '“Hi, are you open on Sunday?”', 'Picked up on the first ring, day or night.', ''],
  ['Books', 'appointments', '“Can I come in Friday afternoon?”', 'Checks live slots and books 4:30 pm.', 'sun'],
  ['Moves &', 'cancels', '“I need to move Tuesday.”', 'Moved to Thursday 11:00, slot freed.', ''],
  ['Shares your', 'schedule', '“What times do you have this week?”', 'Reads out open times, services and prices.', 'paper'],
  ['Sends', 'reminders', '24 hours before every booking', 'Confirmations and reminders by text.', ''],
  ['Captures', 'every lead', '“I want a quote for a big job.”', 'Name, number and need saved to your CRM.', 'sun'],
  ['Hands over', 'to your team', '“Can I speak to someone?”', 'Transfers with the full context.', ''],
  ['Summarises', 'each call', 'After every call', 'Summary and transcript in your dashboard.', 'paper'],
];

// How we build YOUR agent — sticky stacking cards.
const BUILD = [
  ['01', 'We learn', 'your business', 'A free call where we map your services, prices, hours, booking rules and the questions your customers ask every day.', 'From you', 'One call', 'wave', ''],
  ['02', 'We write', 'your call script', 'Greeting, tone and voice, the questions it must ask, what it can promise and when it hands over. Written for your business, not copied from a template.', 'Built for', 'Your rules', 'timeline', 'paper'],
  ['03', 'We connect', 'your CRM & apps', 'Your phone number, calendar or booking tool, CRM, web app and mobile app, with logins for your team.', 'Includes', 'Web + mobile', 'rays', 'sun'],
  ['04', 'We test,', 'launch & tune', 'Tested on real call scenarios, launched, then improved from your first weeks of real calls, with 30 days of support.', 'After launch', '30 days support', 'phase', ''],
];

// Comparison: y yes, n no, p partly / depends.
const CMP_COLS = ['Aiva by Buildaze', 'Generic AI voice bot', 'Human receptionist', 'Voicemail'];
const CMP = [
  ['Answers 24/7, weekends included', ['y', 'y', 'n', 'p']],
  ['Built around your services, prices & rules', ['y', 'n', 'y', 'n']],
  ['Books, reschedules & cancels on the call', ['y', 'p', 'y', 'n']],
  ['Sends confirmations & reminders', ['y', 'p', 'p', 'n']],
  ['CRM, web app & mobile app included', ['y', 'n', 'n', 'n']],
  ['Handles many calls at the same time', ['y', 'y', 'n', 'p']],
  ['Tuned from your real calls', ['y', 'n', 'p', 'n']],
  ['Hands sensitive calls to a person', ['y', 'p', 'y', 'n']],
  ['Monthly cost', ['Less than one hire', 'Low, but generic', 'Full salary', 'Free, but you lose callers']],
];
const MARK = { y: ['✓', 'Yes'], n: ['✕', 'No'], p: ['~', 'Partly'] };

const INDUSTRIES = [
  ['Clinics &', 'dentists', 'Appointments · Recalls · Reminders', 'Books and moves appointments, answers insurance and opening-hour questions, and sends reminders that cut no-shows.', ['New patient bookings', 'Reschedules & cancellations', 'Reminder texts', 'Urgent calls to staff'], 'dither'],
  ['Salons &', 'spas', 'Bookings · Stylists · Services', 'Takes bookings for the right service and stylist while every chair is busy, and fills cancelled slots.', ['Service & stylist booking', 'Price questions', 'Cancellation fill-ins', 'Rebooking reminders'], 'rays'],
  ['Home', 'services', 'Jobs · Quotes · Call-outs', 'Plumbers, cleaners, HVAC and electricians: captures the job, the address and urgency while your team is on site.', ['Job intake', 'Quote requests', 'Emergency routing', 'Visit reminders'], 'timeline'],
  ['Real', 'estate', 'Leads · Viewings · Follow-ups', 'Qualifies buyers and renters, books viewings and passes hot leads to the right agent.', ['Lead qualification', 'Viewing bookings', 'Listing questions', 'Agent handover'], 'eclipse'],
  ['Restaurants &', 'hospitality', 'Reservations · Hours · Events', 'Takes reservations and changes, answers menu and opening-hour questions, and logs event enquiries.', ['Table reservations', 'Changes & no-shows', 'Menu & hours', 'Event enquiries'], 'wave'],
  ['Agencies &', 'firms', 'Consultations · Intake · Routing', 'Books consultations, runs your intake questions and routes each caller to the right person.', ['Consultation booking', 'Intake questions', 'Call routing', 'Follow-up reminders'], 'phase'],
];

const FAQS = [
  ['What is Aiva?', 'Aiva is Buildaze’s AI voice agent. It answers your phone in a natural voice, understands what the caller needs and takes action, such as booking an appointment, answering a question or passing the call to your team, and logs every call in your own CRM, web app and mobile app.'],
  ['Is Aiva a ready-made bot you give to every business?', 'No. Every Aiva agent is custom-built. We set it up around your services, prices, opening hours, booking rules, tone of voice and the information you need from each caller. Two businesses never get the same agent.'],
  ['What exactly is included?', 'The Aiva voice agent, a CRM, a web app your team logs into and a mobile app to check everything on the go: daily queries, call minutes, bookings, cancellations, summaries and transcripts.'],
  ['Can it book, reschedule and cancel appointments?', 'Yes. It checks live availability, books the slot while the caller is on the line, moves or cancels existing bookings and sends confirmation and reminder messages.'],
  ['Does it work with my calendar or booking software?', 'Often yes, if your tool offers a supported connection. If it doesn’t, the built-in CRM and booking calendar handle it. We confirm this on the free demo call.'],
  ['What happens when the agent can’t help?', 'It hands the call or request to your team with the details already captured, so nobody has to ask the customer twice.'],
  ['Is it affordable for a small business?', 'Yes. Small businesses get the full product set up for them for less than the cost of hiring one receptionist, and it grows with you. You get a fixed quote after the demo.'],
  ['Can it handle high call volumes for an enterprise?', 'Yes. It answers many calls at the same time, and for larger teams we add multiple locations, user roles, reporting, custom workflows and integrations with your systems.'],
  ['How long does setup take?', 'Most agents go live within a few weeks, depending on your services, integrations and testing. The exact timeline is in your fixed quote.'],
  ['What happens after we go live?', 'We review real calls, tune the answers and include 30 days of support. After that you can add more from Buildaze, like a website, marketing or automation, as your business grows.'],
];

const LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Aiva — AI Voice Agent with CRM',
      alternateName: ['Aiva', 'Aiva AI Voice Agent'],
      brand: { '@type': 'Brand', name: 'Aiva' },
      serviceType: 'AI voice agent and AI receptionist',
      description: DESC,
      url: URL,
      provider: { '@type': 'Organization', name: 'Buildaze', url: 'https://buildaze.com' },
      areaServed: 'Worldwide',
      audience: { '@type': 'BusinessAudience', name: 'Small businesses and enterprises' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://buildaze.com/' },
        { '@type': 'ListItem', position: 2, name: 'AI & chatbots', item: 'https://buildaze.com/services/ai-development' },
        { '@type': 'ListItem', position: 3, name: 'Aiva AI Voice Agent', item: URL },
      ],
    },
  ],
};

export default function VoiceAgentPage() {
  return (
    <SvcPage body="page-voice" current="Voice">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />

      <SvcHero
        parent={['AI & chatbots', '/services/ai-development']}
        crumb="Aiva"
        title={<><span className="sr-only">Aiva, the AI voice agent with CRM: </span>{'Meet Aiva.'}<br /><span className="it">Every call, answered.</span></>}
        kicker="(Product) — Aiva · AI Voice Agent + CRM"
        lead="Aiva is a custom-built AI voice agent that answers your calls 24/7, books, reschedules and cancels appointments and sends reminders, with your own CRM, web app and mobile app. Designed around how your business works."
        primary="Book a free demo"
        secondary="Hear a sample call ↓"
        secondaryHref="#call"
        liquid
        chips={[['How it’s built', '#build'], ['Compare options', '#compare'], ['CRM & apps', '#dashboard'], ['Pricing', '#pricing']]}
      />

      <div className="tapes" aria-hidden="true">
        <div className="tape" data-marquee=""><div className="marquee__track" style={{ '--speed': '36s' }}><span className="tape__item">{'Answers 24/7 '}<span className="tape__star">✺</span>{' Books '}<span className="tape__star">✺</span>{' Reschedules '}<span className="tape__star">✺</span>{' Cancels '}<span className="tape__star">✺</span>{' Reminds '}<span className="tape__star">✺</span>{' CRM '}<span className="tape__star">✺</span>{' Web app '}<span className="tape__star">✺</span>{' Mobile app '}<span className="tape__star">✺</span></span></div></div>
        <div className="tape tape--b marquee--rev" data-marquee=""><div className="marquee__track" style={{ '--speed': '44s' }}><span className="tape__item">{'Aiva ✺ Built for your business ✺ Not a template bot ✺ Your services ✺ Your prices ✺ Your rules ✺ Your voice ✺ '}</span></div></div>
      </div>

      {/* Manifesto — the core promise: custom, not copy-paste. */}
      <section className="section wrap manifesto">
        <div className="manifesto__label mono muted" data-reveal="">(01) — Why it’s different<b>One agent. One business.</b></div>
        <div>
          <p className="manifesto__text" data-fill="">{'Most voice bots are '}<span className="dim">copy-paste.</span>{' We build your Aiva around your services '}<span className="pill pill--1"></span>{' prices and rules '}<span className="pill pill--2"></span>{' so every call sounds like '}<span className="it c-sun">your business.</span></p>
          <div className="manifesto__foot">
            <p data-reveal="">Aiva isn’t one voice agent handed to every client. We configure the script, voice, questions, booking logic and CRM for your business, so it collects exactly what you need from every caller.</p>
            <p data-reveal="" style={{ '--d': '.1s' }}>Small business or enterprise, you get the full Aiva product: the agent, a CRM, a web app and a mobile app, with a fixed quote after a free demo. <a className="ulink c-paper" href="/contact">Book your demo →</a></p>
          </div>
        </div>
      </section>

      {/* Sample call. */}
      <section className="section wrap" id="call">
        <div className="svc-ai split-2">
          <div>
            <h2 className="display fs-d3" data-split="">{'An AI receptionist that '}<span className="it c-sun">books.</span></h2>
            <p className="lead" data-reveal="" style={{ marginTop: '30px', maxWidth: '470px' }}>It talks like a friendly receptionist who knows your business by heart, and it never misses a call, even at 2 am or when your team is busy.</p>
            <ul className="svc-ai__list mono" data-reveal="">
              <li>Natural voice, no button menus</li>
              <li>Checks live availability</li>
              <li>Confirms and reminds automatically</li>
              <li>Every call logged in your CRM</li>
            </ul>
            <div className="vcta" data-reveal=""><Btn href="/contact">Hear it for your business</Btn></div>
          </div>
          <div className="chat vcall" data-reveal="scale" data-tilt="" aria-label="Example phone call answered by Aiva">
            <div className="chat__bar mono vcall__bar"><span className="dot"></span>Incoming call · Aiva<span className="vcall__wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></div>
            <div className="chat__msg">Hi, thanks for calling. How can I help you today?</div>
            <div className="chat__msg chat__msg--u">I’d like to book a cleaning for Friday afternoon.</div>
            <div className="chat__msg">Friday I have 2:00 or 4:30 pm. Which suits you?</div>
            <div className="chat__msg chat__msg--u">4:30 please. Can you also move my Tuesday visit?</div>
            <div className="chat__msg">Done ✓ Friday 4:30 is booked and Tuesday is moved to Thursday at 11. I’ve texted you both.</div>
            <div className="chat__msg chat__msg--sys mono">✉ Reminder scheduled · 24h before · saved to CRM</div>
          </div>
        </div>
      </section>

      {/* Product facts. */}
      <section className="section--tight wrap">
        <div className="stats">
          <div className="stat" data-reveal=""><div className="stat__v"><span data-count="24">24</span><sup>/7</sup></div><span className="mono">Calls answered</span></div>
          <div className="stat" data-reveal="" style={{ '--d': '.1s' }}><div className="stat__v"><span data-count="100">100</span><sup>%</sup></div><span className="mono">Custom-built per business</span></div>
          <div className="stat" data-reveal="" style={{ '--d': '.2s' }}><div className="stat__v"><span data-count="2">2</span><sup>apps</sup></div><span className="mono">Web + mobile CRM</span></div>
          <div className="stat" data-reveal="" style={{ '--d': '.3s' }}><div className="stat__v"><span data-count="30">30</span><sup>days</sup></div><span className="mono">Support after launch</span></div>
        </div>
      </section>

      {/* What it handles — pinned horizontal gallery (swipe on mobile). */}
      <section className="hscroll vjobs" data-hscroll="" id="features">
        <div className="hscroll__sticky">
          <div className="hscroll__head"><h2 data-split="">{'What Aiva '}<span className="it">handles</span></h2><div className="shead__meta mono" data-reveal=""><span>(02) — Keep scrolling</span><b>The calls your team repeats daily</b></div></div>
          <div className="hscroll__track">
            {JOBS.map(([a, b, said, did, tone], i) => (
              <article key={a + b} className={`hcard vjob${tone ? ` vjob--${tone}` : ''}`}>
                <span className="hcard__n">{String(i + 1).padStart(2, '0')}</span>
                <div className="vjob__face">
                  <h3>{`${a} `}<span className="it">{b}</span></h3>
                  <div className="vjob__said mono">{said}</div>
                  <div className="vjob__did"><span aria-hidden="true">✓</span>{did}</div>
                </div>
              </article>
            ))}
            <a className="hcard hcard--end" href="/contact"><div><b>Your<br />calls next</b><span className="it">Book a demo →</span></div></a>
          </div>
          <div className="hscroll__bar"><b></b></div>
        </div>
      </section>

      {/* Aiva CRM: web app + mobile app (illustrative data). */}
      <section className="section wrap" id="dashboard">
        <div className="svc-head">
          <h2 data-split="">{'The Aiva '}<span className="it">app</span></h2>
          <p className="lead" data-reveal="">Log in to the Aiva web app or mobile app and see every call, booking, reminder and minute in real time. Your team always knows what Aiva handled and what needs a person.</p>
        </div>
        <div className="vapp" data-reveal="scale">
          <div className="vapp__web" aria-label="Example Aiva CRM dashboard with illustrative data">
            <div className="swork__bar"><i></i><i></i><i></i><span className="mono">app.heyaiva.com · Overview</span></div>
            <div className="vapp__shell">
              <aside className="vapp__side" aria-hidden="true">
                <div className="vapp__logo"><span className="vapp__mark"><i></i><i></i><i></i></span>aiva</div>
                <nav className="vapp__nav mono">
                  {[['◱', 'Overview', 1], ['☏', 'Calls', 0], ['◷', 'Bookings', 0], ['◎', 'Contacts', 0], ['✉', 'Reminders', 0], ['⚙', 'Agent settings', 0]].map(([ic, t, on]) => (
                    <span key={t} className={on ? 'is-on' : ''}><b>{ic}</b>{t}</span>
                  ))}
                </nav>
                <div className="vapp__plan">
                  <span className="mono">Minutes this month</span>
                  <b>1,320 <small>/ 2,000</small></b>
                  <div className="vapp__meter"><i style={{ '--w': '66%' }}></i></div>
                </div>
              </aside>
              <div className="vapp__main">
                <div className="vapp__top">
                  <div><span className="mono muted">Tuesday · Example data</span><b>Today’s calls</b></div>
                  <span className="vapp__live mono"><i></i>Aiva is live</span>
                </div>
                <div className="vapp__kpis">
                  {[
                    ['Calls answered', '48', '+12%', '2,9 10,7 18,8 26,5 34,6 42,3 50,2'],
                    ['Bookings made', '17', '+5', '2,9 10,8 18,9 26,6 34,5 42,4 50,1'],
                    ['Minutes used', '132', 'Avg 2:45', '2,6 10,7 18,5 26,6 34,4 42,5 50,3'],
                    ['Missed calls', '0', 'All answered', '2,5 10,5 18,5 26,5 34,5 42,5 50,5'],
                  ].map(([k, v, d, pts], i) => (
                    <div key={k} className={`vapp__kpi${i === 1 ? ' is-hi' : ''}`}>
                      <span className="mono">{k}</span>
                      <b data-count={v}>{v}</b>
                      <div className="vapp__kpif"><small className="mono">{d}</small><svg viewBox="0 0 52 11" aria-hidden="true"><polyline points={pts} /></svg></div>
                    </div>
                  ))}
                </div>
                <div className="vapp__grid">
                  <div className="vapp__card">
                    <div className="vapp__ch"><b>Calls by hour</b><span className="mono muted">8 am – 7 pm</span></div>
                    <div className="vapp__bars" aria-hidden="true">
                      {[3, 6, 8, 5, 4, 7, 9, 6, 4, 3, 2, 1].map((h, i) => (
                        <span key={i} style={{ '--h': `${h * 10}%`, '--i': i }} className={i === 6 ? 'is-peak' : ''}><i></i><small className="mono">{i + 8 > 12 ? i - 4 : i + 8}</small></span>
                      ))}
                    </div>
                  </div>
                  <div className="vapp__card vapp__call">
                    <div className="vapp__ch"><b>Live call</b><span className="mono vapp__timer">01:24</span></div>
                    <div className="vapp__caller"><span className="vapp__av">JM</span><div><b>New caller</b><small className="mono muted">+1 ••• ••• 4821</small></div></div>
                    <div className="vapp__wave" aria-hidden="true">{Array.from({ length: 28 }).map((_, i) => <i key={i} style={{ '--i': i }}></i>)}</div>
                    <div className="vapp__intent mono"><span>Intent · Booking</span><span>Cleaning · Fri pm</span></div>
                  </div>
                </div>
                <div className="vapp__grid vapp__grid--b">
                  <div className="vapp__card">
                    <div className="vapp__ch"><b>Recent calls</b><span className="mono muted">Summaries ready</span></div>
                    <div className="vapp__rows">
                      {[
                        ['09:12', 'Sara K.', 'New booking', 'Fri 4:30 pm booked', '2:41', 'ok'],
                        ['09:26', 'Omar R.', 'Rescheduled', 'Tue → Thu 11:00', '1:58', 'ok'],
                        ['09:41', 'New caller', 'Question', 'Parking & hours', '0:52', 'info'],
                        ['10:03', 'Lena P.', 'Cancelled', 'Wed 2 pm slot freed', '1:12', 'warn'],
                        ['10:18', 'David M.', 'Handed over', 'Group quote → team', '3:05', 'hand'],
                      ].map(([t, who, k, d, dur, s]) => (
                        <div key={t} className="vapp__row"><span className="mono muted">{t}</span><span className="vapp__who">{who}</span><span className={`vapp__tag vapp__tag--${s}`}>{k}</span><span className="vapp__d">{d}</span><span className="mono muted vapp__dur">{dur}</span></div>
                      ))}
                    </div>
                  </div>
                  <div className="vapp__card">
                    <div className="vapp__ch"><b>Coming up</b><span className="mono muted">Reminders</span></div>
                    <div className="vapp__next">
                      {[['Fri', '4:30', 'Cleaning', 'Sent'], ['Thu', '11:00', 'Check-up', 'Sent'], ['Thu', '2:15', 'Whitening', 'Tomorrow']].map(([d, t, s, r]) => (
                        <div key={d + t}><span className="vapp__date mono"><small>{d}</small>{t}</span><span>{s}</span><small className={`mono${r === 'Sent' ? ' is-sent' : ''}`}>{r === 'Sent' ? '✓ ' : '◷ '}{r}</small></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="vapp__phone" aria-hidden="true">
            <div className="vapp__screen">
              <div className="vapp__status mono"><span>9:41</span><span>●●●</span></div>
              <div className="vapp__mhead"><span className="vapp__logo"><span className="vapp__mark"><i></i><i></i><i></i></span>aiva</span><span className="vapp__bell mono">3</span></div>
              <span className="mono muted">Today</span>
              <b className="vapp__big">48 <small>calls</small></b>
              <div className="vapp__mbars">{[4, 7, 5, 9, 6, 8, 3].map((h, i) => <i key={i} style={{ '--h': `${h * 10}%` }}></i>)}</div>
              <div className="vapp__note"><span className="vapp__dot"></span><div><b>New booking</b><small className="mono">Sara K. · Fri 4:30 pm</small></div></div>
              <div className="vapp__note"><span className="vapp__dot vapp__dot--b"></span><div><b>Reminder sent</b><small className="mono">Omar R. · Thu 11:00</small></div></div>
              <div className="vapp__note vapp__note--hand"><span className="vapp__dot vapp__dot--o"></span><div><b>Call back</b><small className="mono">David M. · group quote</small></div></div>
              <div className="vapp__tabs mono"><span className="is-on">Home</span><span>Calls</span><span>Bookings</span><span>More</span></div>
            </div>
          </div>
        </div>
        <ul className="vdash__feats mono" data-reveal="">
          <li>Live calls & summaries</li>
          <li>Call minutes & plan usage</li>
          <li>Bookings, reschedules & cancellations</li>
          <li>Reminders sent</li>
          <li>Contacts & customer history</li>
          <li>Team logins</li>
          <li>Web + iOS & Android app</li>
        </ul>
      </section>

      {/* How we build YOUR agent — stacking cards. */}
      <section className="section wrap" id="build">
        <SHead title={<>{'Your Aiva, '}<span className="it c-sun">built for you</span></>} meta="(03) — How we build your Aiva" b="Every setup is custom" rule />
        <div className="stack vstack" data-stack="" style={{ marginTop: '50px' }}>
          {BUILD.map(([n, a, b, p, k, v, art, tone]) => (
            <article key={n} className={`stack__card${tone ? ` stack__card--${tone}` : ''}`}>
              <div className="art"><svg data-art={art}></svg></div>
              <div className="stack__body">
                <span className={`mono${tone ? '' : ' muted'}`}>{n} — Step {Number(n)} of 4</span>
                <div><h3>{`${a} `}<span className="it">{b}</span></h3><p>{p}</p></div>
                <div className="stack__meta"><div><span className={`mono${tone ? '' : ' muted'}`}>{k}</span><b>{v}</b></div><div><span className={`mono${tone ? '' : ' muted'}`}>Price</span><b>Fixed quote</b></div></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <MidCta text="Want to hear it answer a call for your business? Book a free demo and we’ll set up a sample agent for your services." cta="Book a free demo" />

      {/* Comparison. */}
      <section className="section wrap" id="compare">
        <SHead title={<>{'How it '}<span className="it c-sun">compares</span></>} meta="(04) — Custom agent vs the alternatives" b="Honest side-by-side" rule />
        <div className="vcmp-wrap" data-reveal="">
          <table className="vcmp">
            <caption className="sr-only">Aiva AI voice agent compared with a generic AI voice bot, a human receptionist and voicemail</caption>
            <thead>
              <tr><th scope="col"><span className="mono muted">Feature</span></th>{CMP_COLS.map((c, i) => <th key={c} scope="col" className={i === 0 ? 'is-us' : ''}>{i === 0 ? <><span className="vcmp__badge mono">Recommended</span>{c}</> : c}</th>)}</tr>
            </thead>
            <tbody>
              {CMP.map(([f, vals]) => (
                <tr key={f}>
                  <th scope="row">{f}</th>
                  {vals.map((v, i) => (
                    <td key={i} className={i === 0 ? 'is-us' : ''}>
                      {MARK[v] ? <span className={`vcmp__m vcmp__m--${v}`} aria-label={MARK[v][1]}>{MARK[v][0]}</span> : <span className="vcmp__t">{v}</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mono muted vcmp__note" data-reveal="">✓ Yes · ~ Partly, depends on the tool · ✕ No<span className="vcmp__swipe"> · Swipe the table →</span></p>
      </section>

      {/* Small business vs enterprise. */}
      <section className="section wrap" id="fit">
        <SHead title={<>{'Small team or '}<span className="it c-sun">enterprise</span></>} meta="(05) — Same product, sized for you" rule />
        <div className="vfit">
          <div className="vfit__card vfit__card--sun" data-reveal="">
            <span className="mono">For small businesses</span>
            <h3>{'More for '}<span className="it">less.</span></h3>
            <p>A full receptionist, booking system and CRM for less than the cost of hiring one person. Stop losing customers to missed calls and spend your time on the work, not the phone.</p>
            <ul><li>Never miss a booking again</li><li>Agent, CRM, web app & mobile app included</li><li>Set up for you, nothing to configure</li><li>Grow with us: website, marketing & automation when you need them</li></ul>
            <Btn href="/contact" variant="btn--ink">Get a small business quote</Btn>
          </div>
          <div className="vfit__card" data-reveal="" style={{ '--d': '.1s' }}>
            <span className="mono">For large enterprises</span>
            <h3>{'Scale '}<span className="it c-sun">without hiring.</span></h3>
            <p>Handle high call volumes across locations and departments, with your own workflows, reporting and integrations, and keep your team for the calls that really need them.</p>
            <ul><li>Many calls at the same time</li><li>Multiple locations & departments</li><li>User roles, reporting & call analytics</li><li>Custom workflows & system integrations</li></ul>
            <Btn href="/contact">Talk to us about enterprise</Btn>
          </div>
        </div>
      </section>

      {/* Industries — same accordion as the homepage services list. */}
      <section className="section wrap" id="industries">
        <div className="svc-head">
          <h2 data-split="">{'AI phone answering for '}<span className="it">your industry</span></h2>
          <p className="lead" data-reveal="">Wherever calls turn into bookings. Pick your industry to see what the agent takes off your team. Don’t see yours? We build for any service business.</p>
        </div>
        <div className="acc" data-single="">
          {INDUSTRIES.map(([a, b, m, p, list, art], i) => (
            <div key={a + b} className={`acc__item${i === 0 ? ' is-open' : ''}`} data-reveal="">
              <button className="acc__head" type="button"><span className="mono">{String(i + 1).padStart(2, '0')}</span><span className="acc__t">{`${a} `}<span className="it">{b}</span></span><span className="mono">{m}</span><span className="acc__pm"></span></button>
              <div className="acc__body"><div><div className="acc__inner"><p>{p}<a className="svc-more" href="/contact">{'Get a demo for your business →'}</a></p><ul>{list.map((x, j) => <li key={x}>{`${x} `}<span>{String(j + 1).padStart(2, '0')}</span></li>)}</ul><div className="acc__vis"><svg data-art={art}></svg></div></div></div></div>
            </div>
          ))}
        </div>
      </section>

      <Plans
        title={<>{'Sized to your '}<span className="it">calls.</span></>}
        meta="(Pricing) — Fixed quote after a free demo"
        plans={[
          { tag: 'Small business', name: 'Starter', it: 'agent', text: 'One location that wants every call answered and booked without hiring.', items: ['Custom Aiva voice agent', 'CRM, web app & mobile app', 'Bookings & reminders'], price: 'Quote', small: 'after demo' },
          { tag: 'Growing team', name: 'Growth', it: 'agent', text: 'Busier phones, more services and a team that needs reports and handovers.', items: ['Everything in Starter', 'Team logins & handover', 'Monthly call review & tuning'], price: 'Quote', small: 'after demo' },
          { tag: 'Enterprise', name: 'Custom', it: 'enterprise', text: 'High volume, multiple locations and integrations with your own systems.', items: ['Multi-location & roles', 'Custom workflows', 'System integrations'], price: 'Custom', small: 'quote' },
        ]}
      />

      <Faq items={FAQS} title={<>{'Aiva '}<span className="it c-sun">questions</span></>} />

      <Related current="ai" title={<>{'Grow further '}<span className="it c-sun">with us</span></>} />

      <CtaBand
        title={<>{'Let Aiva take '}<br /><span className="it">your calls.</span></>}
        text={`Book a free demo. We’ll show you Aiva answering calls for your business, walk you through the CRM and apps, and send a fixed quote within 3 working days. Prefer the phone? Call ${PHONE}.`}
        cta="Book a free demo"
      />
    </SvcPage>
  );
}

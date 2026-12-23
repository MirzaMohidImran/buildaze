import SvcPage from '@/components/svc/SvcPage';
import { SvcHero, SHead, Process, Faq, CtaBand, Plans, MidCta, SERVICES } from '@/components/svc/Blocks';

const DESC = 'Design, web and app development, Shopify growth, AI chatbots and voice agents, and digital marketing — one Buildaze team, a fixed quote after a free call.';

export const metadata = {
  title: 'Our Services: Design, Development, Shopify & AI | Buildaze',
  description: DESC,
  alternates: { canonical: '/services' },
  openGraph: { type: 'website', title: 'Services — Buildaze', description: DESC, images: ['/brand/og-image.png'] },
};

const SUMMARY = {
  design: ['Brands, websites and apps that make your offer obvious and the next step easy.', ['UI/UX design', 'Branding', 'App design', 'Graphic design', 'Illustration']],
  development: ['Websites, apps and custom software scoped around your users and workflows.', ['Business websites', 'Web applications', 'Mobile apps', 'Dashboards', 'Custom software']],
  shopify: ['Store builds, conversion, checkout, speed and SEO for Shopify merchants.', ['Store design & build', 'Conversion optimisation', 'Shopify SEO', 'Performance', 'Migrations']],
  ai: ['Chatbots, voice agents and automation connected to your own data and tools.', ['AI chatbots', 'AI voice agents', 'Custom AI (RAG)', 'AI features in apps', 'Business automation']],
  marketing: ['SEO, paid ads and tracking that bring the right people — and prove it.', ['SEO', 'Google Ads', 'Meta Ads', 'Analytics & tracking', 'Email & SMS']],
};

const PROBLEMS = [
  ['◐', 'People visit but don’t enquire or buy', 'Your site or store needs clearer structure, messaging and conversion work.', '/services/design', 'Design'],
  ['⌁', 'Your site is slow, outdated or hard to edit', 'A rebuild on a modern stack with a CMS your team can actually use.', '/services/development', 'Development'],
  ['◰', 'Shopify traffic, but not enough sales', 'Find where the buying journey breaks — product page, cart or checkout.', '/shopify-growth-agency', 'Shopify'],
  ['◎', 'Your team answers the same questions all day', 'Aiva, our AI voice agent + CRM, answers every call, books appointments and sends reminders.', '/ai-voice-agent', 'Aiva'],
  ['↯', 'Customers can’t find you on Google', 'SEO, ads and tracking aimed at buyers already searching for you.', '/services/digital-marketing', 'Marketing'],
  ['✺', 'Not sure where to start?', 'Tell us the goal. We’ll recommend the smallest useful first step — even if it isn’t us.', '/contact', 'Free call'],
];

export default function ServicesPage() {
  return (
    <SvcPage body="page-svc-hub">
      <SvcHero
        title={<>{'Five services.'}<br /><span className="it">One team.</span></>}
        kicker="(Services) — Design · Build · Grow"
        lead="Design, development, Shopify, AI and marketing under one roof. Pick one service or combine them — you get one plan, one fixed quote and one point of contact."
        secondary="Find the right service ↓"
        secondaryHref="#start"
        chips={SERVICES.map((s) => [`${s.a} ${s.b}`, s.href])}
      />

      {/* Problem-first router: visitors pick their situation, not our jargon. */}
      <section className="section wrap" id="start">
        <SHead title={<>{'Start from your '}<span className="it c-sun">problem</span></>} meta="(Where to start) — Pick what sounds familiar" b="We’ll match the right service" />
        <div className="fgrid svc-problems">
          {PROBLEMS.map(([ico, t, p, href, tag], i) => (
            <a key={t} className={`ftile${i === 5 ? ' ftile--sun' : ''}`} href={href} data-reveal="" style={{ '--d': `${(i % 3) * 0.05}s` }}>
              <div className="ftile__ico">{ico}</div>
              <div><b>{t}</b><p>{p}</p><span className="mono svc-problems__go">{tag} →</span></div>
            </a>
          ))}
        </div>
      </section>

      {/* The five services as rich cards. */}
      <section className="section wrap" id="services">
        <div className="svc-head">
          <h2 data-split="">{'What we '}<span className="it">do</span></h2>
          <p className="lead" data-reveal="">Every service is run by the same senior team, so design, build and growth work fit together instead of being stitched across agencies.</p>
        </div>
        <div className="svc-cards">
          {SERVICES.map((s) => {
            const [text, items] = SUMMARY[s.slug];
            return (
              <a key={s.slug} className="svc-card" href={s.href} data-reveal="">
                <div className="svc-card__img art"><img className="ph" src={s.img} alt="" loading="lazy" /></div>
                <div className="svc-card__body">
                  <span className="mono muted">{s.n} — {s.cat}</span>
                  <h3>{`${s.a} `}<span className="it">{s.b}</span></h3>
                  <p>{text}</p>
                  <ul className="mono">{items.map((x) => <li key={x}>{x}</li>)}</ul>
                  <span className="svc-card__go">View service <i>→</i></span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <MidCta text="Need more than one? Most clients combine two or three services in a single plan — with one fixed quote." />

      <section className="section">
        <div className="wrap stats">
          <div className="stat" data-reveal=""><div className="stat__v"><span data-count="500">500</span><sup>+</sup></div><span className="mono">Projects delivered since 2019</span></div>
          <div className="stat" data-reveal="" style={{ '--d': '.1s' }}><div className="stat__v"><span data-count="5">5</span><sup>in 1</sup></div><span className="mono">Service lines, one team</span></div>
          <div className="stat" data-reveal="" style={{ '--d': '.2s' }}><div className="stat__v"><span data-count="300">300</span><sup>+</sup></div><span className="mono">Shopify projects</span></div>
          <div className="stat" data-reveal="" style={{ '--d': '.3s' }}><div className="stat__v"><span data-count="30">30</span><sup>days</sup></div><span className="mono">Support after every launch</span></div>
        </div>
      </section>

      <Process
        title={<>{'Four steps. '}<b>No surprises.</b></>}
        lead="The same clear process for every service: a plan before we start, a fixed quote, weekly updates and support after launch."
        steps={[
          ['Discover', <>{'Learn your '}<span className="it">goals</span></>, 'A free call to understand your business, users and the result you need.', 'Free call'],
          ['Scope', <>{'Fix the '}<span className="it">plan</span></>, 'You get a written scope, timeline and fixed quote within 3 working days.', '3 days'],
          ['Build', <>{'Design & '}<span className="it">build</span></>, 'Weekly progress you can click, review and comment on — no black box.', '2–10 weeks'],
          ['Launch', <>{'Launch & '}<span className="it">grow</span></>, 'We launch, test and hand over — with 30 days of free support included.', '30 days support'],
        ]}
      />

      <Plans
        title={<>{'Start '}<span className="it">small.</span><br />Scale when ready.</>}
        plans={[
          { tag: 'Fixed scope', name: 'Project', it: 'based', text: 'A defined website, store, app or AI build with a fixed scope and a fixed price.', items: ['Fixed scope & price', 'Two revision rounds', '30 days of support'], price: 'Fixed', small: 'quote' },
          { tag: 'Ongoing', name: 'Monthly', it: 'retainer', text: 'Dedicated hours every month for growth, new features, CRO and marketing.', items: ['Dedicated monthly hours', 'Priority support', 'Monthly reporting'], price: 'Monthly', small: 'scope' },
          { tag: 'Custom', name: 'Dedicated', it: 'team', text: 'A full Buildaze team working as an extension of yours.', items: ['A full cross-skilled team', 'Weekly planning', 'Flexible scope'], price: 'Custom', small: 'quote' },
        ]}
      />

      <Faq
        items={[
          ['Which service do I need?', 'Start from the problem, not the service. Tell us what isn’t working — fewer enquiries, slow site, low sales, too many support calls — and we’ll recommend the smallest useful first step on a free call.'],
          ['Can I combine services?', 'Yes, and most clients do. Design, development, Shopify, AI and marketing are run by one team, so you get one plan, one quote and one point of contact.'],
          ['How much does it cost?', 'Every project is quoted to its scope after a free call. We prefer a fixed quote, so the full cost is clear before any work begins; monthly and hourly work is also available.'],
          ['How long does a project take?', 'Most websites go live in 4–8 weeks; apps, stores and AI tools in 6–12. You get a written timeline with your quote.'],
          ['Do you work with clients outside your country?', 'Yes. We’re remote-first and work with businesses worldwide, with overlap hours for calls and weekly updates.'],
          ['What happens after launch?', 'Every project includes 30 days of free support. After that you can keep us on a monthly retainer for improvements, growth and maintenance.'],
        ]}
      />

      <CtaBand
        title={<>Not sure which<br /><span className="it">service?</span></>}
        text="Book a free 30-minute call. We’ll listen, ask the right questions and recommend the right fit — with a fixed quote in 3 working days."
      />
    </SvcPage>
  );
}

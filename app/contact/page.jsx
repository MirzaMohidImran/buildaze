import BtnIcon from '@/components/BtnIcon';
import BodyClass from '@/components/BodyClass';
import Header from '@/components/Header';
import Menu from '@/components/Menu';
import SiteChrome from '@/components/SiteChrome';
import ToTop from '@/components/ToTop';
import VespraScripts from '@/components/VespraScripts';

const TITLE = 'Contact Buildaze | Free Call & Fixed-Scope Quote';
const DESC = 'Contact Buildaze for web design, development, Shopify, AI or marketing. Call, text or WhatsApp +1 (415) 294-6773 or send a brief. Reply within 2 working hours.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: '/contact' },
  openGraph: { type: 'website', url: '/contact', siteName: 'Buildaze', title: TITLE, description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['What happens after I send this?', 'We read every message within 2 working hours and reply with a few questions. If it looks like a fit, we book a free 30-minute call, then send a written plan and quote within three working days.'],
  ['How much will my project cost?', 'It depends on the scope. After the call we write a scope and quote it, as a fixed price wherever possible. Hourly work is available for smaller jobs. There is no public price list because no two projects are the same.'],
  ['Can I start with something small?', 'Yes. Many clients start with an audit, a single page, a small fix or a few hours of work. Shopify enquiries can start with 3 free fixes from a Shopify developer.'],
  ['Do you sign NDAs?', 'Yes. Send yours over, or ask for ours.'],
  ['Do you have an office I can visit?', 'Buildaze is a remote-first team. We meet clients on video calls arranged in their time zone, across the US, UK, Europe, Australia and the Middle East.'],
];

const LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': 'https://www.buildaze.com/contact#webpage',
      url: 'https://www.buildaze.com/contact',
      name: TITLE,
      description: DESC,
      isPartOf: { '@id': 'https://www.buildaze.com/#website' },
      about: { '@id': 'https://www.buildaze.com/#organization' },
      inLanguage: 'en',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.buildaze.com/' },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://www.buildaze.com/contact' },
      ],
    },
    { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
};

export default function ContactPage() {
  return (
    <>
      <BodyClass name="page-contact" />
      <SiteChrome />
      <Header current="Contact" />
      <Menu />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      <main id="main">
        {" "}
        {" "}
        <section className="phero">
          {" "}
          <nav className="phero__crumb mono" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Contact</span></nav>
          {" "}
          <h1 className="phero__title" data-split="">{"Contact "}<span className="it">Buildaze.</span></h1>
          {" "}
        </section>
        {" "}
        <section className="section--tight wrap contact-grid">
          {" "}
          <div className="contact-info">
            {" "}
            <p className="lead" data-reveal="">Tell us what you want to build or grow: a website, Shopify store, app, AI chatbot or marketing. We reply to every message within 2 working hours, then book a free call.</p>
            {" "}
            <div data-reveal=""><span className="mono muted" style={{ display: "block", marginBottom: "10px" }}>Email</span><a className="big-link ulink" href="mailto:team@buildaze.com">team@buildaze.com</a></div>
            {" "}
            <div data-reveal=""><span className="mono muted" style={{ display: "block", marginBottom: "10px" }}>Call or text — weekdays 9–6, US time</span><a className="big-link ulink" href="tel:+14152946773">+1 (415) 294-6773</a></div>
            {" "}
            <div data-reveal=""><span className="mono muted" style={{ display: "block", marginBottom: "10px" }}>WhatsApp</span><a className="big-link ulink" href="https://wa.me/14152946773" target="_blank" rel="noopener">Message us on WhatsApp</a></div>
            {" "}
            <div className="chips mono" data-reveal=""><a className="chip" href="https://www.linkedin.com/company/buildaze" target="_blank" rel="noopener">LinkedIn ↗</a><a className="chip" href="https://www.instagram.com/buildaze" target="_blank" rel="noopener">Instagram ↗</a><a className="chip" href="https://www.facebook.com/people/Buildaze/61590512365408/" target="_blank" rel="noopener">Facebook ↗</a><a className="chip" href="https://clutch.co/profile/buildaze" target="_blank" rel="noopener">Clutch ↗</a></div>
            {" "}
          </div>
          {" "}
          <div className="form form--bordered" data-reveal="scale">
            {" "}
            <form data-form="" action="#" method="post" className="form__body">
              {" "}
              <span className="form__label mono">Free quote — 2 minutes</span>
              {" "}
              <div className="field"><input id="ct-name" name="name" type="text" placeholder=" " required autoComplete="name" /><label htmlFor="ct-name">Your name</label><span className="field__n mono">01</span><span className="field__err">Please tell us your name</span></div>
              {" "}
              <div className="field"><input id="ct-email" name="email" type="email" placeholder=" " required autoComplete="email" /><label htmlFor="ct-email">Email address</label><span className="field__n mono">02</span><span className="field__err">A valid email, please</span></div>
              {" "}
              <div className="field"><input id="ct-phone" name="phone" type="tel" placeholder=" " autoComplete="tel" /><label htmlFor="ct-phone">Phone or WhatsApp (optional)</label><span className="field__n mono">03</span></div>
              {" "}
              <div className="field"><input id="ct-company" name="company" type="text" placeholder=" " autoComplete="organization" /><label htmlFor="ct-company">Company or website (optional)</label><span className="field__n mono">04</span></div>
              {" "}
              <div className="field"><textarea id="ct-msg" name="message" placeholder=" " rows="3" required /><label htmlFor="ct-msg">What do you need help with?</label><span className="field__n mono">05</span><span className="field__err">A few words about the project</span></div>
              {" "}
              <span className="mono muted" style={{ display: "block", marginTop: "26px" }}>Interested in</span>
              {" "}
              <div className="chips mono"><label className="chip"><input type="checkbox" name="interest" value="Website" defaultChecked />Website</label><label className="chip"><input type="checkbox" name="interest" value="Shopify store" />Shopify store</label><label className="chip"><input type="checkbox" name="interest" value="App or software" />App or software</label><label className="chip"><input type="checkbox" name="interest" value="AI chatbot or agent" />AI chatbot or agent</label><label className="chip"><input type="checkbox" name="interest" value="SEO or marketing" />SEO or marketing</label><label className="chip"><input type="checkbox" name="interest" value="Not sure yet" />Not sure yet</label></div>
              {" "}
              <span className="mono muted">Budget (helps us suggest the right scope)</span>
              {" "}
              <div className="chips mono"><label className="chip"><input type="radio" name="budget" value="Under $5k" />{"Under $5k"}</label><label className="chip"><input type="radio" name="budget" value="$5k–15k" />$5k–15k</label><label className="chip"><input type="radio" name="budget" value="$15k–50k" />$15k–50k</label><label className="chip"><input type="radio" name="budget" value="$50k+" />$50k+</label><label className="chip"><input type="radio" name="budget" value="Not sure yet" defaultChecked />Not sure yet</label></div>
              {" "}
              <div className="form__send"><span className="mono muted">Reply within 2 working hours · we never share your details</span><button className="btn btn--sun" type="submit">{"Get my free quote "}<BtnIcon /></button></div>
              {" "}
            </form>
            {" "}
            <div className="form__ok" role="status"><div className="form__ok-orb"></div><b>Message received.</b><p className="muted">Someone from our team will contact you within about 2 hours during working hours. Urgent? Call <a className="ulink" href="tel:+14152946773">+1 (415) 294-6773</a> or <a className="ulink" href="https://wa.me/14152946773" target="_blank" rel="noopener">WhatsApp us</a>.</p></div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="section wrap">
          {" "}
          <div className="shead">
            {" "}
            <h2 data-split="">{"Remote "}<span className="it c-sun">team,</span><br />one orbit</h2>
            {" "}
            <div className="shead__meta mono" data-reveal=""><span>Calls in your time zone</span><b>Reply within 2 working hours</b></div>
            {" "}
          </div>
          {" "}
          <div className="studios">
            {" "}
            <div className="studio-card" data-reveal=""><div className="art"><img className="ph" src="/assets/img/photo/nightjar.jpg" alt="" loading="lazy" decoding="async" /></div><div className="studio-card__body"><h3>{"Call or "}<span className="it">text</span></h3><p>+1 (415) 294-6773<br />Weekdays 9–6 US time, or text any time.</p><a className="mono c-sun ulink" href="tel:+14152946773">Call now ↗</a></div></div>
            {" "}
            <div className="studio-card" data-reveal="" style={{ "--d": ".1s" }}><div className="art"><img className="ph" src="/assets/img/photo/rooftops.jpg" alt="" loading="lazy" decoding="async" /></div><div className="studio-card__body"><h3>{"WhatsApp "}<span className="it">us</span></h3><p>Quick questions, files and voice notes.<br />Same number: +1 (415) 294-6773.</p><a className="mono c-sun ulink" href="https://wa.me/14152946773" target="_blank" rel="noopener">Open WhatsApp ↗</a></div></div>
            {" "}
            <div className="studio-card" data-reveal="" style={{ "--d": ".2s" }}><div className="art"><img className="ph" src="/assets/img/photo/saltwater.jpg" alt="" loading="lazy" decoding="async" /></div><div className="studio-card__body"><h3>{"Email "}<span className="it">or video</span></h3><p>team@buildaze.com<br />Video calls arranged in your time zone.</p><a className="mono c-sun ulink" href="mailto:team@buildaze.com">Email us ↗</a></div></div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="section wrap split-2">
          {" "}
          <div>
            {" "}
            <h2 className="display fs-d3" data-split="">{"Before you "}<span className="it c-sun">write</span></h2>
            {" "}
            <p className="lead" style={{ marginTop: "30px", maxWidth: "420px" }} data-reveal="">A few answers that might save you an email.</p>
            {" "}
          </div>
          {" "}
          <div className="acc acc--faq" data-single="">
            {FAQ.map(([q, a], i) => (
              <div key={q} className={`acc__item${i === 0 ? ' is-open' : ''}`} data-reveal=""><button className="acc__head" type="button"><span className="mono">{String(i + 1).padStart(2, '0')}</span><span className="acc__t">{q}</span><span className="acc__pm"></span></button><div className="acc__body"><div><div className="acc__inner"><p>{a}</p></div></div></div></div>
            ))}
          </div>
          {" "}
        </section>
        {" "}
      </main>
      <footer className="ft ft--sun" role="contentinfo" style={{ paddingTop: "0" }}>
        {" "}
        <div className="mail-band" data-marquee="" style={{ marginTop: "0", borderTop: "0" }}><div className="marquee__track" style={{ "--speed": "26s" }}><span>team@buildaze.com<span className="eclipse-dot"></span><span className="it">get a free quote</span><span className="eclipse-dot"></span></span></div></div>
        {" "}
        <div className="ft-bar mono"><span>{"© "}<span data-year="">2026</span>{" Buildaze. All rights reserved."}</span><a href="tel:+14152946773">Call +1 (415) 294-6773</a><a href="https://wa.me/14152946773" target="_blank" rel="noopener">WhatsApp ↗</a><a href="/work">Work</a><a href="/about">About</a><a href="/services">Services</a><a href="https://www.linkedin.com/company/buildaze" target="_blank" rel="noopener">LinkedIn ↗</a><a href="https://www.instagram.com/buildaze" target="_blank" rel="noopener">Instagram ↗</a><a href="https://www.facebook.com/people/Buildaze/61590512365408/" target="_blank" rel="noopener">Facebook ↗</a><a href="https://clutch.co/profile/buildaze" target="_blank" rel="noopener">Clutch ↗</a><a href="/privacy-policy">Privacy</a><a href="/terms">Terms</a><a href="/cookie-policy">Cookies</a><a href="#main">Back to top ↑</a></div>
        {" "}
      </footer>
      <ToTop />
      <VespraScripts />
    </>
  );
}

// Full-screen menu overlay, opened by the "Menu" button in the header.
// Template demo pages were removed; the menu now links only to real BUILDAZE pages.
const MAIN = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/shopify-growth-agency', 'Shopify'],
  ['/services/ai-development', 'AI'],
  ['/work', 'Work'],
  ['/about', 'About'],
  ['/blog', 'Insights'],
  ['/contact', 'Contact'],
];

const SERVICES = [
  ['/services/design', 'Design'],
  ['/services/development', 'Development'],
  ['/shopify-growth-agency', 'Shopify agency'],
  ['/services/ai-development', 'AI development'],
  ['/services/digital-marketing', 'Digital marketing'],
  ['/ai-voice-agent', 'Aiva AI voice agent'],
];

const POPULAR = [
  ['/services/development/web-development', 'Web development'],
  ['/services/development/app-development', 'App development'],
  ['/services/ai-development/ai-chatbots', 'AI chatbots'],
  ['/services/ai-development/ai-agents', 'AI agents'],
  ['/services/digital-marketing/seo', 'SEO services'],
  ['/shopify-growth-agency/seo', 'Shopify SEO'],
];

export default function Menu() {
  return (
    <div className="menu" id="site-menu" inert>
      {" "}
      <nav className="menu__main" aria-label="Main menu">
        {" "}
        <ul>
          {MAIN.map(([href, t], i) => (
            <li key={href}><a href={href} data-title={t}><span className="mono">{String(i + 1).padStart(2, '0')}</span><span className="t">{t}</span><span className="it">{t}</span></a></li>
          ))}
        </ul>
        {" "}
      </nav>
      {" "}
      <div className="menu__side">
        {" "}
        <div className="menu__group">
          {" "}
          <h6 className="mono">Services</h6>
          {" "}
          <div className="menu__links">
            {SERVICES.map(([href, t]) => <a key={href} href={href}>{t}</a>)}
          </div>
          {" "}
        </div>
        {" "}
        <div className="menu__group">
          {" "}
          <h6 className="mono">Popular</h6>
          {" "}
          <div className="menu__links">
            {POPULAR.map(([href, t]) => <a key={href} href={href}>{t}</a>)}
          </div>
          {" "}
        </div>
        {" "}
        <div className="menu__group">
          {" "}
          <h6 className="mono">Say hello</h6>
          {" "}
          <a className="ulink" href="mailto:team@buildaze.com" style={{ fontSize: "28px", fontWeight: "700", letterSpacing: "-.04em" }}>team@buildaze.com</a>
          {" "}
          <div className="menu__links" style={{ marginTop: "12px" }}><a href="tel:+14152946773">Call or text +1 (415) 294-6773</a><a href="https://wa.me/14152946773" target="_blank" rel="noopener">WhatsApp ↗</a></div>
          {" "}
        </div>
        {" "}
        <div className="menu__foot mono"><a href="https://www.linkedin.com/company/buildaze" target="_blank" rel="noopener">LinkedIn ↗</a><a href="https://www.instagram.com/buildaze" target="_blank" rel="noopener">Instagram ↗</a><a href="https://www.facebook.com/people/Buildaze/61590512365408/" target="_blank" rel="noopener">Facebook ↗</a><a href="https://clutch.co/profile/buildaze" target="_blank" rel="noopener">Clutch ↗</a><span>{"© "}<span data-year="">2026</span></span></div>
        {" "}
      </div>
      {" "}
    </div>
  );
}

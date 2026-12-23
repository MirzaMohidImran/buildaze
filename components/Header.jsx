// Shared site header (used on every page except Home 05, Home 06 and the landing page,
// which have their own headers inline). `current` highlights the active nav item:
// "Work" | "Studio" | "Services" | "Journal" | "Contact".
export default function Header({ current }) {
  return (
    <header className="hdr hdr--slim" role="banner">
      {" "}
      <a className="hdr__logo" href="/" aria-label="Buildaze — home" data-title="Home"><img className="brand-logo" src="/brand/buildaze-wordmark-on-dark.svg?v=2" alt="Buildaze" width="123" height="34" /></a>
      {" "}
      <nav className="hdr__nav mono" aria-label="Primary">
        {" "}
        <a href="/work" aria-current={current === "Work" ? "page" : undefined} data-title="Work"><span className="roll"><span data-text="Work">Work</span></span></a>
        <a href="/about" aria-current={current === "Studio" ? "page" : undefined} data-title="About"><span className="roll"><span data-text="About">About</span></span></a>
        <a href="/services" aria-current={current === "Services" ? "page" : undefined} data-title="Services"><span className="roll"><span data-text="Services">Services</span></span></a>
        <a href="/ai-voice-agent" aria-current={current === "Voice" ? "page" : undefined} data-title="Aiva"><span className="roll"><span data-text="Aiva">Aiva</span></span></a>
        <a href="/blog" aria-current={current === "Journal" ? "page" : undefined} data-title="Insights"><span className="roll"><span data-text="Insights">Insights</span></span></a>
        <a href="/contact" aria-current={current === "Contact" ? "page" : undefined} data-title="Contact"><span className="roll"><span data-text="Contact ↗">Contact ↗</span></span></a>
        {" "}
        <button className="menu-btn" type="button" data-menu-toggle="" aria-expanded="false" aria-controls="site-menu">{"Menu "}<span className="menu-btn__icon"></span></button>
        {" "}
      </nav>
      {" "}
    </header>
  );
}

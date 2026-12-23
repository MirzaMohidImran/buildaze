// Skip link, eclipse preloader, page-transition curtain and film grain.
export default function SiteChrome() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="preloader" aria-hidden="true">
        {" "}
        <div className="preloader__orb"><div className="preloader__moon"></div></div>
        {" "}
        <div className="preloader__count">000</div>
        {" "}
        <div className="preloader__label mono">Buildaze — loading</div>
        {" "}
      </div>
      <div className="curtain" aria-hidden="true"><span></span><span></span><b className="curtain__label"></b></div>
      <div className="grain" aria-hidden="true"></div>
    </>
  );
}

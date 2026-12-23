import BtnIcon from '@/components/BtnIcon';
import BodyClass from '@/components/BodyClass';
import Header from '@/components/Header';
import Menu from '@/components/Menu';
import SiteChrome from '@/components/SiteChrome';
import ToTop from '@/components/ToTop';
import VespraScripts from '@/components/VespraScripts';

export const metadata = {
  title: "Page not found | Buildaze",
  description: "Page not found.",
  openGraph: { type: 'website', title: "Page not found | Buildaze", description: "Page not found.", images: ['/brand/og-image.png'] },
};

export default function NotFound() {
  return (
    <>
      <BodyClass name="page-404" />
      <SiteChrome />
      <Header />
      <Menu />
      <main id="main">
        {" "}
        {" "}
        <section className="lost">
          {" "}
          <div className="lost__art float" aria-hidden="true"><svg data-art="lost"></svg></div>
          {" "}
          <div>
            {" "}
            <span className="mono muted" data-reveal="">(Error 404) — Page not found</span>
            {" "}
            <div className="lost__num" aria-hidden="true" data-reveal="scale">4<span className="o"></span>4</div>
            {" "}
            <h1 data-split="">{"This page "}<span className="it">moved.</span></h1>
            {" "}
            <p data-reveal="">The link may be old or mistyped. Try our services, see our work, or tell us what you need and we will point you to the right place.</p>
            {" "}
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }} data-reveal="">
              {" "}
              <a className="btn btn--solid" href="/" data-magnetic="">{"Back to home "}<BtnIcon name="back" /></a>
              {" "}
              <a className="btn" href="/work" data-magnetic="">{"See our work "}<BtnIcon /></a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
      </main>
      <ToTop />
      <VespraScripts />
    </>
  );
}

import BodyClass from '@/components/BodyClass';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Menu from '@/components/Menu';
import SiteChrome from '@/components/SiteChrome';
import ToTop from '@/components/ToTop';
import VespraScripts from '@/components/VespraScripts';

// Page shell shared by the Services hub and every service page.
export default function SvcPage({ body = 'page-services', current = 'Services', lang, children }) {
  return (
    <>
      <BodyClass name={`page-services ${body}`} lang={lang} />
      <SiteChrome />
      <Header current={current} />
      <Menu />
      <main id="main">{children}</main>
      <Footer />
      <ToTop />
      <VespraScripts />
    </>
  );
}

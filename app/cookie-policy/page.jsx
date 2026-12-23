import LegalPage from '@/components/legal/LegalPage';

export const metadata = {
  title: 'Cookie Policy | Buildaze',
  description: 'Which cookies the Buildaze website uses, why, and how to control them.',
  alternates: { canonical: '/cookie-policy' },
};

export default function Page() {
  return (
    <LegalPage
      title="Cookie policy"
      updated="December 23, 2026"
      intro="Cookies are small files a website stores in your browser. This page explains how this website uses them."
      sections={[
        ['What this website uses', ['This website uses Google Analytics 4 (measurement ID G-SXMYZ684LN) to count visits and see which pages and contact buttons are used. It sets cookies such as _ga and _ga_*, which can last up to two years. We do not use advertising cookies.', 'If you visit from the EEA, the UK or Switzerland, analytics cookies are switched off. Google Analytics then receives only basic signals without cookies.', 'The site also uses temporary session storage in your browser for page animations, which is cleared when you close the tab.']],
        ['Third-party services', ['Google Analytics is provided by Google. Fonts are loaded from Google Fonts, and forms are sent through Web3Forms when you submit them. Links to other sites, such as WhatsApp, LinkedIn or Clutch, follow the cookie policies of those sites.']],
        ['Managing cookies', ['You can block or delete cookies and site data in your browser settings at any time.']],
        ['Changes', ['If we add advertising cookies or start using analytics cookies in more regions, we will update this page and ask for your consent where the law requires it.']],
      ]}
    />
  );
}

import LegalPage from '@/components/legal/LegalPage';

export const metadata = {
  title: 'Terms of Service | Buildaze',
  description: 'The terms for using the Buildaze website and working with Buildaze on design, development, Shopify, AI and marketing projects.',
  alternates: { canonical: '/terms' },
};

export default function Page() {
  return (
    <LegalPage
      title="Terms of service"
      updated="December 13, 2026"
      intro="These terms cover use of this website. Paid projects are also governed by the proposal or contract we agree with you, which takes priority if anything differs."
      sections={[
        ['Using this website', ['You may browse and share this website for personal and business information. Please do not copy our content or designs for commercial use without permission.']],
        ['Quotes and pricing', ['Prices depend on scope. We prefer fixed-scope quotes and also offer hourly work. A quote is valid only when confirmed in writing, and terms apply.']],
        ['Free fixes and assessments', ['Free offers such as “3 free fixes” or a free assessment are given in good faith, without obligation, and may be limited in scope or changed at any time.']],
        ['Ownership', ['Unless your contract says otherwise, you own the deliverables you pay for, including code, designs, prompts and test sets, once payment is complete. Third-party tools, fonts and licences remain under their own terms.']],
        ['No guarantees of rankings or results', ['We work to agreed goals and report honestly, but no one can guarantee specific search rankings, AI citations, traffic or sales.']],
        ['Liability', ['The website is provided “as is”. To the extent the law allows, we are not liable for indirect losses from using it. Project liability is set out in each contract.']],
        ['Changes', ['We may update these terms. The date at the top shows the latest version.']],
      ]}
    />
  );
}

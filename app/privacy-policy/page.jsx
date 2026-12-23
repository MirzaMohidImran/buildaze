import LegalPage from '@/components/legal/LegalPage';

export const metadata = {
  title: 'Privacy Policy | Buildaze',
  description: 'How Buildaze collects, uses and protects personal data from website visitors, enquiries and clients.',
  alternates: { canonical: '/privacy-policy' },
};

export default function Page() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="December 23, 2026"
      intro="This policy explains what personal data Buildaze collects through this website and when you work with us, why we use it and the choices you have."
      sections={[
        ['Data we collect', ['Information you send us, such as your name, email, company, website and project details when you fill in a form or email us.', 'Basic technical data that our hosting needs to deliver and protect the site, such as IP address and browser type.', 'Usage data from Google Analytics, such as pages viewed, approximate location and clicks on our contact buttons. What you type in a form is not sent to Google Analytics.']],
        ['How we use it', ['To reply to your enquiry, prepare proposals and deliver the work you hire us for.', 'To send you an automatic email confirming that we received your form.', 'To understand how the website is used and improve it.', 'To keep the website secure and prevent spam.', 'We do not sell your personal data.']],
        ['Client data in projects', ['When a project involves your customers’ or staff’s data, we process it only on your instructions and for the agreed work. AI projects use model providers that do not train on your data, and we can sign a data processing agreement or NDA on request.']],
        ['Sharing', ['We share data only with service providers that help us run our business, such as hosting and email, and only as needed. Website forms are delivered to our inbox by Web3Forms, our emails are sent through Hostinger, website usage is measured with Google Analytics, and fonts are loaded from Google Fonts, which receives your IP address when the page loads. We may disclose data if the law requires it.']],
        ['Retention', ['We keep enquiry data for as long as needed to respond and follow up, and project data for the length of the contract plus any period required by law.']],
        ['Your rights', ['Depending on where you live (for example under GDPR in the UK and EU, or CCPA/CPRA in California), you can ask to access, correct, delete or export your data, or object to how we use it. Email us and we will respond within the time the law requires.']],
        ['Changes', ['We may update this policy. The date at the top shows the latest version.']],
      ]}
    />
  );
}

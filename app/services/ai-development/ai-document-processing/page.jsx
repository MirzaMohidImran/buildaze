import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvProof, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { AiCrumb, AiNav, AiSiblings, AiModels, AiSafe, aiMeta, aiFaq, AiLd, AiAnswer, AiGuide } from '@/components/svc/ai/AiKit';

export const metadata = aiMeta('ai-document-processing');

const T = '08';

// Sample, clearly fictional invoice used in the hero.
const JSON_LINES = [
  ['supplier', '"Northwind Supply"', '0.99'],
  ['invoice_no', '"INV-2041"', '0.99'],
  ['date', '"2026-11-28"', '0.98'],
  ['vat', '810.00', '0.96'],
  ['total', '4860.00', '0.97'],
];

const DOCS = [
  ['Invoices & bills', 'PDF · email · scan', ['Supplier', 'Line items', 'VAT', 'Totals']],
  ['Receipts & expenses', 'Photo · mobile', ['Merchant', 'Date', 'Amount', 'Category']],
  ['Insurance claims', 'Forms · attachments', ['Policy no.', 'Incident', 'Amounts', 'Missing info']],
  ['Contracts', 'PDF · Word', ['Parties', 'Dates', 'Renewal terms', 'Risky clauses']],
  ['Purchase orders', 'PDF · EDI · email', ['PO no.', 'Items', 'Quantities', 'Match to invoice']],
  ['Shipping documents', 'Bills of lading · packing lists', ['Consignee', 'Weights', 'HS codes', 'Ports']],
  ['Bank statements', 'PDF · scan', ['Account', 'Transactions', 'Balances', 'Period']],
  ['Application forms', 'Scans · web uploads', ['Applicant', 'Answers', 'Signatures', 'Checkboxes']],
];

const STEPS = [
  ['Capture', 'From an inbox, upload, scanner, Drive or API.'],
  ['Classify', 'Works out what each document is and splits bundles.'],
  ['Extract', 'Reads the fields you need, tables included.'],
  ['Check', 'Totals add up, PO matches, dates make sense.'],
  ['Send', 'Clean data into your system, with the source attached.'],
];

const QUEUE = [
  ['Supplier', 'Northwind Supply', 99],
  ['Invoice total', '4,860.00', 97],
  ['PO number', 'PO-77?1', 62],
  ['Due date', '2026-12-28', 94],
  ['Bank account', 'changed since last invoice', 40],
];

const SAFE = [
  ['Sensitive data masked', 'Personal details can be redacted before any model sees them.', 'PII redaction'],
  ['Retention you choose', 'Files are kept only as long as you decide, in your region or your own cloud.', 'retention · region'],
  ['Every value traceable', 'Click any field to see exactly where on the page it came from.', 'source highlight · audit log'],
  ['Accuracy measured first', 'We test on a sample of your real documents and report field-level accuracy before launch.', 'field accuracy · test set'],
];

const FAQ = [
  ['Which documents can you handle?', 'PDFs, scans, phone photos, emails and attachments. Printed text works best; handwriting is checked case by case on your samples before we commit.'],
  ['Do we need a template for every supplier?', 'No. Modern models read layouts they have never seen, so new suppliers or form versions don’t need setup. We still test on your real mix of documents.'],
  ['How accurate is it?', 'It depends on document quality, so we measure it on a sample of yours and report accuracy per field before launch. Anything below the confidence level you set goes to a person.'],
  ['Where does the extracted data go?', 'Into your accounting tool, ERP, CRM, spreadsheet or database, or out through an API or webhook. Every record keeps a link to its source page.'],
  ['Is our data safe?', 'We use enterprise model APIs that don’t train on your data, can mask personal details, and can run everything in your own cloud and region.'],
  ['How much does it cost?', 'We start with a fixed-price pilot on a sample of your documents. Running costs per page are estimated upfront, so you know the cost before scaling.'],
];
const FAQS = aiFaq('ai-document-processing', FAQ);

export default function AiDocumentProcessingPage() {
  return (
    <SvcPage body="page-dv page-ai page-dp">
      <AiLd page="ai-document-processing" faq={FAQS} />
      {/* HERO — a sample invoice is scanned; highlighted fields land in clean JSON. */}
      <section className="dv-hero">
        <AiCrumb current="AI document processing" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'AI document processing: paper '}<span className="it">to clean data.</span></h1>
            <p className="dv-hero__lead" data-reveal="">We build AI that reads invoices, claims, contracts and forms, checks the numbers and sends clean data into your systems. A person only sees the few that need a second look.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Test it on my documents</DvBtn>
              <DvBtn href="#docs" ghost>Documents we read ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'No templates per supplier', 'Human review built in', 'Your cloud, your region']} />
          </div>
          <div className="dp-scan" data-reveal="scale" aria-label="Sample invoice being read into structured data">
            <div className="dp-doc" aria-hidden="true">
              <i className="dp-doc__beam"></i>
              <div className="dp-doc__hd"><b>INVOICE</b><span className="dp-f" style={{ '--i': 1 }}>INV-2041</span></div>
              <span className="dp-f dp-f--lg" style={{ '--i': 0 }}>Northwind Supply</span>
              <span className="dp-doc__ln"></span><span className="dp-doc__ln s"></span>
              <span className="dp-doc__k">Date <span className="dp-f" style={{ '--i': 2 }}>28 Nov 2026</span></span>
              <div className="dp-doc__tb"><span></span><span></span><span></span><span></span></div>
              <span className="dp-doc__k">VAT <span className="dp-f" style={{ '--i': 3 }}>810.00</span></span>
              <span className="dp-doc__k dp-doc__k--tot">Total <span className="dp-f" style={{ '--i': 4 }}>4,860.00</span></span>
              <span className="dp-doc__ft"></span>
            </div>
            <div className="dp-json mono">
              <span className="dp-json__hd">extracted.json <em>Sample</em></span>
              <span className="dp-json__b">{'{'}</span>
              {JSON_LINES.map(([k, v, c], i) => (
                <span key={k} className="dp-json__ln" style={{ '--i': i }}><span>&nbsp;&nbsp;&quot;{k}&quot;: <b>{v}</b>,</span><i>{c}</i></span>
              ))}
              <span className="dp-json__b">{'}'}</span>
              <span className="dp-json__ft">✓ Checks passed · sent to Xero</span>
            </div>
          </div>
        </div>
      </section>

      <AiNav current="ai-document-processing" />


      <AiAnswer page="ai-document-processing" />

      {/* 01 — Document types. */}
      <section className="section wrap" id="docs">
        <DvHead n="01" total={T} label="What we read" title={<>{'If it’s on a page, '}<span className="it">it can be data</span></>} lead="The documents teams type up most often. Yours may be different; we test on real samples first." />
        <div className="dp-docs">
          {DOCS.map(([t, s, f], i) => (
            <div key={t} className="dp-file" data-reveal="" style={{ '--d': `${(i % 4) * 0.06}s` }}>
              <span className="dp-file__corner" aria-hidden="true"></span>
              <span className="mono">{s}</span>
              <b>{t}</b>
              <ul>{f.map((x) => <li key={x} className="mono">{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      {/* 02 — Pipeline. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="How it works" title={<>{'Five steps, '}<span className="it">no typing</span></>} lead="Every document goes through the same pipeline, and every step is logged." />
        <div className="dp-pipe" data-reveal="">
          <div className="dp-pipe__ln" aria-hidden="true"><i></i></div>
          {STEPS.map(([t, p], i) => (
            <div key={t} className="dp-step" style={{ '--i': i }}>
              <span className="dp-step__n mono">{String(i + 1).padStart(2, '0')}</span>
              <b>{t}</b><p>{p}</p>
            </div>
          ))}
        </div>
        <div className="dp-dest" data-reveal="">
          <span className="mono">Sends to</span>
          {['Xero', 'QuickBooks', 'NetSuite', 'SAP', 'Google Sheets', 'Your database', 'CRM', 'API · webhook'].map((x) => <span key={x} className="dp-dest__c">{x}</span>)}
        </div>
      </section>

      {/* 03 — Confidence and human review. */}
      <section className="section wrap">
        <div className="dp-conf">
          <div>
            <DvHead n="03" total={T} label="Sure, or check it" title={<>{'AI does the bulk, '}<span className="it">people do the doubt</span></>} />
            <p className="dp-conf__p">Every field gets a confidence score. Above your threshold, it goes straight through. Below it, or when a rule trips, it lands in a simple review screen with the page highlighted.</p>
            <ul className="dp-conf__list">
              <li><b>You set the bar</b> per field, so bank details can be stricter than dates</li>
              <li><b>Rules on top</b> catch changed bank accounts, duplicates and totals that don’t add up</li>
              <li><b>Corrections teach it</b>, so the review pile gets smaller over time</li>
            </ul>
          </div>
          <div className="dp-queue dv-card" data-reveal="" aria-label="Example review screen with confidence scores">
            <div className="dp-queue__hd mono"><span>Review · INV-2041</span><em>Sample</em></div>
            {QUEUE.map(([k, v, c], i) => (
              <div key={k} className={`dp-queue__r${c < 90 ? ' is-low' : ''}`} style={{ '--i': i, '--c': `${c}%` }}>
                <span className="dp-queue__k mono">{k}</span>
                <span className="dp-queue__v">{v}</span>
                <span className="dp-queue__bar" aria-hidden="true"><i></i></span>
                <span className="dp-queue__tag mono">{c < 90 ? 'Check' : 'Auto'}</span>
              </div>
            ))}
            <div className="dp-queue__th mono" aria-hidden="true"><span>Threshold 90%</span></div>
          </div>
        </div>
      </section>

      <AiSafe n="04" total={T} title={<>{'Built for '}<span className="it">sensitive paperwork</span></>} lead="Invoices, claims and contracts carry personal and financial data. These four come with every build." items={SAFE} />

      <DvProof n="05" total={T} title={<>{'Less reviewing, '}<span className="it">measured</span></>} lead="Results from Buildaze AI builds, each measured against a stated baseline."
        items={[
          { v: '−42%', label: 'Manual review time', where: 'Underwriting risk copilot · claims tooling' },
          { v: '−38%', label: 'First-response time', where: 'Support copilot · SaaS support product' },
          { v: '+12%', label: 'Add-to-cart rate', where: 'Catalogue intelligence · product discovery' },
        ]} />

      <AiModels n="06" total={T} title={<>{'Your documents first, '}<span className="it">then scale</span></>} />

      <AiGuide page="ai-document-processing" />

      <DvFaq n="07" total={T} title={<>{'Document AI '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="AI document processing" title={<>{'Test it on '}<span className="it">your documents</span></>} lead="Tell us which documents you handle and roughly how many. We’ll reply with an approach and a time for a free call."
        groups={[
          ['Document types', 'docs', 'checkbox', [['invoices', 'Invoices'], ['receipts', 'Receipts'], ['claims', 'Claims'], ['contracts', 'Contracts'], ['forms', 'Forms'], ['other', 'Other']]],
          ['Pages per month', 'volume', 'radio', [['unsure', 'Not sure', true], ['lt500', 'Under 500'], ['500-5k', '500–5,000'], ['gt5k', '5,000+']]],
        ]} cta="Send my brief" />

      <AiSiblings current="ai-document-processing" />

      <CtaBand title={<>{'Less typing. '}<span className="it">Cleaner data.</span></>} text="Book a free 30-minute call. Send a few sample documents and we’ll show what AI can pull out of them." cta="Test my documents" />
      <DvSticky label="Test my documents" />
    </SvcPage>
  );
}

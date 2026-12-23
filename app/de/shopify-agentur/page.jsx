import BtnIcon from '@/components/BtnIcon';
import SvcPage from '@/components/svc/SvcPage';
import { DE_VIEW, DE_PATH, DE_CITIES } from '@/components/svc/shop/deMapData';
import { Ico } from '@/components/svc/shop/ShopIcons';
import { spHref, SpHead } from '@/components/svc/shop/ShopKit';
import {
  DeLd, DeCrumb, DeAnswer, DeCheckout, DeReceipts, DeWork, DeFit, DeFaq, DeBrief, DeSticky, DeClose,
} from '@/components/svc/shop/DeKit';

const PATH = '/de/shopify-agentur';
const NAME = 'Shopify Agentur';
const DESC = 'Shopify Agentur für Deutschland: Shopify Shop erstellen lassen, Shopify SEO, Shopify Plus, B2B und Migration. Preise inkl. MwSt. und DSGVO.';

export const metadata = {
  title: 'Shopify Agentur: Shop erstellen lassen & Shopify SEO | BUILDAZE',
  description: DESC,
  alternates: { canonical: PATH, languages: { 'de-DE': PATH } },
  openGraph: { type: 'website', locale: 'de_DE', title: 'Shopify Agentur Deutschland | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['Was macht eine Shopify Agentur?', 'Eine Shopify Agentur plant, entwickelt und optimiert Onlineshops auf Shopify: Shop-Erstellung, individuelles Theme, Apps, Shopify SEO, Conversion-Optimierung und Betreuung nach dem Launch. BUILDAZE deckt den ganzen Weg ab, vom ersten Entwurf bis zur laufenden Weiterentwicklung.'],
  ['Kann ich meinen Shopify Shop erstellen lassen?', 'Ja. Wir erstellen Shopify Shops für deutsche Marken, mit Design, Theme-Entwicklung, Produktdaten, Zahlungsarten, Versand und Rechtstexten-Seiten. Sie erhalten jede Woche einen Vorschau-Link und testen vor dem Go-live mit.'],
  ['Sind Sie auch eine Shopify SEO Agentur?', 'Ja. Shopify SEO gehört zu unseren Leistungen: Struktur der Kollektionen, Meta-Daten, strukturierte Daten, Ladezeit, Inhalte und Sichtbarkeit in KI-Antworten wie ChatGPT. Typische Shopify-Probleme wie doppelte Produkt-URLs beheben wir ebenfalls.'],
  ['Was kostet eine Shopify Agentur?', 'Der Preis hängt vom Projekt ab: Umfang, Komplexität und Zeitrahmen. Wir bevorzugen Festpreise für einen klar definierten Umfang, damit Sie die Kosten vorher kennen, und arbeiten auch nach Aufwand. Es gelten unsere AGB. Jede Anfrage kann mit 3 kostenlosen Verbesserungen starten.'],
  ['Können Sie von Shopware oder WooCommerce zu Shopify migrieren?', 'Ja. Wir übertragen Produkte, Kunden, Bestellungen und Inhalte und richten 301-Weiterleitungen ein, damit Ihre Rankings erhalten bleiben. Details auf unserer Migrationsseite (auf Englisch).'],
  ['Arbeiten Sie als Shopify Plus Agentur und mit Shopify B2B?', 'Ja. Wir setzen Shopify Plus Shops um und richten Shopify B2B ein: Firmenkonten, Preislisten, Zahlung auf Rechnung mit Zahlungsziel und Schnellbestellung.'],
  ['Haben Sie ein Büro in Berlin, Hamburg oder München?', 'Wir arbeiten remote mit Marken in Berlin, Hamburg, München, Köln, Frankfurt und ganz Deutschland, mit Terminen zur deutschen Geschäftszeit (MEZ).'],
  ['Ist der Shop DSGVO-konform?', 'Wir bauen ein Cookie-Banner, bei dem Ablehnen so einfach ist wie Zustimmen, und legen Seiten für Impressum, AGB, Widerrufsbelehrung und Datenschutz an. Den Bestellbutton beschriften wir mit „zahlungspflichtig bestellen“. Die Texte selbst prüft Ihre Rechtsberatung.'],
];

const ROUTES = ['Hamburg', 'Hannover', 'Düsseldorf', 'Köln', 'Frankfurt', 'Stuttgart', 'München', 'Dresden'];
const ORDERS = [['München', '64,00 €', 'PayPal'], ['Hamburg', '112,50 €', 'Rechnung'], ['Köln', '38,00 €', 'Klarna'], ['Frankfurt', '86,20 €', 'Packstation']];
const LABEL = {
  Berlin: [14, -10, 'start'], Hamburg: [0, -16, 'middle'], Hannover: [-12, 5, 'end'], Leipzig: [-12, 5, 'end'], Dresden: [12, 5, 'start'],
  'München': [0, 26, 'middle'], Stuttgart: [-12, 5, 'end'], Frankfurt: [12, 5, 'start'], 'Köln': [-12, 14, 'end'], 'Düsseldorf': [-6, -14, 'middle'],
};

function arc(a, b) {
  const [x1, y1] = DE_CITIES[a]; const [x2, y2] = DE_CITIES[b];
  const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2;
  const dx = x2 - x1; const dy = y2 - y1; const k = 0.2;
  return `M${x1} ${y1} Q${(mx - dy * k).toFixed(1)} ${(my + dx * k).toFixed(1)} ${x2} ${y2}`;
}

function DeMap() {
  return (
    <svg className="sp-ukm__svg sp-dem__svg" viewBox={DE_VIEW} role="img" aria-label="Deutschlandkarte mit Lieferungen von Berlin in die großen Städte">
      <defs>
        <pattern id="sp-dem-dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" /></pattern>
        <linearGradient id="sp-dem-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8f542" stopOpacity=".16" /><stop offset="1" stopColor="#FF4F1F" stopOpacity=".12" /></linearGradient>
      </defs>
      <path d={DE_PATH} className="sp-dem__fill" />
      <path d={DE_PATH} className="sp-dem__dots" />
      <path d={DE_PATH} className="sp-ukm__edge" pathLength="1" />
      {ROUTES.map((c, i) => (
        <g key={c}>
          <path id={`sp-der-${i}`} d={arc('Berlin', c)} className="sp-ukm__route" pathLength="1" style={{ '--i': i }} />
          <circle r="4" className="sp-ukm__pkt">
            <animateMotion dur={`${2.8 + (i % 3) * 0.6}s`} begin={`${i * 0.4}s`} repeatCount="indefinite"><mpath href={`#sp-der-${i}`} /></animateMotion>
          </circle>
        </g>
      ))}
      {Object.entries(DE_CITIES).map(([c, [x, y]], i) => {
        const [dx, dy, anchor] = LABEL[c];
        return (
          <g key={c} className={`sp-ukm__city sp-dem__city${c === 'Berlin' ? ' is-hub' : ''}`} style={{ '--i': i }}>
            <circle cx={x} cy={y} r={c === 'Berlin' ? 7.5 : 4.8} className="sp-ukm__pin" />
            <circle cx={x} cy={y} r="13" className="sp-ukm__ring" />
            <text x={x + dx} y={y + dy} textAnchor={anchor}>{c}</text>
          </g>
        );
      })}
    </svg>
  );
}

function DeHero() {
  return (
    <section className="sp-hero sp-hero--uk sp-hero--de">
      <div className="sp-ukbg" aria-hidden="true"><i className="sp-ukbg__b1"></i><i className="sp-ukbg__b2"></i><i className="sp-ukbg__b3"></i><span className="sp-ukbg__dots"></span><span className="sp-ukbg__grain"></span></div>
      <div className="sp-hero__grid sp-dem__grid wrap">
        <div className="sp-hero__copy">
          <DeCrumb name="Shopify Agentur" />
          <span className="sp-hero__kick mono" data-reveal=""><i className="sp-dot" aria-hidden="true"></i>Shopify Agentur · Deutschland</span>
          <h1 className="sp-hero__h" data-split="">{'Shopify Agentur '}<span className="it">Deutschland.</span></h1>
          <p className="sp-hero__lead" data-reveal="">Shopify Experten für deutsche Marken: Shopify Shop erstellen lassen, Shopify SEO, Shopify Plus und B2B. Shops, die auf deutsche Käufer zugeschnitten sind: Preise inkl. MwSt., Kauf auf Rechnung, Versand an die Packstation und DSGVO-konforme Cookies.</p>
          <div className="sp-hero__cta" data-reveal="">
            <a className="btn btn--sun" href="#brief">3 Verbesserungen gratis <BtnIcon /></a>
            <a className="sp-ghost mono" href="#work">Unsere Shops ↓</a>
          </div>
          <dl className="sp-ukstat" data-reveal="">
            <div><dt className="mono">Preise</dt><dd>€ inkl. MwSt.</dd></div>
            <div><dt className="mono">Termine</dt><dd>MEZ</dd></div>
            <div><dt className="mono">Erfahrung</dt><dd>300+ Projekte</dd></div>
          </dl>
        </div>
        <div className="sp-hero__stage sp-ukm sp-dem" aria-hidden="true">
          <DeMap />
          <div className="sp-ukm__toasts sp-dem__toasts">
            {ORDERS.map(([c, p, m], i) => (
              <div key={c} className="sp-ukm__toast" style={{ '--i': i }}>
                <span className="sp-ukm__ic"><Ico name="bag" /></span>
                <div><b>Neue Bestellung · {c}</b><span className="mono">{p} inkl. MwSt. · {m}</span></div>
              </div>
            ))}
          </div>
          <div className="sp-ukm__cut sp-dem__cut">
            <span className="mono">Versand</span>
            <b>Packstation · 1–2 Tage</b>
            <i aria-hidden="true"><em></em></i>
          </div>
        </div>
      </div>
    </section>
  );
}

const CITIES = [
  ['Berlin', 'D2C-Marken, Start-ups und Fashion aus der Hauptstadt.'],
  ['Hamburg', 'Handel, Lifestyle und Marken mit internationalem Versand.'],
  ['München', 'Premium-Marken, Outdoor und Beauty in Bayern.'],
  ['Köln', 'Food, Beauty und Händler im Rheinland.'],
  ['Frankfurt', 'B2B, Großhandel und Marken im Rhein-Main-Gebiet.'],
];

const SERVICES = [
  ['store-design-development', 'Shopify Shop erstellen lassen', 'Ein individueller Shop für Ihre Marke und Ihre Kunden.', 'pen', true],
  ['seo', 'Shopify SEO Agentur', 'Besser ranken auf Google.de und in KI-Antworten.', 'up'],
  ['shopify-plus', 'Shopify Plus Agentur', 'Plus-Shops, Checkout und Automatisierungen.', 'plus'],
  ['b2b', 'Shopify B2B', 'Firmenkonten, Preislisten und Kauf auf Rechnung.', 'b2b'],
  ['migrations', 'Shopware zu Shopify', 'Migration von Shopware, WooCommerce oder Magento, Rankings bleiben.', 'swap', true],
  ['conversion-rate-optimization', 'Conversion-Optimierung', 'Mehr Umsatz aus demselben Traffic.', 'funnel'],
  ['hire-shopify-developer', 'Shopify Entwickler', 'Festpreis, nach Aufwand oder als festes Teammitglied.', 'wrench', true],
  ['international-markets', 'Verkaufen in der EU', 'Sprachen, Währungen, Steuern und Zölle.', 'globe', true],
];

export default function Page() {
  return (
    <SvcPage lang="de" body="page-svc-shopify page-sp" current="Shopify">
      <div lang="de">
        <DeLd
          path={PATH} name={NAME} desc={DESC} faq={FAQ}
          area={[{ '@type': 'Country', name: 'Deutschland' }, ...['Berlin', 'Hamburg', 'München', 'Köln', 'Frankfurt am Main', 'Stuttgart', 'Düsseldorf', 'Leipzig', 'Hannover', 'Dresden'].map((c) => ({ '@type': 'City', name: c }))]}
        />

        <DeHero />

        <DeAnswer
          q="Was macht eine Shopify Agentur in Deutschland?"
          a="Eine Shopify Agentur in Deutschland erstellt, entwickelt und optimiert Shopify Shops für deutsche Marken: Shop-Erstellung, Shopify SEO, Shopify Plus, B2B und Migration. BUILDAZE richtet jeden Shop auf deutsche Käufer aus, mit Preisen inkl. MwSt., Kauf auf Rechnung, Packstation-Versand und DSGVO-konformen Cookies."
          facts={[['inkl. MwSt.', 'Bruttopreise wie erwartet'], ['DSGVO', 'Cookie-Banner mit echter Wahl'], ['300+', 'Shopify-Projekte']]}
        />

        {/* Signatur: was deutsche Käufer erwarten. */}
        <section className="section wrap">
          <SpHead n="01" label="Für Deutschland gebaut" title={<>{'Was deutsche Käufer '}<span className="it">erwarten</span></>} lead="Sechs Details, die deutsche Käufer sofort bemerken. Jeder Shop, den wir für Deutschland umsetzen, hat sie eingebaut." />
          <div className="sp-ukb">
            <article className="sp-ukb__c sp-ukb__c--vat" data-reveal="">
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="tag" /></span><span className="mono">01</span></div>
              <b>Preise inkl. MwSt.</b><p>Der angezeigte Preis ist der Endpreis, mit 19 % oder 7 % MwSt. und dem Hinweis auf Versandkosten.</p>
              <div className="sp-ukb__vis sp-vat" aria-hidden="true"><span className="sp-vat__a">40,00 € <em className="mono">netto</em></span><span className="sp-vat__b">47,60 € <em className="mono">inkl. MwSt.</em></span></div>
            </article>
            <article className="sp-ukb__c sp-ukb__c--pay" data-reveal="" style={{ '--d': '.06s' }}>
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="split" /></span><span className="mono">02</span></div>
              <b>Kauf auf Rechnung</b><p>Rechnung, PayPal, Klarna und Karte: die Zahlarten, die Deutsche nutzen, je nach Zahlungsanbieter.</p>
              <div className="sp-ukb__vis sp-p3" aria-hidden="true">{['Bestellung', 'Lieferung', 'Zahlung in 14 Tagen'].map((t, i) => <span key={t} style={{ '--i': i }}><i></i><em className="mono">{t}</em></span>)}</div>
            </article>
            <article className="sp-ukb__c sp-ukb__c--del" data-reveal="" style={{ '--d': '.12s' }}>
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="van" /></span><span className="mono">03</span></div>
              <b>Versand an die Packstation</b><p>Packstation, Haustür oder Express: die Optionen, die deutsche Käufer wählen, mit sichtbaren Lieferzeiten.</p>
              <ul className="sp-ukb__vis sp-tax" aria-hidden="true">{[['Packstation', '1–2 Tage'], ['Haustür', '1–3 Tage'], ['Express', 'Morgen']].map(([p, r], i) => <li key={p} style={{ '--i': i }}><span>{p}</span><b className="mono">{r}</b></li>)}</ul>
            </article>
            <article className="sp-ukb__c sp-ukb__c--ret" data-reveal="">
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="back" /></span><span className="mono">04</span></div>
              <b>Einfache Retouren</b><p>Eine klare Retourenseite und das 14-tägige Widerrufsrecht verständlich erklärt.</p>
              <div className="sp-ukb__vis sp-ret" aria-hidden="true"><span className="sp-ret__n">14</span><span className="mono">Tage Widerrufsrecht</span></div>
            </article>
            <article className="sp-ukb__c sp-ukb__c--en" data-reveal="" style={{ '--d': '.06s' }}>
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="aa" /></span><span className="mono">05</span></div>
              <b>Impressum, AGB und Bestellbutton</b><p>Die Pflichtseiten für Deutschland und ein Bestellbutton nach der Button-Lösung, bereit zur Prüfung durch Ihre Rechtsberatung.</p>
              <ul className="sp-ukb__vis sp-en sp-en--fr" aria-hidden="true">{['Impressum', 'AGB & Widerrufsbelehrung', '„Zahlungspflichtig bestellen“'].map((t, i) => <li key={t} style={{ '--i': i }}><span aria-hidden="true">✓</span><b>{t}</b></li>)}</ul>
            </article>
            <article className="sp-ukb__c sp-ukb__c--ck" data-reveal="" style={{ '--d': '.12s' }}>
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="shield" /></span><span className="mono">06</span></div>
              <b>DSGVO-konforme Cookies</b><p>Ablehnen ist so einfach wie Zustimmen. Tracking startet erst nach der Einwilligung.</p>
              <div className="sp-ukb__vis sp-ck" aria-hidden="true">{['Notwendig', 'Statistik', 'Marketing'].map((t, i) => <span key={t} style={{ '--i': i }}><em>{t}</em><i className={i === 0 ? 'is-on' : ''}></i></span>)}</div>
            </article>
          </div>
          <p className="sp-vs__src mono">Lieferzeiten sind Beispiele. Die verfügbaren Zahlarten hängen von Ihrem Zahlungsanbieter ab.</p>
        </section>

        {/* Lokal: Städte. */}
        <section className="section wrap">
          <SpHead n="02" label="In ganz Deutschland" title={<>{'Shopify Experten, '}<span className="it">von Hamburg bis München</span></>} lead="Wir arbeiten remote mit Marken in ganz Deutschland, mit Terminen zur deutschen Geschäftszeit." />
          <ul className="sp-cacity">
            {CITIES.map(([c, p], i) => (
              <li key={c} data-reveal="" style={{ '--d': `${i * 0.05}s` }}>
                <div className="sp-cacity__top"><b>{c}</b><span className="mono">MEZ</span></div>
                <p>{p}</p>
                <span className="sp-cacity__k mono">Shopify Agentur {c}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="section wrap">
          <SpHead n="03" label="Unsere Shopify-Leistungen" title={<>{'Alles für Shopify, '}<span className="it">ein Team</span></>} lead="Wählen Sie Ihr Thema. Jede Seite zeigt Leistungen, Zeitplan und Ergebnisse (Seiten auf Englisch)." />
          <ul className="sp-ukdir">
            {SERVICES.map(([s, t, p, ic, wide], i) => (
              <li key={s} className={wide ? 'is-wide' : ''} data-reveal="" style={{ '--d': `${(i % 4) * 0.05}s` }}>
                <a href={spHref(s)} hrefLang="en">
                  <span className="sp-ukdir__ic"><Ico name={ic} /></span>
                  <span className="sp-ukdir__tx"><b>{t}</b><span>{p}</span></span>
                  <i aria-hidden="true">↗</i>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <DeWork n="04" title={<>{'Umgesetzte '}<span className="it">Shopify Shops</span></>} lead="Echte Kundenshops aus Gesundheit, Beauty, Fashion und Wohnen." />

        <DeReceipts n="05" title={<>{'Ergebnisse aus '}<span className="it">echten Projekten</span></>} />

        <DeCheckout
          n="06"
          title={<>{'So arbeiten wir '}<span className="it">mit Ihnen</span></>}
          steps={[
            ['Anfrage', 'Tag 1', 'Shop senden. Antwort innerhalb von 2 Stunden während der Geschäftszeiten.'],
            ['Gespräch', 'MEZ', 'Ziele, Umfang und Zeitplan klären.'],
            ['Angebot', 'Tag 2–4', 'Bevorzugt Festpreis. Es gelten unsere AGB.'],
            ['Umsetzung', 'Jede Woche', 'Vorschau-Links und wöchentliche Abstimmung.'],
            ['Go-live', 'Launch', 'Getestet mit Bruttopreisen, Versand und Cookies.'],
          ]}
        />

        <DeFit
          n="07"
          yes={['Sie sind eine deutsche Marke auf Shopify oder planen den Wechsel', 'Sie wollen ein Team, das deutsche Käufer versteht', 'Sie möchten auch in Österreich, der Schweiz oder der EU verkaufen']}
          no={['Sie brauchen jemanden täglich vor Ort', 'Sie nutzen Shopify nicht und planen es auch nicht', 'Sie suchen nur das günstigste Angebot']}
        />

        <DeFaq n="08" title={<>{'Fragen an unsere '}<span className="it">Shopify Agentur</span></>} items={FAQ} />

        <DeBrief service={NAME} n="09" title={<>{'3 kostenlose Verbesserungen '}<span className="it">für Ihren Shop</span></>} lead="Senden Sie die URL Ihres Shops. Ein Shopify-Entwickler antwortet innerhalb von 2 Stunden während der Geschäftszeiten." goals={['Shop erstellen', 'Relaunch', 'Shopify SEO', 'Shopify Plus', 'Migration']} />

        <DeClose title={<>{'Ihr Shopify-Team, '}<span className="it">startklar.</span></>} line="Senden Sie Ihren Shop. Wir antworten zur deutschen Geschäftszeit." />
        <DeSticky />
      </div>
    </SvcPage>
  );
}

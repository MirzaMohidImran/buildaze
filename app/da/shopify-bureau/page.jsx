import LocPage from '@/components/svc/shop/LocPage';
import { DK_VIEW, DK_PATH, DK_CITIES } from '@/components/svc/shop/dkMapData';

const PATH = '/da/shopify-bureau';
const DESC = 'Shopify bureau for danske brands: Shopify webshop, Shopify SEO, Shopify Plus, B2B og skift til Shopify. Priser inkl. moms, MobilePay og GDPR.';

export const metadata = {
  title: 'Shopify bureau i Danmark: webshop & Shopify SEO | BUILDAZE',
  description: DESC,
  alternates: { canonical: PATH, languages: { 'da-DK': PATH } },
  openGraph: { type: 'website', locale: 'da_DK', title: 'Shopify bureau Danmark | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const cfg = {
  id: 'dk', path: PATH, name: 'Shopify bureau', desc: DESC, lang: 'da-DK', htmlLang: 'da', country: 'Danmark',
  areaCities: ['København', 'Aarhus', 'Odense', 'Aalborg', 'Esbjerg', 'Kolding', 'Randers', 'Vejle', 'Horsens', 'Roskilde'],
  m: {
    view: DK_VIEW, path: DK_PATH, cities: DK_CITIES, hub: 'København', width: 'min(100%, 680px)', fontM: '22px', toasts: 'tr', cut: 'br',
    aria: 'Kort over Danmark med leveringer fra København til større byer',
    routes: ['Roskilde', 'Odense', 'Kolding', 'Esbjerg', 'Herning', 'Aarhus', 'Randers', 'Aalborg'],
    label: {
      'København': [12, 5, 'start'], Roskilde: [0, 26, 'middle'], Aarhus: [12, 8, 'start'], Randers: [12, -6, 'start'], Aalborg: [12, 5, 'start'],
      Odense: [0, 26, 'middle'], Kolding: [-12, 5, 'end'], Esbjerg: [-12, 5, 'end'], Herning: [-12, 5, 'end'],
    },
  },
  hero: {
    kick: 'Shopify bureau · Danmark', h1a: 'Shopify bureau ', h1b: 'i Danmark.',
    lead: 'Shopify-eksperter for danske brands: Shopify webshop, Shopify SEO, Shopify Plus og B2B. Webshops bygget til den danske kunde: priser inkl. moms, MobilePay og Dankort, levering til pakkeshop og cookies efter GDPR.',
    cta: '3 gratis forbedringer', ghost: 'Se webshops ↓',
    stats: [['Priser', 'kr. inkl. moms'], ['Betaling', 'MobilePay'], ['Erfaring', '300+ projekter']],
    orders: [['Aarhus', '349,00 kr. inkl. moms', 'MobilePay'], ['Odense', '899,00 kr. inkl. moms', 'Dankort'], ['Aalborg', '249,00 kr. inkl. moms', 'MobilePay'], ['Esbjerg', '599,00 kr. inkl. moms', 'Kort']],
    cut: ['Levering', 'Pakkeshop · 1–2 dage'],
  },
  answer: {
    q: 'Hvad laver et Shopify bureau i Danmark?',
    a: 'Et Shopify bureau i Danmark bygger, udvikler og skaber vækst i Shopify-webshops for danske brands: webshop, Shopify SEO, Shopify Plus, B2B og skift til Shopify. BUILDAZE tilpasser hver webshop til den danske kunde, med priser inkl. moms, MobilePay og Dankort, levering til pakkeshop og cookies efter GDPR.',
    facts: [['inkl. moms', 'Priser som kunden forventer'], ['MobilePay', 'Danskernes foretrukne betaling'], ['300+', 'Shopify-projekter']],
  },
  bento: {
    label: 'Bygget til Danmark', t1: 'Det danske kunder ', t2: 'forventer',
    lead: 'Seks detaljer, som danske kunder lægger mærke til med det samme. Alle webshops, vi bygger til Danmark, har dem.',
    note: 'Leveringstider er eksempler. Betalingsmetoder afhænger af din betalingsudbyder.',
    cards: [
      { ic: 'tag', t: 'Priser inkl. moms', p: 'Prisen du ser, er prisen du betaler, inklusive 25 % moms. Ingen overraskelser ved betaling.', v: { type: 'vat', a: '400,00 kr.', ae: 'ekskl. moms', b: '500,00 kr.', be: 'inkl. moms' } },
      { ic: 'split', t: 'MobilePay og Dankort', p: 'MobilePay, Visa/Dankort og andre kort: de betalingsmetoder danskerne bruger, afhængigt af din betalingsudbyder.', v: { type: 'p3', items: ['MobilePay', 'Dankort', 'Kort'] } },
      { ic: 'van', t: 'Levering til pakkeshop', p: 'Pakkeshop, pakkeboks eller hjem: de muligheder danske kunder vælger, med tydelige leveringstider.', v: { type: 'tax', rows: [['Pakkeshop', '1–2 dage'], ['Pakkeboks', '1–2 dage'], ['Hjemmelevering', '1–3 dage']] } },
      { ic: 'back', t: 'Nem returnering', p: 'En tydelig returside og 14 dages fortrydelsesret, forklaret enkelt.', v: { type: 'ret', n: '14', label: 'dages fortrydelsesret' } },
      { ic: 'aa', t: 'Handelsbetingelser og CVR', p: 'De sider og oplysninger, der kræves i Danmark, klar til gennemsyn hos din jurist.', v: { type: 'en', items: ['Handelsbetingelser', 'CVR-nummer', 'Privatlivspolitik'] } },
      { ic: 'shield', t: 'Cookies efter GDPR', p: 'Det skal være lige så nemt at afvise som at acceptere. Sporing starter først efter samtykke.', v: { type: 'ck', items: ['Nødvendige', 'Statistik', 'Marketing'] } },
    ],
  },
  cities: {
    label: 'Hele Danmark', t1: 'Shopify-eksperter, ', t2: 'fra Aalborg til København',
    lead: 'Vi arbejder på distancen med brands i hele Danmark, med møder på dansk tid.',
    list: [
      ['København', 'Mode, design og D2C-brands i hovedstaden.', 'Shopify bureau København'],
      ['Aarhus', 'Livsstil, interiør og voksende brands i Østjylland.', 'Shopify udvikler Aarhus'],
      ['Odense', 'Produktvirksomheder og B2B på Fyn.', 'Shopify ekspert Odense'],
      ['Aalborg', 'Webshops og handel i Nordjylland.', 'Shopify webshop Aalborg'],
      ['Esbjerg', 'Brands og grossister i Sydvestjylland.', 'Shopify SEO Esbjerg'],
    ],
  },
  services: {
    label: 'Vores Shopify-ydelser', t1: 'Alt i Shopify, ', t2: 'ét team',
    lead: 'Vælg det, du har brug for. Hver side viser, hvad vi laver, tidsplan og hvad du får (sider på engelsk).',
    list: [
      ['store-design-development', 'Shopify webshop', 'En webshop skræddersyet til dit brand og dine kunder.', 'pen', true],
      ['seo', 'Shopify SEO', 'Bedre placeringer på Google.dk og i AI-svar.', 'up'],
      ['shopify-plus', 'Shopify Plus', 'Plus-shops, checkout og automatisering.', 'plus'],
      ['migrations', 'Skift til Shopify', 'Fra WooCommerce, DanDomain eller Magento uden at miste SEO.', 'swap', true],
      ['b2b', 'Shopify B2B', 'Firmakonti, prislister og betaling på faktura.', 'b2b'],
      ['conversion-rate-optimization', 'Konverteringsoptimering', 'Mere salg fra den samme trafik.', 'funnel'],
      ['hire-shopify-developer', 'Shopify udvikler', 'Fast pris, timepris eller fast teammedlem.', 'wrench', true],
      ['international-markets', 'Sælg i Norden og EU', 'Sprog, valuta, moms og told.', 'globe', true],
    ],
  },
  fit: {
    yes: ['Du er et dansk brand på Shopify eller vil skifte', 'Du vil have et team, der forstår danske kunder', 'Du vil sælge i Norden og resten af EU'],
    no: ['Du har brug for nogen på kontoret hver dag', 'Du bruger ikke Shopify og har ikke planer om det', 'Du leder kun efter det billigste tilbud'],
  },
  faq: [
    ['Hvad laver et Shopify bureau?', 'Et Shopify bureau designer, bygger og udvikler webshops på Shopify: webshop, tema, apps, SEO, konverteringsoptimering og drift. BUILDAZE tager hele forløbet, fra første design til videreudvikling efter lancering.'],
    ['Kan I bygge min Shopify webshop?', 'Ja. Vi bygger Shopify-webshops for danske brands: design, temaudvikling, produktdata, betaling, fragt og de påkrævede sider. Du får et preview hver uge og tester med os før lancering.'],
    ['Laver I Shopify SEO?', 'Ja. Shopify SEO er en af vores ydelser: struktur i kollektioner, titler og meta, strukturerede data, hastighed, indhold og synlighed i AI-svar som ChatGPT. Vi løser også typiske Shopify-problemer som dublerede produkt-URL’er.'],
    ['Hvad koster et Shopify bureau?', 'Det afhænger af projektet: omfang, kompleksitet og tidsplan. Vi foretrækker fast pris for et klart omfang, så du kender prisen, før vi går i gang, og arbejder også på timebasis. Vilkår gælder. Alle henvendelser kan starte med 3 gratis forbedringer.'],
    ['Kan I flytte min webshop fra WooCommerce eller DanDomain til Shopify?', 'Ja. Vi flytter produkter, kunder, ordrer og indhold og sætter 301-redirects op, så du beholder dine placeringer på Google. Læs mere på vores migreringsside (på engelsk).'],
    ['Virker MobilePay på Shopify?', 'Ja. MobilePay kan tilbydes via Shopify Payments og andre betalingsudbydere. Vi sætter de betalingsmetoder op, som din udbyder understøtter, og viser dem tydeligt i checkout.'],
    ['Har I kontor i København eller Aarhus?', 'Vi arbejder på distancen med brands i København, Aarhus, Odense, Aalborg og hele Danmark, med møder på dansk tid (CET).'],
    ['Arbejder I med Shopify Plus og B2B?', 'Ja. Vi bygger Shopify Plus-shops og sætter Shopify B2B op: firmakonti, prislister, betaling på faktura og hurtig genbestilling.'],
  ],
  ui: {
    home: 'Forside', crumbLabel: 'Brødkrummer', quick: 'Kort svar', newOrder: 'Ny ordre',
    workLabel: 'Rigtige Shopify-shops', workT1: 'Shopify-shops ', workT2: 'vi har bygget', workLead: 'Rigtige kundeshops inden for sundhed, skønhed, mode og bolig.',
    workAlt: (t) => `Shopify-shop ${t}, bygget af BUILDAZE`, workMore: (n) => `Se alle ${n} shops ↗`,
    rcLabel: 'Beviser, ikke løfter', rcT1: 'Resultater fra ', rcT2: 'rigtige projekter', receipt: 'Kvittering',
    rc: [
      { title: 'Nyt design af en Shopify-shop', where: 'Mobilshop', unit: 'Lighthouse-performancescore', lines: [['Tema', 'Genopbygget, lettere'], ['Apps', 'Gennemgået, færre'], ['Medier', 'Optimeret']], note: 'Labscore på mobil. Intet løfte om salg.' },
      { title: 'Smart produktsøgning', where: 'Produktsøgning', unit: 'Læg-i-kurv-rate', lines: [['Søgning', 'Bedre resultater'], ['Filtre', 'Rensede attributter'], ['Anbefalinger', 'Relaterede produkter']], note: 'Målt i kundens analytics.' },
      { title: 'Shopify-portfolio', where: 'US · UK · AU · UAE · CA', unit: 'Shopify-projekter', cats: ['Sundhed & skønhed', 'Mode', 'Mad & bolig'], note: 'Skærmbilleder på vores Work-side.' },
    ],
    howLabel: 'Sådan arbejder vi', howT1: 'Sådan arbejder vi ', howT2: 'sammen',
    steps: [['Henvendelse', 'Dag 1', 'Send din shop. Svar inden for 2 timer i arbejdstiden.'], ['Møde', 'Dansk tid', 'Mål, omfang og tidsplan.'], ['Tilbud', 'Dag 2–4', 'Helst fast pris. Vilkår gælder.'], ['Udvikling', 'Hver uge', 'Previews og ugentlige opdateringer.'], ['Lancering', 'Live', 'Testet med moms, MobilePay og fragt.']],
    fitLabel: 'Passer vi?', fitT1: 'Passer det ', fitT2: 'til dig?', fitYes: 'Passer, hvis', fitNo: 'Passer ikke, hvis',
    faqLabel: 'Ofte stillede spørgsmål', faqT1: 'Spørgsmål til vores ', faqT2: 'Shopify bureau', faqMail: ['Flere spørgsmål? Skriv til ', '. En Shopify-udvikler svarer inden for 2 timer i arbejdstiden.'],
    briefLabel: 'Henvendelse – 2 minutter', briefT1: '3 gratis forbedringer ', briefT2: 'til din webshop', briefLead: 'Send din shops URL. En Shopify-udvikler svarer inden for 2 timer i arbejdstiden.',
    freeT: 'Gratis: 3 forbedringer til din shop', freeP: 'Send din shops URL. En Shopify-udvikler gennemgår den og fortæller dig, hvilke 3 ting du bør ændre først. Den fulde gennemgang er kun gratis under kampagner som Cyber Monday.',
    prog: ['Kontakt', 'Shop', 'Mål'], fName: 'Dit navn', fNameErr: 'Skriv dit navn', fEmail: 'Arbejdsmail', fEmailErr: 'Skriv en gyldig e-mailadresse', fUrl: 'Shoppens URL (hvis den er live)',
    goals: ['Ny webshop', 'Nyt design', 'Shopify SEO', 'Shopify Plus', 'Skift til Shopify'], fMsg: 'Noget andet, vi skal vide?', noSpam: 'Ingen spam. NDA efter ønske.', send: 'Send henvendelse',
    okT: 'Henvendelse modtaget.', okP: 'Vores team kontakter dig inden for cirka 2 timer i arbejdstiden. Haster det? Ring',
    closeT1: 'Dit Shopify-team, ', closeT2: 'klar.', closeLine: 'Send din shop. Vi svarer på dansk tid.', closeCta: 'Få 3 forbedringer', closeCall: 'Book et møde ↗',
    stickyLabel: 'Hurtig kontakt', stickyText: '3 tips gratis', stickyBtn: 'Tilbud',
  },
};

export default function Page() {
  return <LocPage cfg={cfg} />;
}

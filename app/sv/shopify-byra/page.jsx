import LocPage from '@/components/svc/shop/LocPage';
import { SE_VIEW, SE_PATH, SE_CITIES } from '@/components/svc/shop/seMapData';

const PATH = '/sv/shopify-byra';
const DESC = 'Shopify byrå för svenska varumärken: bygga Shopify-butik, Shopify SEO, Shopify Plus, B2B och flytt till Shopify. Klarna, Swish och GDPR.';

export const metadata = {
  title: 'Shopify byrå i Sverige: butik, SEO & Shopify Plus | BUILDAZE',
  description: DESC,
  alternates: { canonical: PATH, languages: { 'sv-SE': PATH } },
  openGraph: { type: 'website', locale: 'sv_SE', title: 'Shopify byrå Sverige | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const cfg = {
  id: 'se', path: PATH, name: 'Shopify byrå', desc: DESC, lang: 'sv-SE', htmlLang: 'sv', country: 'Sverige',
  areaCities: ['Stockholm', 'Göteborg', 'Malmö', 'Uppsala', 'Linköping', 'Örebro', 'Västerås', 'Jönköping', 'Umeå', 'Luleå'],
  m: {
    view: SE_VIEW, path: SE_PATH, cities: SE_CITIES, hub: 'Stockholm', width: 'min(100%, 400px)', fontM: '19px', toasts: 'tl', cut: 'bl', k: 0.16,
    aria: 'Karta över Sverige med leveranser från Stockholm till större städer',
    routes: ['Göteborg', 'Malmö', 'Jönköping', 'Linköping', 'Örebro', 'Sundsvall', 'Umeå', 'Luleå'],
    label: {
      Stockholm: [12, 8, 'start'], Uppsala: [12, -4, 'start'], 'Göteborg': [0, 24, 'middle'], 'Malmö': [12, 6, 'start'], 'Örebro': [-12, 4, 'end'],
      'Linköping': [12, 5, 'start'], 'Jönköping': [12, 5, 'start'], 'Umeå': [12, 5, 'start'], 'Luleå': [-12, -6, 'end'], Sundsvall: [12, 5, 'start'],
    },
  },
  hero: {
    kick: 'Shopify byrå · Sverige', h1a: 'Shopify byrå ', h1b: 'i Sverige.',
    lead: 'Shopify-experter för svenska varumärken: bygga Shopify-butik, Shopify SEO, Shopify Plus och B2B. Butiker byggda för den svenska kunden: priser inkl. moms, Klarna och Swish, leverans till ombud och cookies enligt GDPR.',
    cta: '3 gratis förbättringar', ghost: 'Se butikerna ↓',
    stats: [['Priser', 'kr inkl. moms'], ['Betalning', 'Klarna + Swish'], ['Erfarenhet', '300+ projekt']],
    orders: [['Göteborg', '349 kr inkl. moms', 'Klarna'], ['Malmö', '899 kr inkl. moms', 'Swish'], ['Uppsala', '249 kr inkl. moms', 'Kort'], ['Umeå', '599 kr inkl. moms', 'Klarna']],
    cut: ['Leverans', 'Ombud · 1–3 dagar'],
  },
  answer: {
    q: 'Vad gör en Shopify byrå i Sverige?',
    a: 'En Shopify byrå i Sverige bygger, utvecklar och växer Shopify-butiker för svenska varumärken: butiksbygge, Shopify SEO, Shopify Plus, B2B och flytt till Shopify. BUILDAZE anpassar varje butik för den svenska kunden, med priser inkl. moms, Klarna och Swish, leverans till ombud och cookies enligt GDPR.',
    facts: [['inkl. moms', 'Priser som kunden väntar sig'], ['Klarna', 'Svenskarnas favorit i kassan'], ['300+', 'Shopify-projekt']],
  },
  bento: {
    label: 'Byggt för Sverige', t1: 'Det svenska kunder ', t2: 'förväntar sig',
    lead: 'Sex detaljer som svenska kunder märker direkt. Varje butik vi bygger för Sverige har dem alla.',
    note: 'Leveranstiderna är exempel. Betalsätten beror på din betalleverantör.',
    cards: [
      { ic: 'tag', t: 'Priser inkl. moms', p: 'Priset du ser är priset du betalar, med 25 % moms inräknat. Inga överraskningar i kassan.', v: { type: 'vat', a: '400 kr', ae: 'exkl. moms', b: '500 kr', be: 'inkl. moms' } },
      { ic: 'split', t: 'Klarna och Swish', p: 'Kort, Klarna, Swish och delbetalning: betalsätten svenskarna använder, beroende på din betalleverantör.', v: { type: 'p3', items: ['Idag', '30 dagar', 'Delbetala'] } },
      { ic: 'van', t: 'Leverans till ombud', p: 'Ombud, paketskåp eller hem: alternativen svenska kunder väljer, med tydliga leveranstider.', v: { type: 'tax', rows: [['Ombud', '1–3 dagar'], ['Paketskåp', '1–2 dagar'], ['Hemleverans', '1–3 dagar']] } },
      { ic: 'back', t: 'Enkla returer', p: 'En tydlig retursida och 14 dagars ångerrätt som är lätt att förstå.', v: { type: 'ret', n: '14', label: 'dagars ångerrätt' } },
      { ic: 'aa', t: 'Köpvillkor och företagsuppgifter', p: 'De sidor och uppgifter som krävs i Sverige, redo att granskas av din jurist.', v: { type: 'en', items: ['Köpvillkor', 'Org.nr och momsnr', 'Integritetspolicy'] } },
      { ic: 'shield', t: 'Cookies enligt GDPR', p: 'Att neka ska vara lika enkelt som att godkänna. Spårning startar först efter samtycke.', v: { type: 'ck', items: ['Nödvändiga', 'Statistik', 'Marknadsföring'] } },
    ],
  },
  cities: {
    label: 'Hela Sverige', t1: 'Shopify-experter, ', t2: 'från Malmö till Luleå',
    lead: 'Vi jobbar på distans med varumärken i hela Sverige, med möten på svensk tid.',
    list: [
      ['Stockholm', 'Mode, skönhet och D2C-varumärken i huvudstaden.', 'Shopify byrå Stockholm'],
      ['Göteborg', 'Livsstil, outdoor och handel på västkusten.', 'Shopify byrå Göteborg'],
      ['Malmö', 'Design, e-handel och tillväxtbolag i Skåne.', 'Shopify konsult Malmö'],
      ['Uppsala', 'Växande varumärken nära Stockholm.', 'Shopify expert Uppsala'],
      ['Linköping', 'Produktbolag och B2B i Östergötland.', 'Shopify webbyrå Linköping'],
    ],
  },
  services: {
    label: 'Våra Shopify-tjänster', t1: 'Allt för Shopify, ', t2: 'ett team',
    lead: 'Välj det du behöver. Varje sida visar vad vi gör, tidsplan och vad du får (sidor på engelska).',
    list: [
      ['store-design-development', 'Bygga Shopify-butik', 'En butik skräddarsydd för ditt varumärke och dina kunder.', 'pen', true],
      ['seo', 'Shopify SEO', 'Ranka högre på Google.se och i AI-svar.', 'up'],
      ['shopify-plus', 'Shopify Plus', 'Plus-butiker, checkout och automatisering.', 'plus'],
      ['migrations', 'Flytta till Shopify', 'Från WooCommerce eller Magento, utan att tappa SEO.', 'swap', true],
      ['b2b', 'Shopify B2B', 'Företagskonton, prislistor och fakturabetalning.', 'b2b'],
      ['conversion-rate-optimization', 'Konverteringsoptimering', 'Mer försäljning från samma trafik.', 'funnel'],
      ['hire-shopify-developer', 'Shopify-konsult och utvecklare', 'Fast pris, timpris eller dedikerad.', 'wrench', true],
      ['international-markets', 'Sälj i Norden och EU', 'Språk, valutor, moms och tull.', 'globe', true],
    ],
  },
  fit: {
    yes: ['Du är ett svenskt varumärke på Shopify eller vill byta', 'Du vill ha ett team som förstår svenska kunder', 'Du vill sälja i Norden och resten av EU'],
    no: ['Du behöver någon på kontoret varje dag', 'Du använder inte Shopify och planerar inte att göra det', 'Du letar bara efter den billigaste offerten'],
  },
  faq: [
    ['Vad gör en Shopify byrå?', 'En Shopify byrå designar, bygger och utvecklar e-handel på Shopify: butiksbygge, tema, appar, SEO, konverteringsoptimering och förvaltning. BUILDAZE tar hela resan, från första designen till vidareutveckling efter lansering.'],
    ['Kan ni bygga min Shopify-butik?', 'Ja. Vi bygger Shopify-butiker för svenska varumärken: design, temautveckling, produktdata, betalning, frakt och de sidor som krävs. Du får en förhandsvisning varje vecka och testar med oss före lansering.'],
    ['Är ni Shopify-konsulter?', 'Ja. Du kan anlita oss som Shopify-konsult för ett enskilt projekt, till fast pris eller per timme, eller som en dedikerad utvecklare i ditt team.'],
    ['Vad kostar en Shopify byrå?', 'Det beror på projektet: omfattning, komplexitet och tidsplan. Vi föredrar fast pris för en tydlig omfattning, så att du vet kostnaden innan vi börjar, och jobbar även per timme. Villkor gäller. Varje förfrågan kan börja med 3 gratis förbättringar.'],
    ['Kan ni flytta min butik från WooCommerce till Shopify?', 'Ja. Vi flyttar produkter, kunder, ordrar och innehåll och sätter upp 301-omdirigeringar så att du behåller dina placeringar på Google. Mer på vår migreringssida (på engelska).'],
    ['Fungerar Klarna och Swish på Shopify?', 'Ja. Klarna och Swish finns via Shopify Payments, appar och andra betalleverantörer. Vi sätter upp de betalsätt som din leverantör stöder och visar dem tydligt i kassan.'],
    ['Har ni kontor i Stockholm eller Göteborg?', 'Vi jobbar på distans med varumärken i Stockholm, Göteborg, Malmö, Uppsala och hela Sverige, med möten på svensk tid (CET).'],
    ['Jobbar ni med Shopify Plus och B2B?', 'Ja. Vi bygger Shopify Plus-butiker och sätter upp Shopify B2B: företagskonton, prislistor, fakturabetalning och snabbeställning.'],
  ],
  ui: {
    home: 'Hem', crumbLabel: 'Brödsmulor', quick: 'Kort svar', newOrder: 'Ny order',
    workLabel: 'Riktiga Shopify-butiker', workT1: 'Shopify-butiker ', workT2: 'vi har byggt', workLead: 'Riktiga kundbutiker inom hälsa, skönhet, mode och hem.',
    workAlt: (t) => `Shopify-butik ${t}, byggd av BUILDAZE`, workMore: (n) => `Se alla ${n} butiker ↗`,
    rcLabel: 'Bevis, inte löften', rcT1: 'Resultat från ', rcT2: 'riktiga projekt', receipt: 'Kvitto',
    rc: [
      { title: 'Ny design av en Shopify-butik', where: 'Mobilbutik', unit: 'Lighthouse-prestandapoäng', lines: [['Tema', 'Ombyggt, lättare'], ['Appar', 'Granskade, färre'], ['Media', 'Optimerade']], note: 'Labbvärde på mobil. Inget löfte om försäljning.' },
      { title: 'Smart produktsökning', where: 'Produktsök', unit: 'Andel lägg i varukorg', lines: [['Sök', 'Bättre träffar'], ['Filter', 'Rensade attribut'], ['Rekommendationer', 'Relaterade produkter']], note: 'Mätt i kundens analysverktyg.' },
      { title: 'Shopify-portfolio', where: 'US · UK · AU · UAE · CA', unit: 'Shopify-projekt', cats: ['Hälsa & skönhet', 'Mode', 'Mat & hem'], note: 'Skärmbilder på vår Work-sida.' },
    ],
    howLabel: 'Så jobbar vi', howT1: 'Så jobbar vi ', howT2: 'tillsammans',
    steps: [['Förfrågan', 'Dag 1', 'Skicka din butik. Svar inom 2 timmar under arbetstid.'], ['Möte', 'Svensk tid', 'Mål, omfattning och tidsplan.'], ['Offert', 'Dag 2–4', 'Helst fast pris. Villkor gäller.'], ['Bygge', 'Varje vecka', 'Förhandsvisningar och veckovisa avstämningar.'], ['Lansering', 'Live', 'Testad med moms, Klarna och frakt.']],
    fitLabel: 'Passar vi?', fitT1: 'Passar det ', fitT2: 'dig?', fitYes: 'Passar om', fitNo: 'Passar inte om',
    faqLabel: 'Vanliga frågor', faqT1: 'Frågor om vår ', faqT2: 'Shopify byrå', faqMail: ['Fler frågor? Mejla ', '. En Shopify-utvecklare svarar inom 2 timmar under arbetstid.'],
    briefLabel: 'Förfrågan – 2 minuter', briefT1: '3 gratis förbättringar ', briefT2: 'för din butik', briefLead: 'Skicka butikens URL. En Shopify-utvecklare svarar inom 2 timmar under arbetstid.',
    freeT: 'Gratis: 3 förbättringar för din butik', freeP: 'Skicka butikens URL. En Shopify-utvecklare går igenom den och berättar vilka 3 saker du bör ändra först. Den fullständiga granskningen är bara gratis under kampanjer som Cyber Monday.',
    prog: ['Kontakt', 'Butik', 'Mål'], fName: 'Ditt namn', fNameErr: 'Fyll i ditt namn', fEmail: 'Jobbmejl', fEmailErr: 'Fyll i en giltig e-postadress', fUrl: 'Butikens URL (om den är live)',
    goals: ['Ny butik', 'Ny design', 'Shopify SEO', 'Shopify Plus', 'Flytt'], fMsg: 'Något mer vi bör veta?', noSpam: 'Ingen spam. NDA på begäran.', send: 'Skicka förfrågan',
    okT: 'Förfrågan mottagen.', okP: 'Vårt team kontaktar dig inom cirka 2 timmar under arbetstid. Brådskande? Ring',
    closeT1: 'Ditt Shopify-team, ', closeT2: 'redo.', closeLine: 'Skicka din butik. Vi svarar på svensk tid.', closeCta: 'Få 3 förbättringar', closeCall: 'Boka ett möte ↗',
    stickyLabel: 'Snabbkontakt', stickyText: '3 tips gratis', stickyBtn: 'Offert',
  },
};

export default function Page() {
  return <LocPage cfg={cfg} />;
}

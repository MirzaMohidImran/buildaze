import LocPage from '@/components/svc/shop/LocPage';
import { NL_VIEW, NL_PATH, NL_CITIES } from '@/components/svc/shop/nlMapData';

const PATH = '/nl/shopify-bureau';
const DESC = 'Shopify bureau voor Nederlandse merken: Shopify webshop laten maken, Shopify Plus, B2B, SEO en migratie. Prijzen incl. btw, iDEAL en AVG.';

export const metadata = {
  title: 'Shopify bureau: webshop laten maken & Shopify Plus | BUILDAZE',
  description: DESC,
  alternates: { canonical: PATH, languages: { 'nl-NL': PATH } },
  openGraph: { type: 'website', locale: 'nl_NL', title: 'Shopify bureau Nederland | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const cfg = {
  id: 'nl', path: PATH, name: 'Shopify bureau', desc: DESC, lang: 'nl-NL', htmlLang: 'nl', country: 'Nederland',
  areaCities: ['Amsterdam', 'Rotterdam', 'Den Haag', 'Utrecht', 'Eindhoven', 'Groningen', 'Tilburg', 'Nijmegen', 'Zwolle', 'Maastricht'],
  m: {
    view: NL_VIEW, path: NL_PATH, cities: NL_CITIES, hub: 'Amsterdam', width: 'min(100%, 600px)', fontM: '22px', toasts: 'tl', cut: 'bl',
    aria: 'Kaart van Nederland met bestellingen vanuit Amsterdam naar de grote steden',
    routes: ['Den Haag', 'Rotterdam', 'Eindhoven', 'Maastricht', 'Nijmegen', 'Enschede', 'Zwolle', 'Groningen'],
    label: {
      Amsterdam: [12, -12, 'start'], Rotterdam: [-12, 16, 'end'], 'Den Haag': [-12, -4, 'end'], Utrecht: [12, 4, 'start'], Eindhoven: [12, 5, 'start'],
      Groningen: [0, -16, 'middle'], Maastricht: [12, 5, 'start'], Zwolle: [12, 5, 'start'], Enschede: [-12, -10, 'end'], Nijmegen: [12, 8, 'start'],
    },
  },
  hero: {
    kick: 'Shopify bureau · Nederland', h1a: 'Shopify bureau ', h1b: 'Nederland.',
    lead: 'Shopify experts voor Nederlandse merken: Shopify webshop laten maken, Shopify Plus, B2B en migratie. Webshops ingericht op de Nederlandse klant: prijzen incl. btw, iDEAL en achteraf betalen, bezorging via pakketpunt en cookies volgens de AVG.',
    cta: '3 gratis verbeteringen', ghost: 'Bekijk webshops ↓',
    stats: [['Prijzen', '€ incl. btw'], ['Betalen', 'iDEAL'], ['Ervaring', '300+ projecten']],
    orders: [['Rotterdam', '€ 64,00 incl. btw', 'iDEAL'], ['Utrecht', '€ 112,50 incl. btw', 'Achteraf'], ['Groningen', '€ 38,00 incl. btw', 'iDEAL'], ['Eindhoven', '€ 86,20 incl. btw', 'Creditcard']],
    cut: ['Bezorging', 'Pakketpunt · morgen in huis'],
  },
  answer: {
    q: 'Wat doet een Shopify bureau in Nederland?',
    a: 'Een Shopify bureau in Nederland bouwt, ontwikkelt en laat Shopify webshops groeien voor Nederlandse merken: webshop laten maken, Shopify Plus, B2B, SEO en migratie. BUILDAZE richt elke webshop in op de Nederlandse klant, met prijzen incl. btw, iDEAL en achteraf betalen, bezorging via pakketpunt en cookies volgens de AVG.',
    facts: [['incl. btw', 'Prijzen zoals verwacht'], ['iDEAL', 'De betaalmethode van Nederland'], ['300+', 'Shopify-projecten']],
  },
  bento: {
    label: 'Gemaakt voor Nederland', t1: 'Wat Nederlandse klanten ', t2: 'verwachten',
    lead: 'Zes details die Nederlandse klanten meteen opvallen. Elke webshop die we voor Nederland bouwen heeft ze allemaal.',
    note: 'Levertijden zijn voorbeelden. Betaalmethoden hangen af van je betaalprovider.',
    cards: [
      { ic: 'tag', t: 'Prijzen incl. btw', p: 'De prijs die je ziet is de prijs die je betaalt, inclusief 21% btw. Geen verrassingen bij het afrekenen.', v: { type: 'vat', a: '€ 40,00', ae: 'excl. btw', b: '€ 48,40', be: 'incl. btw' } },
      { ic: 'split', t: 'iDEAL en achteraf betalen', p: 'iDEAL, creditcard en achteraf betalen: de betaalmethoden die Nederlanders gebruiken, afhankelijk van je betaalprovider.', v: { type: 'p3', items: ['Vandaag', '14 dagen', '30 dagen'] } },
      { ic: 'van', t: 'Bezorging via pakketpunt', p: 'Pakketpunt, thuis of ’s avonds: de opties die Nederlanders kiezen, met duidelijke levertijden.', v: { type: 'tax', rows: [['Pakketpunt', '1–2 dagen'], ['Thuis', '1–2 dagen'], ['Avondlevering', 'Morgen']] } },
      { ic: 'back', t: 'Eenvoudig retourneren', p: 'Een duidelijke retourpagina en de 14 dagen bedenktijd helder uitgelegd.', v: { type: 'ret', n: '14', label: 'dagen bedenktijd' } },
      { ic: 'aa', t: 'Voorwaarden en KvK-gegevens', p: 'De verplichte pagina’s en gegevens voor Nederland, klaar om door je jurist te laten controleren.', v: { type: 'en', items: ['Algemene voorwaarden', 'KvK- en btw-nummer', 'Privacyverklaring'] } },
      { ic: 'shield', t: 'Cookies volgens de AVG', p: 'Weigeren is net zo makkelijk als accepteren. Tracking start pas na toestemming.', v: { type: 'ck', items: ['Noodzakelijk', 'Statistieken', 'Marketing'] } },
    ],
  },
  cities: {
    label: 'Heel Nederland', t1: 'Shopify experts, ', t2: 'van Groningen tot Maastricht',
    lead: 'We werken op afstand met merken in heel Nederland, met calls op Nederlandse tijd.',
    list: [
      ['Amsterdam', 'Fashion, beauty en D2C-merken in de hoofdstad.', 'Shopify bureau Amsterdam'],
      ['Rotterdam', 'Retail, groothandel en B2B rond de haven.', 'Shopify bureau Rotterdam'],
      ['Utrecht', 'Lifestyle- en wonenmerken in het midden van het land.', 'Shopify specialist Utrecht'],
      ['Eindhoven', 'Tech, design en productmerken in de Brainport-regio.', 'Shopify ontwikkelaar Eindhoven'],
      ['Groningen', 'Groeiende merken in het Noorden.', 'Shopify expert Groningen'],
    ],
  },
  services: {
    label: 'Onze Shopify-diensten', t1: 'Alles voor Shopify, ', t2: 'één team',
    lead: 'Kies wat je nodig hebt. Elke pagina laat zien wat we doen, de planning en wat je krijgt (pagina’s in het Engels).',
    list: [
      ['store-design-development', 'Shopify webshop laten maken', 'Een webshop op maat voor jouw merk en klanten.', 'pen', true],
      ['shopify-plus', 'Shopify Plus bureau', 'Plus-shops, checkout en automatisering.', 'plus'],
      ['b2b', 'Shopify B2B', 'Zakelijke accounts, prijslijsten en betalen op factuur.', 'b2b'],
      ['migrations', 'Shopify migratie', 'Van Lightspeed, WooCommerce of Magento, zonder SEO-verlies.', 'swap', true],
      ['seo', 'Shopify SEO', 'Beter vindbaar in Google.nl en in AI-antwoorden.', 'up'],
      ['conversion-rate-optimization', 'Conversie-optimalisatie', 'Meer omzet uit hetzelfde verkeer.', 'funnel'],
      ['hire-shopify-developer', 'Shopify ontwikkelaar', 'Vaste prijs, per uur of als vast teamlid.', 'wrench', true],
      ['international-markets', 'Verkopen in België en de EU', 'Talen, valuta, btw en douane.', 'globe', true],
    ],
  },
  fit: {
    yes: ['Je bent een Nederlands merk op Shopify of je wilt overstappen', 'Je wilt een team dat de Nederlandse klant begrijpt', 'Je wilt ook in België of de rest van de EU verkopen'],
    no: ['Je hebt elke dag iemand op kantoor nodig', 'Je gebruikt Shopify niet en bent dat ook niet van plan', 'Je zoekt alleen de goedkoopste offerte'],
  },
  faq: [
    ['Wat doet een Shopify bureau?', 'Een Shopify bureau ontwerpt, bouwt en laat webshops op Shopify groeien: webshop laten maken, thema op maat, apps, SEO, conversie-optimalisatie en onderhoud. BUILDAZE doet het hele traject, van het eerste ontwerp tot doorontwikkeling na de livegang.'],
    ['Kan ik bij jullie een Shopify webshop laten maken?', 'Ja. We bouwen Shopify webshops voor Nederlandse merken: ontwerp, thema-ontwikkeling, productdata, betaalmethoden, verzending en de verplichte pagina’s. Je krijgt elke week een preview-link en test mee voor de livegang.'],
    ['Zijn jullie een Shopify Plus bureau?', 'Ja. We bouwen Shopify Plus shops en richten Shopify B2B in: zakelijke accounts, prijslijsten, betalen op factuur en snel bestellen.'],
    ['Wat kost een Shopify bureau?', 'Dat hangt af van het project: omvang, complexiteit en planning. We werken bij voorkeur met een vaste prijs voor een vaste scope, zodat je de kosten vooraf kent, en ook per uur. Voorwaarden van toepassing. Elke aanvraag kan starten met 3 gratis verbeteringen.'],
    ['Kunnen jullie mijn webshop van Lightspeed of WooCommerce naar Shopify migreren?', 'Ja. We zetten producten, klanten, bestellingen en content over en richten 301-redirects in, zodat je posities in Google behouden blijven. Meer op onze migratiepagina (in het Engels).'],
    ['Doen jullie ook Shopify SEO?', 'Ja. Shopify SEO hoort bij onze diensten: structuur van collecties, titels en meta, gestructureerde data, snelheid, content en zichtbaarheid in AI-antwoorden zoals ChatGPT. Typische Shopify-problemen zoals dubbele product-URL’s lossen we ook op.'],
    ['Hebben jullie een kantoor in Amsterdam of Rotterdam?', 'We werken op afstand met merken in Amsterdam, Rotterdam, Utrecht, Eindhoven, Groningen en heel Nederland, met calls op Nederlandse tijd (CET).'],
    ['Werkt iDEAL op Shopify?', 'Ja. iDEAL is beschikbaar via Shopify Payments en andere betaalproviders. We zetten iDEAL, creditcard en achteraf betalen klaar, afhankelijk van wat jouw provider ondersteunt.'],
  ],
  ui: {
    home: 'Home', crumbLabel: 'Kruimelpad', quick: 'Kort antwoord', newOrder: 'Nieuwe bestelling',
    workLabel: 'Echte Shopify-shops', workT1: 'Shopify-shops ', workT2: 'die we bouwden', workLead: 'Echte klantshops in gezondheid, beauty, mode en wonen.',
    workAlt: (t) => `Shopify-shop ${t}, gebouwd door BUILDAZE`, workMore: (n) => `Bekijk alle ${n} shops ↗`,
    rcLabel: 'Bewijs, geen beloftes', rcT1: 'Resultaten uit ', rcT2: 'echte projecten', receipt: 'Bon',
    rc: [
      { title: 'Redesign van een Shopify-shop', where: 'Mobiele shop', unit: 'Lighthouse-prestatiescore', lines: [['Thema', 'Opnieuw gebouwd, lichter'], ['Apps', 'Gecontroleerd, minder'], ['Media', 'Geoptimaliseerd']], note: 'Labscore op mobiel. Geen omzetbelofte.' },
      { title: 'Slimme productzoekfunctie', where: 'Productontdekking', unit: 'Add-to-cart-ratio', lines: [['Zoeken', 'Betere resultaten'], ['Filters', 'Attributen opgeschoond'], ['Aanbevelingen', 'Gerelateerde producten']], note: 'Gemeten in de analytics van de klant.' },
      { title: 'Shopify-portfolio', where: 'US · UK · AU · UAE · CA', unit: 'Shopify-projecten', cats: ['Gezondheid & beauty', 'Mode', 'Food & wonen'], note: 'Screenshots op onze Work-pagina.' },
    ],
    howLabel: 'Zo werken we', howT1: 'Zo werken we ', howT2: 'samen',
    steps: [['Aanvraag', 'Dag 1', 'Stuur je shop. Reactie binnen 2 uur tijdens werktijden.'], ['Call', 'Nederlandse tijd', 'Doelen, scope en planning afstemmen.'], ['Offerte', 'Dag 2–4', 'Bij voorkeur een vaste prijs. Voorwaarden van toepassing.'], ['Bouwen', 'Elke week', 'Preview-links en wekelijkse updates.'], ['Livegang', 'Live', 'Getest met btw, iDEAL en verzending.']],
    fitLabel: 'Een match?', fitT1: 'Past dit ', fitT2: 'bij jou?', fitYes: 'Past als', fitNo: 'Liever niet als',
    faqLabel: 'Veelgestelde vragen', faqT1: 'Vragen aan ons ', faqT2: 'Shopify bureau', faqMail: ['Nog een vraag? Mail naar ', '. Een Shopify-ontwikkelaar reageert binnen 2 uur tijdens werktijden.'],
    briefLabel: 'Aanvraag – 2 minuten', briefT1: '3 gratis verbeteringen ', briefT2: 'voor je webshop', briefLead: 'Stuur de URL van je shop. Een Shopify-ontwikkelaar reageert binnen 2 uur tijdens werktijden.',
    freeT: 'Gratis: 3 verbeteringen voor je shop', freeP: 'Stuur de URL van je shop. Een Shopify-ontwikkelaar bekijkt hem en vertelt je welke 3 dingen je het eerst moet aanpakken. De volledige audit is alleen gratis tijdens acties zoals Cyber Monday.',
    prog: ['Contact', 'Shop', 'Doel'], fName: 'Je naam', fNameErr: 'Vul je naam in', fEmail: 'Zakelijk e-mailadres', fEmailErr: 'Vul een geldig e-mailadres in', fUrl: 'URL van je shop (als die al live is)',
    goals: ['Nieuwe webshop', 'Redesign', 'Shopify Plus', 'Migratie', 'SEO'], fMsg: 'Nog iets wat we moeten weten?', noSpam: 'Geen spam. NDA op verzoek.', send: 'Aanvraag versturen',
    okT: 'Aanvraag ontvangen.', okP: 'Ons team neemt tijdens werktijden binnen ongeveer 2 uur contact met je op. Dringend? Bel',
    closeT1: 'Jouw Shopify-team, ', closeT2: 'klaar.', closeLine: 'Stuur je shop. We reageren op Nederlandse tijd.', closeCta: '3 verbeteringen aanvragen', closeCall: 'Plan een call ↗',
    stickyLabel: 'Snel contact', stickyText: '3 tips gratis', stickyBtn: 'Offerte',
  },
};

export default function Page() {
  return <LocPage cfg={cfg} />;
}

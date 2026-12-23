import LocPage from '@/components/svc/shop/LocPage';
import { IT_VIEW, IT_PATH, IT_CITIES } from '@/components/svc/shop/itMapData';

const PATH = '/it/agenzia-shopify';
const DESC = 'Agenzia Shopify per brand italiani: creazione e-commerce Shopify, SEO Shopify, Shopify Plus, B2B e migrazione. Prezzi IVA inclusa e GDPR.';

export const metadata = {
  title: 'Agenzia Shopify: creazione e-commerce e SEO | BUILDAZE',
  description: DESC,
  alternates: { canonical: PATH, languages: { 'it-IT': PATH } },
  openGraph: { type: 'website', locale: 'it_IT', title: 'Agenzia Shopify Italia | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const cfg = {
  id: 'it', path: PATH, name: 'Agenzia Shopify', desc: DESC, lang: 'it-IT', htmlLang: 'it', country: 'Italia',
  areaCities: ['Milano', 'Roma', 'Torino', 'Napoli', 'Bologna', 'Firenze', 'Venezia', 'Bari', 'Palermo', 'Cagliari'],
  m: {
    view: IT_VIEW, path: IT_PATH, cities: IT_CITIES, hub: 'Milano', width: 'min(100%, 600px)', fontM: '22px', toasts: 'tr', cut: 'bl',
    aria: 'Mappa dell’Italia con le spedizioni da Milano verso le principali città',
    routes: ['Venezia', 'Bologna', 'Firenze', 'Roma', 'Napoli', 'Bari', 'Palermo', 'Cagliari'],
    label: {
      Milano: [-12, -10, 'end'], Torino: [0, 24, 'middle'], Venezia: [12, -6, 'start'], Bologna: [12, 5, 'start'], Firenze: [-12, 10, 'end'],
      Roma: [-12, 5, 'end'], Napoli: [12, 10, 'start'], Bari: [12, -8, 'start'], Palermo: [0, 26, 'middle'], Cagliari: [0, 26, 'middle'],
    },
  },
  hero: {
    kick: 'Agenzia Shopify · Italia', h1a: 'Agenzia Shopify ', h1b: 'in Italia.',
    lead: 'Esperti Shopify per brand italiani: creazione e-commerce Shopify, SEO Shopify, Shopify Plus e B2B. Negozi pensati per il cliente italiano: prezzi IVA inclusa, PayPal e pagamento in 3 rate, ritiro in punto di consegna e cookie conformi al GDPR.',
    cta: '3 miglioramenti gratis', ghost: 'Vedi i negozi ↓',
    stats: [['Prezzi', '€ IVA incl.'], ['Pagamenti', 'PayPal + rate'], ['Esperienza', '300+ progetti']],
    orders: [['Roma', '64,00 € IVA incl.', 'PayPal'], ['Napoli', '112,50 € IVA incl.', 'In 3 rate'], ['Torino', '38,00 € IVA incl.', 'Carta'], ['Bologna', '86,20 € IVA incl.', 'Satispay']],
    cut: ['Spedizione', 'Punto di ritiro · 24–48 h'],
  },
  answer: {
    q: 'Cosa fa un’agenzia Shopify in Italia?',
    a: 'Un’agenzia Shopify in Italia crea, sviluppa e fa crescere negozi Shopify per brand italiani: creazione e-commerce, SEO Shopify, Shopify Plus, B2B e migrazione. BUILDAZE configura ogni negozio per il cliente italiano, con prezzi IVA inclusa, PayPal e pagamento in 3 rate, punti di ritiro e cookie conformi al GDPR.',
    facts: [['IVA incl.', 'Prezzi finali in €'], ['GDPR', 'Cookie conformi al Garante'], ['300+', 'Progetti Shopify']],
  },
  bento: {
    label: 'Pensato per l’Italia', t1: 'Cosa si aspetta il cliente ', t2: 'italiano',
    lead: 'Sei dettagli che il cliente italiano nota subito. Ogni negozio che realizziamo per l’Italia li ha tutti.',
    note: 'I tempi di consegna sono esempi. I metodi di pagamento dipendono dal tuo provider.',
    cards: [
      { ic: 'tag', t: 'Prezzi IVA inclusa', p: 'Il prezzo che vedi è quello che paghi, con il 22 % di IVA incluso. Nessuna sorpresa al checkout.', v: { type: 'vat', a: '40,00 €', ae: 'IVA escl.', b: '48,80 €', be: 'IVA incl.' } },
      { ic: 'split', t: 'PayPal e pagamento in 3 rate', p: 'Carta, PayPal, Satispay e pagamento in 3 rate: i metodi che usano gli italiani, in base al tuo provider di pagamento.', v: { type: 'p3', items: ['Oggi', '30 giorni', '60 giorni'] } },
      { ic: 'van', t: 'Ritiro in punto di consegna', p: 'Punto di ritiro, domicilio o express: le opzioni che scelgono gli italiani, con tempi chiari.', v: { type: 'tax', rows: [['Punto di ritiro', '24–48 h'], ['A domicilio', '24–72 h'], ['Express', '24 h']] } },
      { ic: 'back', t: 'Resi semplici', p: 'Una pagina resi chiara e il diritto di recesso di 14 giorni spiegato bene.', v: { type: 'ret', n: '14', label: 'giorni di recesso' } },
      { ic: 'aa', t: 'Partita IVA e condizioni di vendita', p: 'Le pagine e i dati obbligatori in Italia, pronti per la revisione del tuo consulente legale.', v: { type: 'en', items: ['Partita IVA nel footer', 'Condizioni di vendita', 'Privacy policy'] } },
      { ic: 'shield', t: 'Cookie conformi al Garante', p: 'Rifiutare deve essere facile come accettare. Il tracciamento parte solo dopo il consenso.', v: { type: 'ck', items: ['Necessari', 'Statistiche', 'Marketing'] } },
    ],
  },
  cities: {
    label: 'In tutta Italia', t1: 'Esperti Shopify, ', t2: 'da Milano a Palermo',
    lead: 'Lavoriamo da remoto con brand in tutta Italia, con chiamate in orario italiano.',
    list: [
      ['Milano', 'Moda, design e brand D2C in Lombardia.', 'Agenzia Shopify Milano'],
      ['Roma', 'Lifestyle, food e brand in crescita nel Lazio.', 'Agenzia Shopify Roma'],
      ['Torino', 'Food, artigianato e produzione in Piemonte.', 'Sviluppo Shopify Torino'],
      ['Bologna', 'Packaging, food e B2B in Emilia-Romagna.', 'Esperto Shopify Bologna'],
      ['Napoli', 'Moda, sartoria e prodotti tipici della Campania.', 'Agenzia SEO Shopify Napoli'],
    ],
  },
  services: {
    label: 'I nostri servizi Shopify', t1: 'Tutto Shopify, ', t2: 'un solo team',
    lead: 'Scegli ciò che ti serve. Ogni pagina spiega cosa facciamo, i tempi e cosa ricevi (pagine in inglese).',
    list: [
      ['store-design-development', 'Creazione e-commerce Shopify', 'Un negozio su misura per il tuo brand e i tuoi clienti.', 'pen', true],
      ['seo', 'Agenzia SEO Shopify', 'Posizionarsi su Google.it e nelle risposte dell’IA.', 'up'],
      ['shopify-plus', 'Agenzia Shopify Plus', 'Negozi Plus, checkout e automazioni.', 'plus'],
      ['migrations', 'Migrazione a Shopify', 'Da WooCommerce, PrestaShop o Magento, senza perdere SEO.', 'swap', true],
      ['b2b', 'Shopify B2B', 'Account aziendali, listini e pagamento a 30 giorni.', 'b2b'],
      ['conversion-rate-optimization', 'Ottimizzazione conversioni', 'Più vendite con lo stesso traffico.', 'funnel'],
      ['hire-shopify-developer', 'Sviluppatore Shopify', 'Prezzo fisso, a ore o dedicato.', 'wrench', true],
      ['international-markets', 'Vendere in Europa', 'Lingue, valute, IVA e dogane.', 'globe', true],
    ],
  },
  fit: {
    yes: ['Sei un brand italiano su Shopify o vuoi passarci', 'Vuoi un team che conosce il cliente italiano', 'Vuoi vendere anche nel resto d’Europa'],
    no: ['Ti serve qualcuno in ufficio ogni giorno', 'Non usi Shopify e non pensi di usarlo', 'Cerchi solo il preventivo più basso'],
  },
  faq: [
    ['Cosa fa un’agenzia Shopify?', 'Un’agenzia Shopify progetta, sviluppa e fa crescere negozi online su Shopify: creazione del sito, tema su misura, app, SEO, ottimizzazione delle conversioni e manutenzione. BUILDAZE segue tutto il percorso, dal primo design alla crescita dopo il lancio.'],
    ['Potete creare il mio e-commerce su Shopify?', 'Sì. Realizziamo e-commerce Shopify per brand italiani: design, sviluppo del tema, schede prodotto, pagamenti, spedizioni e pagine obbligatorie. Ogni settimana ricevi un link di anteprima e testi con noi prima del lancio.'],
    ['Siete un’agenzia SEO Shopify?', 'Sì. La SEO Shopify è uno dei nostri servizi: struttura delle collezioni, title e meta, dati strutturati, velocità, contenuti e visibilità nelle risposte dell’IA come ChatGPT. Risolviamo anche problemi tipici di Shopify, come gli URL prodotto duplicati.'],
    ['Quanto costa un’agenzia Shopify?', 'Dipende dal progetto: dimensioni, complessità e tempi. Preferiamo preventivi a prezzo fisso, così conosci il costo prima di iniziare, e lavoriamo anche a ore. Si applicano termini e condizioni. Ogni richiesta può partire con 3 miglioramenti gratis.'],
    ['Potete migrare il mio negozio da WooCommerce o PrestaShop a Shopify?', 'Sì. Migriamo prodotti, clienti, ordini e contenuti, con redirect 301 per mantenere il posizionamento su Google. Più dettagli nella nostra pagina sulla migrazione (in inglese).'],
    ['Lavorate con Shopify Plus e B2B?', 'Sì. Realizziamo negozi Shopify Plus e configuriamo Shopify B2B: account aziendali, listini prezzi, pagamento a 30 giorni e ordini rapidi.'],
    ['Avete un ufficio a Milano o a Roma?', 'Lavoriamo da remoto con brand di Milano, Roma, Torino, Bologna, Napoli e di tutta Italia, con chiamate in orario italiano (CET).'],
    ['Il negozio è conforme al GDPR?', 'Configuriamo un banner cookie in cui rifiutare è facile come accettare, come chiede il Garante Privacy, e le pagine condizioni di vendita e privacy policy, con la Partita IVA visibile. I testi li verifica il tuo consulente legale.'],
  ],
  ui: {
    home: 'Home', crumbLabel: 'Percorso', quick: 'Risposta rapida', newOrder: 'Nuovo ordine',
    workLabel: 'Negozi Shopify reali', workT1: 'Negozi Shopify ', workT2: 'realizzati', workLead: 'Negozi reali di clienti in salute, bellezza, moda e casa.',
    workAlt: (t) => `Negozio Shopify ${t} realizzato da BUILDAZE`, workMore: (n) => `Vedi tutti i ${n} negozi ↗`,
    rcLabel: 'Prove, non promesse', rcT1: 'Risultati di ', rcT2: 'progetti reali', receipt: 'Ricevuta',
    rc: [
      { title: 'Restyling di un negozio Shopify', where: 'Negozio mobile', unit: 'Punteggio Lighthouse performance', lines: [['Tema', 'Ricostruito, più leggero'], ['App', 'Verificate, ridotte'], ['Media', 'Ottimizzati']], note: 'Punteggio di laboratorio su mobile. Non è una promessa di vendite.' },
      { title: 'Ricerca prodotto intelligente', where: 'Scoperta prodotto', unit: 'Tasso di aggiunta al carrello', lines: [['Ricerca', 'Risultati migliori'], ['Filtri', 'Attributi puliti'], ['Suggerimenti', 'Prodotti correlati']], note: 'Misurato negli analytics del cliente.' },
      { title: 'Portfolio Shopify', where: 'US · UK · AU · UAE · CA', unit: 'Progetti Shopify', cats: ['Salute e bellezza', 'Moda', 'Food e casa'], note: 'Screenshot nella nostra pagina Work.' },
    ],
    howLabel: 'Come lavoriamo', howT1: 'Come lavoriamo ', howT2: 'con te',
    steps: [['Richiesta', 'Giorno 1', 'Invia il negozio. Risposta entro 2 ore in orario lavorativo.'], ['Chiamata', 'Orario italiano', 'Obiettivi, perimetro e tempi concordati.'], ['Preventivo', 'Giorni 2–4', 'Preferibilmente a prezzo fisso. Si applicano condizioni.'], ['Sviluppo', 'Ogni settimana', 'Link di anteprima e aggiornamenti settimanali.'], ['Lancio', 'Online', 'Testato con IVA, pagamenti e spedizioni.']],
    fitLabel: 'Siamo adatti?', fitT1: 'Fa al caso ', fitT2: 'tuo?', fitYes: 'Sì, se', fitNo: 'Meglio di no, se',
    faqLabel: 'Domande frequenti', faqT1: 'Domande sulla nostra ', faqT2: 'agenzia Shopify', faqMail: ['Altre domande? Scrivi a ', '. Uno sviluppatore Shopify ti risponde entro 2 ore in orario lavorativo.'],
    briefLabel: 'Richiesta – 2 minuti', briefT1: '3 miglioramenti gratis ', briefT2: 'per il tuo negozio', briefLead: 'Invia l’URL del tuo negozio. Uno sviluppatore Shopify ti risponde entro 2 ore in orario lavorativo.',
    freeT: 'Gratis: 3 miglioramenti per il tuo negozio', freeP: 'Invia l’URL del tuo negozio. Uno sviluppatore Shopify lo analizza e ti indica le 3 modifiche da fare per prime. L’audit completo è gratuito solo durante promozioni come il Cyber Monday.',
    prog: ['Contatto', 'Negozio', 'Obiettivo'], fName: 'Il tuo nome', fNameErr: 'Inserisci il tuo nome', fEmail: 'Email aziendale', fEmailErr: 'Inserisci un’email valida', fUrl: 'URL del negozio (se è online)',
    goals: ['Nuovo negozio', 'Restyling', 'SEO Shopify', 'Shopify Plus', 'Migrazione'], fMsg: 'Qualcos’altro da dirci?', noSpam: 'Niente spam. NDA su richiesta.', send: 'Invia richiesta',
    okT: 'Richiesta ricevuta.', okP: 'Il nostro team ti contatterà entro circa 2 ore in orario lavorativo. È urgente? Chiama',
    closeT1: 'Il tuo team Shopify, ', closeT2: 'pronto.', closeLine: 'Invia il tuo negozio. Rispondiamo in orario italiano.', closeCta: 'Ottieni 3 miglioramenti', closeCall: 'Prenota una chiamata ↗',
    stickyLabel: 'Contatto rapido', stickyText: '3 consigli gratis', stickyBtn: 'Preventivo',
  },
};

export default function Page() {
  return <LocPage cfg={cfg} />;
}

import BtnIcon from '@/components/BtnIcon';
import SvcPage from '@/components/svc/SvcPage';
import { FR_VIEW, FR_PATH, FR_CITIES } from '@/components/svc/shop/frMapData';
import { Ico } from '@/components/svc/shop/ShopIcons';
import { spHref, SpHead } from '@/components/svc/shop/ShopKit';
import {
  FrLd, FrCrumb, FrAnswer, FrCheckout, FrReceipts, FrWork, FrFit, FrFaq, FrBrief, FrSticky, FrClose,
} from '@/components/svc/shop/FrKit';

const PATH = '/fr/agence-shopify';
const NAME = 'Agence Shopify';
const DESC = 'Agence Shopify pour les marques françaises : création de site Shopify, SEO Shopify, Shopify Plus, B2B et migration. Prix TTC et RGPD.';

export const metadata = {
  title: 'Agence Shopify : création de site et SEO Shopify | BUILDAZE',
  description: DESC,
  alternates: { canonical: PATH, languages: { 'fr-FR': PATH } },
  openGraph: { type: 'website', locale: 'fr_FR', title: 'Agence Shopify | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['Que fait une agence Shopify ?', 'Une agence Shopify conçoit, développe et fait grandir des boutiques en ligne sur Shopify : création du site, thème sur mesure, applications, SEO, optimisation de la conversion et maintenance. BUILDAZE couvre tout ce parcours, de la première maquette au suivi après lancement.'],
  ['Travaillez-vous avec des marques françaises ?', 'Oui. Nous créons et faisons grandir des boutiques Shopify pour des marques dans de nombreux pays. Chaque boutique pour la France est pensée pour l’acheteur français : prix TTC en euros, paiement en plusieurs fois, livraison en point relais, mentions légales et cookies conformes.'],
  ['Êtes-vous une agence SEO Shopify ?', 'Oui. Le SEO Shopify fait partie de nos services : structure des collections, balises, données structurées, vitesse, contenu et visibilité dans les réponses des IA comme ChatGPT. Nous corrigeons aussi les problèmes propres à Shopify, comme les URL de produits en double.'],
  ['Combien coûte une agence Shopify ?', 'Le prix dépend du projet : taille, complexité et délais. Nous privilégions les devis au forfait, pour que vous connaissiez le coût avant de commencer, et travaillons aussi au temps passé. Conditions générales applicables. Chaque demande peut commencer par 3 améliorations offertes.'],
  ['Pouvez-vous migrer ma boutique WooCommerce ou PrestaShop vers Shopify ?', 'Oui. Nous migrons produits, clients, commandes et contenus, avec les redirections 301 pour garder votre référencement. Voir notre page migration (en anglais).'],
  ['Travaillez-vous avec Shopify Plus et le B2B ?', 'Oui. Nous réalisons des boutiques Shopify Plus et configurons Shopify B2B : comptes entreprises, listes de prix, paiement à 30 jours et commandes rapides.'],
  ['Êtes-vous basés à Paris ou à Lyon ?', 'Nous travaillons à distance avec des marques à Paris, Lyon, Marseille, Bordeaux, Lille et partout en France, avec des appels aux heures françaises.'],
  ['Le site est-il conforme au RGPD et à la CNIL ?', 'Nous mettons en place un bandeau cookies où refuser est aussi simple qu’accepter, comme le demande la CNIL, ainsi que les pages mentions légales, CGV et politique de confidentialité. Votre conseil juridique valide les textes.'],
];

const ROUTES = ['Lille', 'Strasbourg', 'Lyon', 'Nice', 'Marseille', 'Toulouse', 'Bordeaux', 'Nantes'];
const ORDERS = [['Lyon', '64,00 € TTC', 'CB'], ['Marseille', '112,50 € TTC', 'Paiement en 3 fois'], ['Bordeaux', '38,00 € TTC', 'Apple Pay'], ['Lille', '86,20 € TTC', 'Point relais']];
const LABEL = {
  Paris: [12, -8, 'start'], Lille: [12, 4, 'start'], Strasbourg: [-12, -8, 'end'], Lyon: [12, 4, 'start'], Marseille: [0, 24, 'middle'],
  Nice: [-4, 24, 'middle'], Toulouse: [0, 24, 'middle'], Bordeaux: [-12, 4, 'end'], Nantes: [-12, 4, 'end'],
};

function arc(a, b) {
  const [x1, y1] = FR_CITIES[a]; const [x2, y2] = FR_CITIES[b];
  const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2;
  const dx = x2 - x1; const dy = y2 - y1; const k = 0.2;
  return `M${x1} ${y1} Q${(mx - dy * k).toFixed(1)} ${(my + dx * k).toFixed(1)} ${x2} ${y2}`;
}

function FrMap() {
  return (
    <svg className="sp-ukm__svg sp-frm__svg" viewBox={FR_VIEW} role="img" aria-label="Carte de la France avec les livraisons depuis Paris vers les grandes villes">
      <defs>
        <pattern id="sp-frm-dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" /></pattern>
        <linearGradient id="sp-frm-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8f542" stopOpacity=".16" /><stop offset="1" stopColor="#FF4F1F" stopOpacity=".12" /></linearGradient>
      </defs>
      <path d={FR_PATH} className="sp-frm__fill" />
      <path d={FR_PATH} className="sp-frm__dots" />
      <path d={FR_PATH} className="sp-ukm__edge" pathLength="1" />
      {ROUTES.map((c, i) => (
        <g key={c}>
          <path id={`sp-frr-${i}`} d={arc('Paris', c)} className="sp-ukm__route" pathLength="1" style={{ '--i': i }} />
          <circle r="4" className="sp-ukm__pkt">
            <animateMotion dur={`${2.8 + (i % 3) * 0.6}s`} begin={`${i * 0.4}s`} repeatCount="indefinite"><mpath href={`#sp-frr-${i}`} /></animateMotion>
          </circle>
        </g>
      ))}
      {Object.entries(FR_CITIES).map(([c, [x, y]], i) => {
        const [dx, dy, anchor] = LABEL[c];
        return (
          <g key={c} className={`sp-ukm__city sp-frm__city${c === 'Paris' ? ' is-hub' : ''}`} style={{ '--i': i }}>
            <circle cx={x} cy={y} r={c === 'Paris' ? 7.5 : 4.8} className="sp-ukm__pin" />
            <circle cx={x} cy={y} r="13" className="sp-ukm__ring" />
            <text x={x + dx} y={y + dy} textAnchor={anchor}>{c}</text>
          </g>
        );
      })}
    </svg>
  );
}

function FrHero() {
  return (
    <section className="sp-hero sp-hero--uk sp-hero--fr">
      <div className="sp-ukbg" aria-hidden="true"><i className="sp-ukbg__b1"></i><i className="sp-ukbg__b2"></i><i className="sp-ukbg__b3"></i><span className="sp-ukbg__dots"></span><span className="sp-ukbg__grain"></span></div>
      <div className="sp-hero__grid sp-frm__grid wrap">
        <div className="sp-hero__copy">
          <FrCrumb name="Agence Shopify" />
          <span className="sp-hero__kick mono" data-reveal=""><i className="sp-dot" aria-hidden="true"></i>Agence Shopify · France</span>
          <h1 className="sp-hero__h" data-split="">{'Agence Shopify '}<span className="it">en France.</span></h1>
          <p className="sp-hero__lead" data-reveal="">Experts Shopify pour les marques françaises : création de site, SEO Shopify, Shopify Plus et B2B. Des boutiques pensées pour l’acheteur français : prix TTC en euros, paiement en plusieurs fois, livraison en point relais et conformité RGPD.</p>
          <div className="sp-hero__cta" data-reveal="">
            <a className="btn btn--sun" href="#brief">3 améliorations offertes <BtnIcon /></a>
            <a className="sp-ghost mono" href="#work">Voir nos boutiques ↓</a>
          </div>
          <dl className="sp-ukstat" data-reveal="">
            <div><dt className="mono">Prix</dt><dd>€ TTC</dd></div>
            <div><dt className="mono">Appels</dt><dd>Heure de Paris</dd></div>
            <div><dt className="mono">Expérience</dt><dd>300+ projets</dd></div>
          </dl>
        </div>
        <div className="sp-hero__stage sp-ukm sp-frm" aria-hidden="true">
          <FrMap />
          <div className="sp-ukm__toasts sp-frm__toasts">
            {ORDERS.map(([c, p, m], i) => (
              <div key={c} className="sp-ukm__toast" style={{ '--i': i }}>
                <span className="sp-ukm__ic"><Ico name="bag" /></span>
                <div><b>Nouvelle commande · {c}</b><span className="mono">{p} · {m}</span></div>
              </div>
            ))}
          </div>
          <div className="sp-ukm__cut sp-frm__cut">
            <span className="mono">Livraison</span>
            <b>Point relais · 48 h</b>
            <i aria-hidden="true"><em></em></i>
          </div>
        </div>
      </div>
    </section>
  );
}

const CITIES = [
  ['Paris', 'Mode, beauté et marques DTC en Île-de-France.'],
  ['Lyon', 'Marques lifestyle, gastronomie et B2B en Auvergne-Rhône-Alpes.'],
  ['Marseille', 'Cosmétique, bien-être et produits du Sud.'],
  ['Bordeaux', 'Vins, épicerie fine et marques de la Nouvelle-Aquitaine.'],
  ['Lille', 'Retail, mode et e-commerce dans les Hauts-de-France.'],
];

const SERVICES = [
  ['store-design-development', 'Création de site Shopify', 'Une boutique sur mesure, pensée pour votre marque et vos clients.', 'pen', true],
  ['seo', 'Agence SEO Shopify', 'Ressortir sur Google.fr et dans les réponses des IA.', 'up'],
  ['shopify-plus', 'Agence Shopify Plus', 'Boutiques Plus, checkout et automatisations.', 'plus'],
  ['b2b', 'Shopify B2B', 'Comptes pros, listes de prix et paiement à 30 jours.', 'b2b'],
  ['migrations', 'Migration vers Shopify', 'Depuis WooCommerce, PrestaShop ou Magento, SEO préservé.', 'swap', true],
  ['conversion-rate-optimization', 'Optimisation de la conversion', 'Plus de ventes avec le même trafic.', 'funnel'],
  ['hire-shopify-developer', 'Développeur Shopify', 'Au forfait, au temps passé ou dédié.', 'wrench', true],
  ['international-markets', 'Vendre en Europe', 'Langues, devises, TVA et droits de douane.', 'globe', true],
];

export default function Page() {
  return (
    <SvcPage lang="fr" body="page-svc-shopify page-sp" current="Shopify">
      <div lang="fr">
        <FrLd
          path={PATH} name={NAME} desc={DESC} faq={FAQ}
          area={[{ '@type': 'Country', name: 'France' }, ...['Paris', 'Lyon', 'Marseille', 'Toulouse', 'Bordeaux', 'Lille', 'Nantes', 'Strasbourg', 'Nice'].map((c) => ({ '@type': 'City', name: c }))]}
        />

        <FrHero />

        <FrAnswer
          q="Que fait une agence Shopify en France ?"
          a="Une agence Shopify en France crée, développe et fait grandir des boutiques Shopify pour des marques françaises : création de site, SEO Shopify, Shopify Plus, B2B et migration. BUILDAZE configure chaque boutique pour l’acheteur français, avec prix TTC, paiement en plusieurs fois, points relais et conformité RGPD."
          facts={[['€ TTC', 'Prix affichés à la française'], ['RGPD', 'Cookies conformes CNIL'], ['300+', 'Projets Shopify']]}
        />

        {/* Signature : ce que l'acheteur français attend. */}
        <section className="section wrap">
          <SpHead n="01" label="Pensé pour la France" title={<>{'Ce que les acheteurs français '}<span className="it">attendent</span></>} lead="Six détails que l’acheteur français remarque tout de suite. Chaque boutique que nous réalisons pour la France les intègre." />
          <div className="sp-ukb">
            <article className="sp-ukb__c sp-ukb__c--vat" data-reveal="">
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="tag" /></span><span className="mono">01</span></div>
              <b>Prix TTC en euros</b><p>Le prix affiché est celui payé, TVA comprise. Pas de mauvaise surprise au paiement.</p>
              <div className="sp-ukb__vis sp-vat" aria-hidden="true"><span className="sp-vat__a">40,00 € <em className="mono">HT</em></span><span className="sp-vat__b">48,00 € <em className="mono">TTC</em></span></div>
            </article>
            <article className="sp-ukb__c sp-ukb__c--pay" data-reveal="" style={{ '--d': '.06s' }}>
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="split" /></span><span className="mono">02</span></div>
              <b>Paiement en plusieurs fois</b><p>Carte bancaire, Apple Pay et paiement en 3 ou 4 fois, selon votre prestataire de paiement.</p>
              <div className="sp-ukb__vis sp-p3" aria-hidden="true">{['Aujourd’hui', '30 jours', '60 jours'].map((t, i) => <span key={t} style={{ '--i': i }}><i></i><em className="mono">{t}</em></span>)}</div>
            </article>
            <article className="sp-ukb__c sp-ukb__c--del" data-reveal="" style={{ '--d': '.12s' }}>
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="van" /></span><span className="mono">03</span></div>
              <b>Livraison en point relais</b><p>Point relais, domicile ou express : les options que les Français utilisent, avec les délais affichés.</p>
              <ul className="sp-ukb__vis sp-tax" aria-hidden="true">{[['Point relais', '2–4 jours'], ['Domicile', '2–3 jours'], ['Express', '24 h']].map(([p, r], i) => <li key={p} style={{ '--i': i }}><span>{p}</span><b className="mono">{r}</b></li>)}</ul>
            </article>
            <article className="sp-ukb__c sp-ukb__c--ret" data-reveal="">
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="back" /></span><span className="mono">04</span></div>
              <b>Retours simples</b><p>Une page retours claire et le droit de rétractation de 14 jours bien expliqué.</p>
              <div className="sp-ukb__vis sp-ret" aria-hidden="true"><span className="sp-ret__n">14</span><span className="mono">jours de rétractation</span></div>
            </article>
            <article className="sp-ukb__c sp-ukb__c--en" data-reveal="" style={{ '--d': '.06s' }}>
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="aa" /></span><span className="mono">05</span></div>
              <b>Mentions légales et CGV</b><p>Les pages obligatoires en France, prêtes à valider par votre conseil.</p>
              <ul className="sp-ukb__vis sp-en sp-en--fr" aria-hidden="true">{['Mentions légales', 'CGV', 'Médiateur de la consommation'].map((t, i) => <li key={t} style={{ '--i': i }}><span aria-hidden="true">✓</span><b>{t}</b></li>)}</ul>
            </article>
            <article className="sp-ukb__c sp-ukb__c--ck" data-reveal="" style={{ '--d': '.12s' }}>
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="shield" /></span><span className="mono">06</span></div>
              <b>Cookies conformes CNIL</b><p>Refuser doit être aussi simple qu’accepter. Le suivi reste propre après consentement.</p>
              <div className="sp-ukb__vis sp-ck" aria-hidden="true">{['Nécessaires', 'Mesure d’audience', 'Marketing'].map((t, i) => <span key={t} style={{ '--i': i }}><em>{t}</em><i className={i === 0 ? 'is-on' : ''}></i></span>)}</div>
            </article>
          </div>
          <p className="sp-vs__src mono">Les délais de livraison sont des exemples. Les moyens de paiement dépendent de votre prestataire.</p>
        </section>

        {/* Local : villes. */}
        <section className="section wrap">
          <SpHead n="02" label="Partout en France" title={<>{'Experts Shopify, '}<span className="it">de Lille à Marseille</span></>} lead="Nous travaillons à distance avec des marques dans toute la France, avec des appels aux heures françaises." />
          <ul className="sp-cacity">
            {CITIES.map(([c, p], i) => (
              <li key={c} data-reveal="" style={{ '--d': `${i * 0.05}s` }}>
                <div className="sp-cacity__top"><b>{c}</b><span className="mono">CET</span></div>
                <p>{p}</p>
                <span className="sp-cacity__k mono">Agence Shopify {c}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="section wrap">
          <SpHead n="03" label="Nos services Shopify" title={<>{'Tout Shopify, '}<span className="it">une seule équipe</span></>} lead="Choisissez le besoin. Chaque page détaille ce que nous faisons, les délais et les livrables (pages en anglais)." />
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

        <FrWork n="04" title={<>{'Boutiques Shopify '}<span className="it">réalisées</span></>} lead="De vraies boutiques clientes, en santé, beauté, mode et maison." />

        <FrReceipts n="05" title={<>{'Résultats de '}<span className="it">vrais projets</span></>} />

        <FrCheckout
          n="06"
          title={<>{'Comment nous travaillons '}<span className="it">avec vous</span></>}
          steps={[
            ['Brief', 'Jour 1', 'Envoyez votre boutique. Réponse sous 2 heures pendant les heures ouvrées.'],
            ['Appel', 'Heure de Paris', 'Objectifs, périmètre et calendrier validés.'],
            ['Devis', 'Jours 2–4', 'Au forfait de préférence. CGV applicables.'],
            ['Réalisation', 'Chaque semaine', 'Liens de prévisualisation et points hebdo.'],
            ['Lancement', 'Mise en ligne', 'Testé en euros TTC, livraison et cookies.'],
          ]}
        />

        <FrFit
          n="07"
          yes={['Vous êtes une marque française sur Shopify ou en passe d’y migrer', 'Vous voulez une équipe qui connaît l’acheteur français', 'Vous visez aussi le reste de l’Europe']}
          no={['Vous avez besoin de quelqu’un dans vos locaux chaque jour', 'Vous n’utilisez pas Shopify et ne prévoyez pas de le faire', 'Vous cherchez uniquement le devis le moins cher']}
        />

        <FrFaq n="08" title={<>{'Questions sur notre '}<span className="it">agence Shopify</span></>} items={FAQ} />

        <FrBrief service={NAME} n="09" title={<>{'3 améliorations offertes '}<span className="it">pour votre boutique</span></>} lead="Envoyez l’URL de votre boutique. Un développeur Shopify vous répond sous 2 heures pendant les heures ouvrées." goals={['Création de site', 'Refonte', 'SEO Shopify', 'Shopify Plus', 'Migration']} />

        <FrClose title={<>{'Votre équipe Shopify, '}<span className="it">prête.</span></>} line="Envoyez votre boutique. Nous répondons aux heures françaises." />
        <FrSticky />
      </div>
    </SvcPage>
  );
}

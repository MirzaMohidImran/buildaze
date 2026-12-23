/* French versions of the Shopify kit blocks, for /fr/ pages. Same classes and styles as ShopKit. */
import BtnIcon from '@/components/BtnIcon';
import { SHOPIFY_WORK } from '@/lib/shopifyWork';
import { SpHead } from '@/components/svc/shop/ShopKit';

const SITE = 'https://www.buildaze.com';

export function FrLd({ path, name, desc, faq = [], area = [] }) {
  const url = `${SITE}${path}`;
  const graph = [
    {
      '@type': 'Service', '@id': `${url}#service`, name, serviceType: name, description: desc, url, inLanguage: 'fr-FR',
      provider: { '@type': 'Organization', name: 'BUILDAZE', url: SITE },
      areaServed: area,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Shopify', item: `${SITE}/shopify-growth-agency` },
        { '@type': 'ListItem', position: 3, name, item: url },
      ],
    },
  ];
  if (faq.length) graph.push({ '@type': 'FAQPage', inLanguage: 'fr-FR', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />;
}

export function FrCrumb({ name }) {
  return (
    <nav className="sp-crumb mono" aria-label="Fil d’Ariane">
      <a href="/">Accueil</a><i>/</i><a href="/shopify-growth-agency">Shopify</a><i>/</i><span aria-current="page">{name}</span>
    </nav>
  );
}

export function FrAnswer({ q, a, facts = [] }) {
  return (
    <section className="sp-answer wrap" aria-label="Réponse rapide">
      <div className="sp-answer__in" data-reveal="">
        <div className="sp-answer__q"><span className="mono">Réponse rapide</span><h2>{q}</h2></div>
        <p className="sp-answer__a">{a}</p>
        {facts.length > 0 && <ul className="sp-answer__f">{facts.map(([k, v]) => <li key={v}><b>{k}</b><span className="mono">{v}</span></li>)}</ul>}
      </div>
    </section>
  );
}

export function FrCheckout({ n, title, lead, steps }) {
  return (
    <section className="section wrap">
      <SpHead n={n} label="Comment ça marche" title={title} lead={lead} />
      <ol className="sp-co" data-reveal="" style={{ '--steps': steps.length }}>
        <span className="sp-co__track" aria-hidden="true"><span></span></span>
        {steps.map(([t, time, p], i) => (
          <li key={t} className="sp-co__s" style={{ '--i': i }}>
            <span className="sp-co__dot mono">{i + 1}</span><span className="sp-co__time mono">{time}</span><b>{t}</b><p>{p}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const RECEIPTS = [
  { ref: 'BZ-PERF', title: 'Refonte d’une boutique Shopify', where: 'Boutique mobile', big: '28 → 91', unit: 'Score Lighthouse performance', lines: [['Thème', 'Reconstruit, plus léger'], ['Applis', 'Auditées, réduites'], ['Médias', 'Redimensionnés']], note: 'Score labo sur mobile. Pas une promesse de chiffre d’affaires.' },
  { ref: 'BZ-DISC', title: 'Recherche produit intelligente', where: 'Découverte produit', big: '+12 %', unit: 'Taux d’ajout au panier', lines: [['Recherche', 'Correspondances affinées'], ['Filtres', 'Attributs nettoyés'], ['Recos', 'Produits associés']], note: 'Mesuré dans les analytics du client.' },
  { ref: 'BZ-PORT', title: 'Portfolio Shopify', where: 'US · UK · AU · UAE · CA', big: String(SHOPIFY_WORK.length), unit: 'Projets Shopify', lines: [['Santé & beauté', String(SHOPIFY_WORK.filter((p) => p.cat === 'health').length)], ['Mode', String(SHOPIFY_WORK.filter((p) => p.cat === 'fashion').length)], ['Alimentaire & maison', String(SHOPIFY_WORK.filter((p) => p.cat === 'food' || p.cat === 'home').length)]], note: 'Captures sur notre page Work.' },
];

export function FrReceipts({ n, title }) {
  return (
    <section className="section wrap">
      <SpHead n={n} label="Des preuves, pas des promesses" title={title} />
      <div className="sp-rc">
        {RECEIPTS.map((r, i) => (
          <a key={r.ref} href="/work#shopify" className="sp-rc__card" data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
            <div className="sp-rc__top mono"><span>{r.ref}</span><span>Reçu</span></div>
            <b className="sp-rc__t">{r.title}</b>
            <span className="sp-rc__w mono">{r.where}</span>
            <div className="sp-rc__lines mono">{r.lines.map(([a, b]) => <div key={a}><span>{a}</span><i></i><span>{b}</span></div>)}</div>
            <div className="sp-rc__total"><span className="mono">{r.unit}</span><strong>{r.big}</strong></div>
            <span className="sp-rc__note">{r.note} ↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function FrWork({ n, title, lead, ids }) {
  const list = ids ? ids.map((id) => SHOPIFY_WORK.find((p) => p.img === id)).filter(Boolean) : SHOPIFY_WORK;
  return (
    <section className="section" id="work">
      <div className="wrap"><SpHead n={n} label="Vraies boutiques Shopify" title={title} lead={lead} /></div>
      <div className="sp-work" data-reveal="">
        <div className="sp-work__track" style={{ '--n': list.length }}>
          {[...list, ...list].map((p, i) => (
            <figure key={`${p.img}-${i}`} className="sp-work__card" aria-hidden={i >= list.length ? 'true' : undefined}>
              <div className="sp-work__img"><img src={`/assets/img/shopify/${p.img}-desktop.jpg`} alt={i < list.length ? `Boutique Shopify ${p.title} réalisée par BUILDAZE` : ''} loading="eager" fetchPriority="low" decoding="async" width="1440" height="900" /></div>
              <figcaption><b>{p.title}</b><span className="mono">{p.sector}{p.region ? ` · ${p.region}` : ''}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="wrap sp-work__more"><a className="sp-ghost mono" href="/work#shopify">Voir les {SHOPIFY_WORK.length} boutiques ↗</a></div>
    </section>
  );
}

export function FrFit({ n, yes, no }) {
  return (
    <section className="section wrap">
      <SpHead n={n} label="Bon match ?" title={<>{'Est-ce fait '}<span className="it">pour vous ?</span></>} center />
      <div className="sp-fit">
        <div className="sp-fit__c sp-fit__c--y" data-reveal=""><span className="mono">Pour vous si</span><ul>{yes.map((t) => <li key={t}>{t}</li>)}</ul></div>
        <div className="sp-fit__c sp-fit__c--n" data-reveal="" style={{ '--d': '.08s' }}><span className="mono">Pas idéal si</span><ul>{no.map((t) => <li key={t}>{t}</li>)}</ul></div>
      </div>
    </section>
  );
}

export function FrFaq({ n, title, items }) {
  return (
    <section className="section wrap" id="faq">
      <div className="sp-faq">
        <div className="sp-faq__l">
          <SpHead n={n} label="Questions fréquentes" title={title} />
          <p className="sp-lead" data-reveal="">{'Une autre question ? Écrivez à '}<a className="ulink c-paper" href="mailto:team@buildaze.com">team@buildaze.com</a>{'. Un développeur Shopify vous répond sous 2 heures pendant les heures ouvrées.'}</p>
        </div>
        <div className="acc acc--faq sp-faq__acc" data-single="">
          {items.map(([q, a], i) => (
            <div key={q} className={`acc__item${i === 0 ? ' is-open' : ''}`} data-reveal="">
              <button className="acc__head" type="button"><span className="mono">{String(i + 1).padStart(2, '0')}</span><span className="acc__t">{q}</span><span className="acc__pm"></span></button>
              <div className="acc__body"><div><div className="acc__inner"><p>{a}</p></div></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FrBrief({ service, n, title, lead, goals = [] }) {
  const id = 'brief';
  return (
    <section className="section wrap" id={id}>
      <div className="sp-brief">
        <div className="sp-brief__l">
          <SpHead n={n} label="Commande — 2 minutes" title={title} lead={lead} />
          <div className="sp-brief__free" data-reveal="">
            <b>Offert : 3 améliorations pour votre boutique</b>
            <p>Envoyez l’URL de votre boutique. Un développeur Shopify l’analyse et vous indique les 3 changements à faire en premier. L’audit complet est offert pendant nos opérations saisonnières, comme le Cyber Monday.</p>
          </div>
        </div>
        <div className="form form--bordered sp-brief__f">
          <form data-form="" action="#" method="post" className="form__body">
            <input type="hidden" name="service" value={service} />
            <ol className="sp-brief__prog mono" aria-hidden="true"><li className="is-on">Contact</li><li>Boutique</li><li>Objectif</li></ol>
            <fieldset className="sp-brief__step">
              <legend className="mono">1 · Contact</legend>
              <div className="field"><input id={`${id}-name`} name="name" type="text" placeholder=" " required autoComplete="name" /><label htmlFor={`${id}-name`}>Votre nom</label><span className="field__err">Indiquez votre nom</span></div>
              <div className="field"><input id={`${id}-email`} name="email" type="email" placeholder=" " required autoComplete="email" /><label htmlFor={`${id}-email`}>E-mail professionnel</label><span className="field__err">Une adresse e-mail valide, s’il vous plaît</span></div>
            </fieldset>
            <fieldset className="sp-brief__step">
              <legend className="mono">2 · Boutique</legend>
              <div className="field"><input id={`${id}-url`} name="store" type="text" placeholder=" " autoComplete="url" /><label htmlFor={`${id}-url`}>URL de la boutique (si en ligne)</label></div>
            </fieldset>
            {goals.length > 0 && (
              <fieldset className="sp-brief__step">
                <legend className="mono">3 · Objectif</legend>
                <div className="chips mono">{goals.map((g, i) => <label key={g} className="chip"><input type="radio" name="goal" value={g} defaultChecked={i === 0} />{g}</label>)}</div>
              </fieldset>
            )}
            <div className="field"><textarea id={`${id}-msg`} name="message" placeholder=" " rows="2" /><label htmlFor={`${id}-msg`}>Quelque chose à nous dire ?</label></div>
            <div className="form__send"><span className="mono muted">Pas de spam. NDA sur demande.</span><button className="btn btn--sun" type="submit">Envoyer ma demande{' '}<BtnIcon /></button></div>
          </form>
          <div className="form__ok" role="status"><div className="form__ok-orb"></div><b>Demande reçue.</b><p className="muted">Notre équipe vous contacte sous 2 heures environ pendant les heures ouvrées. Urgent ? Appelez le <a className="ulink" href="tel:+14152946773">+1 (415) 294-6773</a></p></div>
        </div>
      </div>
    </section>
  );
}

export function FrSticky() {
  return (
    <div className="sp-sticky" role="complementary" aria-label="Contact rapide">
      <span className="mono">3 conseils offerts · réponse en 1 jour</span>
      <a className="btn btn--sun" href="#brief">Un devis{' '}<BtnIcon /></a>
    </div>
  );
}

export function FrClose({ title, line }) {
  return (
    <section className="section wrap">
      <div className="sp-close" data-reveal="">
        <span className="sp-close__ticker mono" aria-hidden="true">{'Shopify ✺ Shopify Plus ✺ SEO ✺ Markets ✺ Checkout ✺ Liquid ✺ '.repeat(3)}</span>
        <h2 className="sp-h2" data-split="">{title}</h2>
        <p className="sp-lead">{line}</p>
        <div className="sp-close__cta"><a className="btn btn--sun" href="#brief">Obtenir 3 améliorations{' '}<BtnIcon /></a><a className="sp-ghost mono" href="/contact">Réserver un appel ↗</a></div>
      </div>
    </section>
  );
}

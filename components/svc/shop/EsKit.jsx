/* Spanish versions of the Shopify kit blocks, for /es/ pages. Same classes and styles as ShopKit. */
import BtnIcon from '@/components/BtnIcon';
import { SHOPIFY_WORK } from '@/lib/shopifyWork';
import { SpHead } from '@/components/svc/shop/ShopKit';

const SITE = 'https://www.buildaze.com';

export function EsLd({ path, name, desc, faq = [], area = [] }) {
  const url = `${SITE}${path}`;
  const graph = [
    {
      '@type': 'Service', '@id': `${url}#service`, name, serviceType: name, description: desc, url, inLanguage: 'es-ES',
      provider: { '@type': 'Organization', name: 'BUILDAZE', url: SITE },
      areaServed: area,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Shopify', item: `${SITE}/shopify-growth-agency` },
        { '@type': 'ListItem', position: 3, name, item: url },
      ],
    },
  ];
  if (faq.length) graph.push({ '@type': 'FAQPage', inLanguage: 'es-ES', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />;
}

export function EsCrumb({ name }) {
  return (
    <nav className="sp-crumb mono" aria-label="Ruta de navegación">
      <a href="/">Inicio</a><i>/</i><a href="/shopify-growth-agency">Shopify</a><i>/</i><span aria-current="page">{name}</span>
    </nav>
  );
}

export function EsAnswer({ q, a, facts = [] }) {
  return (
    <section className="sp-answer wrap" aria-label="Respuesta rápida">
      <div className="sp-answer__in" data-reveal="">
        <div className="sp-answer__q"><span className="mono">Respuesta rápida</span><h2>{q}</h2></div>
        <p className="sp-answer__a">{a}</p>
        {facts.length > 0 && <ul className="sp-answer__f">{facts.map(([k, v]) => <li key={v}><b>{k}</b><span className="mono">{v}</span></li>)}</ul>}
      </div>
    </section>
  );
}

export function EsCheckout({ n, title, lead, steps }) {
  return (
    <section className="section wrap">
      <SpHead n={n} label="Cómo trabajamos" title={title} lead={lead} />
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
  { ref: 'BZ-PERF', title: 'Rediseño de una tienda Shopify', where: 'Tienda móvil', big: '28 → 91', unit: 'Puntuación Lighthouse de rendimiento', lines: [['Tema', 'Reconstruido, más ligero'], ['Apps', 'Revisadas, reducidas'], ['Imágenes', 'Optimizadas']], note: 'Puntuación de laboratorio en móvil. No es una promesa de ventas.' },
  { ref: 'BZ-DISC', title: 'Búsqueda de producto inteligente', where: 'Descubrimiento de producto', big: '+12 %', unit: 'Tasa de añadir al carrito', lines: [['Búsqueda', 'Resultados afinados'], ['Filtros', 'Atributos limpios'], ['Recomendaciones', 'Productos relacionados']], note: 'Medido en la analítica del cliente.' },
  { ref: 'BZ-PORT', title: 'Portfolio Shopify', where: 'US · UK · AU · UAE · CA', big: String(SHOPIFY_WORK.length), unit: 'Proyectos Shopify', lines: [['Salud y belleza', String(SHOPIFY_WORK.filter((p) => p.cat === 'health').length)], ['Moda', String(SHOPIFY_WORK.filter((p) => p.cat === 'fashion').length)], ['Alimentación y hogar', String(SHOPIFY_WORK.filter((p) => p.cat === 'food' || p.cat === 'home').length)]], note: 'Capturas en nuestra página Work.' },
];

export function EsReceipts({ n, title }) {
  return (
    <section className="section wrap">
      <SpHead n={n} label="Pruebas, no promesas" title={title} />
      <div className="sp-rc">
        {RECEIPTS.map((r, i) => (
          <a key={r.ref} href="/work#shopify" className="sp-rc__card" data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
            <div className="sp-rc__top mono"><span>{r.ref}</span><span>Recibo</span></div>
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

export function EsWork({ n, title, lead, ids }) {
  const list = ids ? ids.map((id) => SHOPIFY_WORK.find((p) => p.img === id)).filter(Boolean) : SHOPIFY_WORK;
  return (
    <section className="section" id="work">
      <div className="wrap"><SpHead n={n} label="Tiendas Shopify reales" title={title} lead={lead} /></div>
      <div className="sp-work" data-reveal="">
        <div className="sp-work__track" style={{ '--n': list.length }}>
          {[...list, ...list].map((p, i) => (
            <figure key={`${p.img}-${i}`} className="sp-work__card" aria-hidden={i >= list.length ? 'true' : undefined}>
              <div className="sp-work__img"><img src={`/assets/img/shopify/${p.img}-desktop.jpg`} alt={i < list.length ? `Tienda Shopify ${p.title} realizada por BUILDAZE` : ''} loading="eager" fetchPriority="low" decoding="async" width="1440" height="900" /></div>
              <figcaption><b>{p.title}</b><span className="mono">{p.sector}{p.region ? ` · ${p.region}` : ''}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="wrap sp-work__more"><a className="sp-ghost mono" href="/work#shopify">Ver las {SHOPIFY_WORK.length} tiendas ↗</a></div>
    </section>
  );
}

export function EsFit({ n, yes, no }) {
  return (
    <section className="section wrap">
      <SpHead n={n} label="¿Encajamos?" title={<>{'¿Es para '}<span className="it">usted?</span></>} center />
      <div className="sp-fit">
        <div className="sp-fit__c sp-fit__c--y" data-reveal=""><span className="mono">Sí, si</span><ul>{yes.map((t) => <li key={t}>{t}</li>)}</ul></div>
        <div className="sp-fit__c sp-fit__c--n" data-reveal="" style={{ '--d': '.08s' }}><span className="mono">Mejor no, si</span><ul>{no.map((t) => <li key={t}>{t}</li>)}</ul></div>
      </div>
    </section>
  );
}

export function EsFaq({ n, title, items }) {
  return (
    <section className="section wrap" id="faq">
      <div className="sp-faq">
        <div className="sp-faq__l">
          <SpHead n={n} label="Preguntas frecuentes" title={title} />
          <p className="sp-lead" data-reveal="">{'¿Otra pregunta? Escriba a '}<a className="ulink c-paper" href="mailto:team@buildaze.com">team@buildaze.com</a>{'. Un desarrollador Shopify le responde en 2 horas en horario laboral.'}</p>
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

export function EsBrief({ service, n, title, lead, goals = [] }) {
  const id = 'brief';
  return (
    <section className="section wrap" id={id}>
      <div className="sp-brief">
        <div className="sp-brief__l">
          <SpHead n={n} label="Solicitud – 2 minutos" title={title} lead={lead} />
          <div className="sp-brief__free" data-reveal="">
            <b>Gratis: 3 mejoras para su tienda</b>
            <p>Envíe la URL de su tienda. Un desarrollador Shopify la revisa y le indica los 3 cambios que conviene hacer primero. La auditoría completa solo es gratuita durante promociones como el Cyber Monday.</p>
          </div>
        </div>
        <div className="form form--bordered sp-brief__f">
          <form data-form="" action="#" method="post" className="form__body">
            <input type="hidden" name="service" value={service} />
            <ol className="sp-brief__prog mono" aria-hidden="true"><li className="is-on">Contacto</li><li>Tienda</li><li>Objetivo</li></ol>
            <fieldset className="sp-brief__step">
              <legend className="mono">1 · Contacto</legend>
              <div className="field"><input id={`${id}-name`} name="name" type="text" placeholder=" " required autoComplete="name" /><label htmlFor={`${id}-name`}>Su nombre</label><span className="field__err">Indique su nombre</span></div>
              <div className="field"><input id={`${id}-email`} name="email" type="email" placeholder=" " required autoComplete="email" /><label htmlFor={`${id}-email`}>Email profesional</label><span className="field__err">Un email válido, por favor</span></div>
            </fieldset>
            <fieldset className="sp-brief__step">
              <legend className="mono">2 · Tienda</legend>
              <div className="field"><input id={`${id}-url`} name="store" type="text" placeholder=" " autoComplete="url" /><label htmlFor={`${id}-url`}>URL de la tienda (si ya existe)</label></div>
            </fieldset>
            {goals.length > 0 && (
              <fieldset className="sp-brief__step">
                <legend className="mono">3 · Objetivo</legend>
                <div className="chips mono">{goals.map((g, i) => <label key={g} className="chip"><input type="radio" name="goal" value={g} defaultChecked={i === 0} />{g}</label>)}</div>
              </fieldset>
            )}
            <div className="field"><textarea id={`${id}-msg`} name="message" placeholder=" " rows="2" /><label htmlFor={`${id}-msg`}>¿Algo más que contarnos?</label></div>
            <div className="form__send"><span className="mono muted">Sin spam. NDA si lo necesita.</span><button className="btn btn--sun" type="submit">Enviar solicitud{' '}<BtnIcon /></button></div>
          </form>
          <div className="form__ok" role="status"><div className="form__ok-orb"></div><b>Solicitud recibida.</b><p className="muted">Nuestro equipo se pondrá en contacto con usted en unas 2 horas en horario laboral. ¿Es urgente? Llame al <a className="ulink" href="tel:+14152946773">+1 (415) 294-6773</a></p></div>
        </div>
      </div>
    </section>
  );
}

export function EsSticky() {
  return (
    <div className="sp-sticky" role="complementary" aria-label="Contacto rápido">
      <span className="mono">3 mejoras gratis</span>
      <a className="btn btn--sun" href="#brief">Presupuesto{' '}<BtnIcon /></a>
    </div>
  );
}

export function EsClose({ title, line }) {
  return (
    <section className="section wrap">
      <div className="sp-close" data-reveal="">
        <span className="sp-close__ticker mono" aria-hidden="true">{'Shopify ✺ Shopify Plus ✺ SEO ✺ Markets ✺ Checkout ✺ Liquid ✺ '.repeat(3)}</span>
        <h2 className="sp-h2" data-split="">{title}</h2>
        <p className="sp-lead">{line}</p>
        <div className="sp-close__cta"><a className="btn btn--sun" href="#brief">Conseguir 3 mejoras{' '}<BtnIcon /></a><a className="sp-ghost mono" href="/contact">Reservar llamada ↗</a></div>
      </div>
    </section>
  );
}

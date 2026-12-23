import BtnIcon from '@/components/BtnIcon';
import SvcPage from '@/components/svc/SvcPage';
import { ES_VIEW, ES_PATH, ES_CITIES } from '@/components/svc/shop/esMapData';
import { Ico } from '@/components/svc/shop/ShopIcons';
import { spHref, SpHead } from '@/components/svc/shop/ShopKit';
import {
  EsLd, EsCrumb, EsAnswer, EsCheckout, EsReceipts, EsWork, EsFit, EsFaq, EsBrief, EsSticky, EsClose,
} from '@/components/svc/shop/EsKit';

const PATH = '/es/agencia-shopify';
const NAME = 'Agencia Shopify';
const DESC = 'Agencia Shopify para marcas españolas: diseño web Shopify, SEO Shopify, Shopify Plus, B2B y migración. Precios con IVA, Bizum y RGPD.';

export const metadata = {
  title: 'Agencia Shopify: diseño web, SEO y Shopify Plus | BUILDAZE',
  description: DESC,
  alternates: { canonical: PATH, languages: { 'es-ES': PATH } },
  openGraph: { type: 'website', locale: 'es_ES', title: 'Agencia Shopify en España | BUILDAZE', description: DESC, images: ['/brand/og-image.png'] },
};

const FAQ = [
  ['¿Qué hace una agencia Shopify?', 'Una agencia Shopify diseña, desarrolla y hace crecer tiendas online en Shopify: creación de la tienda, tema a medida, apps, SEO, optimización de la conversión y mantenimiento. BUILDAZE cubre todo el proceso, desde el primer diseño hasta la mejora continua después del lanzamiento.'],
  ['¿Trabajan con marcas españolas?', 'Sí. Creamos y hacemos crecer tiendas Shopify para marcas de muchos países. Cada tienda para España se configura para el comprador español: precios con IVA incluido, Bizum y pago a plazos, envío a punto de recogida, aviso legal y cookies conformes.'],
  ['¿Son una agencia SEO Shopify?', 'Sí. El SEO Shopify es uno de nuestros servicios: estructura de colecciones, títulos y metadescripciones, datos estructurados, velocidad, contenido y visibilidad en respuestas de IA como ChatGPT. También corregimos problemas propios de Shopify, como las URL de producto duplicadas.'],
  ['¿Cuánto cuesta una agencia Shopify?', 'Depende del proyecto: tamaño, complejidad y plazos. Preferimos presupuestos cerrados, para que conozca el coste antes de empezar, y también trabajamos por horas. Se aplican condiciones. Cada solicitud puede empezar con 3 mejoras gratis.'],
  ['¿Pueden migrar mi tienda de WooCommerce o PrestaShop a Shopify?', 'Sí. Migramos productos, clientes, pedidos y contenido, con redirecciones 301 para conservar el posicionamiento. Más detalles en nuestra página de migración (en inglés).'],
  ['¿Son una agencia Shopify Plus y trabajan con Shopify B2B?', 'Sí. Desarrollamos tiendas Shopify Plus y configuramos Shopify B2B: cuentas de empresa, listas de precios, pago a 30 días y pedidos rápidos.'],
  ['¿Tienen oficina en Madrid, Barcelona o Valencia?', 'Trabajamos en remoto con marcas de Madrid, Barcelona, Valencia, Sevilla, Bilbao y toda España, con llamadas en horario peninsular (CET).'],
  ['¿Venden también a Canarias, Ceuta y Melilla?', 'Sí, lo configuramos. Estas zonas no aplican el IVA peninsular, así que ajustamos impuestos, envíos y aduanas para ellas en Shopify. Su asesor fiscal confirma los tipos que se aplican.'],
];

const ROUTES = ['Barcelona', 'Valencia', 'Alicante', 'Málaga', 'Sevilla', 'A Coruña', 'Bilbao', 'Palma'];
const ORDERS = [['Barcelona', '64,00 €', 'Bizum'], ['Valencia', '112,50 €', 'Tarjeta'], ['Sevilla', '38,00 €', 'PayPal'], ['Bilbao', '86,20 €', 'A plazos']];
const LABEL = {
  Madrid: [12, -12, 'start'], Barcelona: [12, 4, 'start'], Valencia: [12, 4, 'start'], Sevilla: [-12, 4, 'end'], 'Málaga': [0, 26, 'middle'],
  Bilbao: [0, -16, 'middle'], Zaragoza: [-12, -8, 'end'], 'A Coruña': [12, -8, 'start'], Palma: [0, 26, 'middle'], Alicante: [12, 8, 'start'],
};

function arc(a, b) {
  const [x1, y1] = ES_CITIES[a]; const [x2, y2] = ES_CITIES[b];
  const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2;
  const dx = x2 - x1; const dy = y2 - y1; const k = 0.2;
  return `M${x1} ${y1} Q${(mx - dy * k).toFixed(1)} ${(my + dx * k).toFixed(1)} ${x2} ${y2}`;
}

function EsMap() {
  return (
    <svg className="sp-ukm__svg sp-esm__svg" viewBox={ES_VIEW} role="img" aria-label="Mapa de España con envíos desde Madrid a las principales ciudades">
      <defs>
        <pattern id="sp-esm-dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" /></pattern>
        <linearGradient id="sp-esm-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8f542" stopOpacity=".16" /><stop offset="1" stopColor="#FF4F1F" stopOpacity=".12" /></linearGradient>
      </defs>
      <path d={ES_PATH} className="sp-esm__fill" />
      <path d={ES_PATH} className="sp-esm__dots" />
      <path d={ES_PATH} className="sp-ukm__edge" pathLength="1" />
      {ROUTES.map((c, i) => (
        <g key={c}>
          <path id={`sp-esr-${i}`} d={arc('Madrid', c)} className="sp-ukm__route" pathLength="1" style={{ '--i': i }} />
          <circle r="4" className="sp-ukm__pkt">
            <animateMotion dur={`${2.8 + (i % 3) * 0.6}s`} begin={`${i * 0.4}s`} repeatCount="indefinite"><mpath href={`#sp-esr-${i}`} /></animateMotion>
          </circle>
        </g>
      ))}
      {Object.entries(ES_CITIES).map(([c, [x, y]], i) => {
        const [dx, dy, anchor] = LABEL[c];
        return (
          <g key={c} className={`sp-ukm__city sp-esm__city${c === 'Madrid' ? ' is-hub' : ''}`} style={{ '--i': i }}>
            <circle cx={x} cy={y} r={c === 'Madrid' ? 7.5 : 4.8} className="sp-ukm__pin" />
            <circle cx={x} cy={y} r="13" className="sp-ukm__ring" />
            <text x={x + dx} y={y + dy} textAnchor={anchor}>{c}</text>
          </g>
        );
      })}
    </svg>
  );
}

function EsHero() {
  return (
    <section className="sp-hero sp-hero--uk sp-hero--es">
      <div className="sp-ukbg" aria-hidden="true"><i className="sp-ukbg__b1"></i><i className="sp-ukbg__b2"></i><i className="sp-ukbg__b3"></i><span className="sp-ukbg__dots"></span><span className="sp-ukbg__grain"></span></div>
      <div className="sp-hero__grid sp-esm__grid wrap">
        <div className="sp-hero__copy">
          <EsCrumb name="Agencia Shopify" />
          <span className="sp-hero__kick mono" data-reveal=""><i className="sp-dot" aria-hidden="true"></i>Agencia Shopify · España</span>
          <h1 className="sp-hero__h" data-split="">{'Agencia Shopify '}<span className="it">en España.</span></h1>
          <p className="sp-hero__lead" data-reveal="">Expertos Shopify para marcas españolas: diseño web Shopify, SEO Shopify, Shopify Plus y B2B. Tiendas pensadas para el comprador español: precios con IVA incluido, Bizum y pago a plazos, envío a punto de recogida y cookies conformes con el RGPD.</p>
          <div className="sp-hero__cta" data-reveal="">
            <a className="btn btn--sun" href="#brief">3 mejoras gratis <BtnIcon /></a>
            <a className="sp-ghost mono" href="#work">Ver tiendas ↓</a>
          </div>
          <dl className="sp-ukstat" data-reveal="">
            <div><dt className="mono">Precios</dt><dd>€ IVA incl.</dd></div>
            <div><dt className="mono">Llamadas</dt><dd>CET</dd></div>
            <div><dt className="mono">Experiencia</dt><dd>300+ proyectos</dd></div>
          </dl>
        </div>
        <div className="sp-hero__stage sp-ukm sp-esm" aria-hidden="true">
          <EsMap />
          <div className="sp-ukm__toasts sp-esm__toasts">
            {ORDERS.map(([c, p, m], i) => (
              <div key={c} className="sp-ukm__toast" style={{ '--i': i }}>
                <span className="sp-ukm__ic"><Ico name="bag" /></span>
                <div><b>Nuevo pedido · {c}</b><span className="mono">{p} IVA incl. · {m}</span></div>
              </div>
            ))}
          </div>
          <div className="sp-ukm__cut sp-esm__cut">
            <span className="mono">Envío</span>
            <b>Punto de recogida · 24–48 h</b>
            <i aria-hidden="true"><em></em></i>
          </div>
        </div>
      </div>
    </section>
  );
}

const CITIES = [
  ['Madrid', 'Moda, belleza y marcas DTC en la capital.', 'Agencia Shopify Madrid'],
  ['Barcelona', 'Marcas de diseño, lifestyle y venta internacional.', 'Agencia Shopify Barcelona'],
  ['Valencia', 'Hogar, alimentación y marcas con venta B2B.', 'Agencia Shopify Valencia'],
  ['Sevilla', 'Moda flamenca, artesanía y producto andaluz.', 'Experto Shopify Sevilla'],
  ['Bilbao', 'Industria, gourmet y marcas del norte.', 'Desarrollo Shopify Bilbao'],
];

const SERVICES = [
  ['store-design-development', 'Diseño web Shopify', 'Una tienda a medida para su marca y sus clientes.', 'pen', true],
  ['seo', 'Agencia SEO Shopify', 'Posicionar en Google.es y en respuestas de IA.', 'up'],
  ['shopify-plus', 'Agencia Shopify Plus', 'Tiendas Plus, checkout y automatizaciones.', 'plus'],
  ['b2b', 'Shopify B2B', 'Cuentas de empresa, listas de precios y pago a 30 días.', 'b2b'],
  ['migrations', 'Migrar a Shopify', 'Desde WooCommerce, PrestaShop o Magento, sin perder SEO.', 'swap', true],
  ['conversion-rate-optimization', 'Optimización de la conversión', 'Más ventas con el mismo tráfico.', 'funnel'],
  ['hire-shopify-developer', 'Desarrollador Shopify', 'Presupuesto cerrado, por horas o dedicado.', 'wrench', true],
  ['international-markets', 'Vender en Europa', 'Idiomas, monedas, impuestos y aduanas.', 'globe', true],
];

export default function Page() {
  return (
    <SvcPage lang="es" body="page-svc-shopify page-sp" current="Shopify">
      <div lang="es">
        <EsLd
          path={PATH} name={NAME} desc={DESC} faq={FAQ}
          area={[{ '@type': 'Country', name: 'España' }, ...['Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Málaga', 'Bilbao', 'Zaragoza', 'Alicante', 'A Coruña', 'Palma'].map((c) => ({ '@type': 'City', name: c }))]}
        />

        <EsHero />

        <EsAnswer
          q="¿Qué hace una agencia Shopify en España?"
          a="Una agencia Shopify en España crea, desarrolla y hace crecer tiendas Shopify para marcas españolas: diseño web, SEO Shopify, Shopify Plus, B2B y migración. BUILDAZE configura cada tienda para el comprador español, con precios con IVA incluido, Bizum y pago a plazos, puntos de recogida y cookies conformes con el RGPD."
          facts={[['IVA incl.', 'Precios finales en €'], ['RGPD', 'Cookies conformes AEPD'], ['300+', 'Proyectos Shopify']]}
        />

        {/* Firma: lo que espera el comprador español. */}
        <section className="section wrap">
          <SpHead n="01" label="Pensado para España" title={<>{'Lo que el comprador español '}<span className="it">espera</span></>} lead="Seis detalles que el comprador español nota enseguida. Todas las tiendas que hacemos para España los incluyen." />
          <div className="sp-ukb">
            <article className="sp-ukb__c sp-ukb__c--vat" data-reveal="">
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="tag" /></span><span className="mono">01</span></div>
              <b>Precios con IVA incluido</b><p>El precio que se ve es el que se paga, con el 21 % de IVA incluido. Sin sorpresas en el checkout.</p>
              <div className="sp-ukb__vis sp-vat" aria-hidden="true"><span className="sp-vat__a">40,00 € <em className="mono">sin IVA</em></span><span className="sp-vat__b">48,40 € <em className="mono">IVA incl.</em></span></div>
            </article>
            <article className="sp-ukb__c sp-ukb__c--pay" data-reveal="" style={{ '--d': '.06s' }}>
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="split" /></span><span className="mono">02</span></div>
              <b>Bizum y pago a plazos</b><p>Tarjeta, Bizum, PayPal y pago a plazos: los métodos que usan los españoles, según su proveedor de pagos.</p>
              <div className="sp-ukb__vis sp-p3" aria-hidden="true">{['Hoy', '30 días', '60 días'].map((t, i) => <span key={t} style={{ '--i': i }}><i></i><em className="mono">{t}</em></span>)}</div>
            </article>
            <article className="sp-ukb__c sp-ukb__c--del" data-reveal="" style={{ '--d': '.12s' }}>
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="van" /></span><span className="mono">03</span></div>
              <b>Envío a punto de recogida</b><p>Punto de recogida, domicilio o express: las opciones que eligen los compradores españoles, con plazos visibles.</p>
              <ul className="sp-ukb__vis sp-tax" aria-hidden="true">{[['Punto de recogida', '24–48 h'], ['A domicilio', '24–72 h'], ['Express', '24 h']].map(([p, r], i) => <li key={p} style={{ '--i': i }}><span>{p}</span><b className="mono">{r}</b></li>)}</ul>
            </article>
            <article className="sp-ukb__c sp-ukb__c--ret" data-reveal="">
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="back" /></span><span className="mono">04</span></div>
              <b>Devoluciones sencillas</b><p>Una página de devoluciones clara y el derecho de desistimiento de 14 días bien explicado.</p>
              <div className="sp-ukb__vis sp-ret" aria-hidden="true"><span className="sp-ret__n">14</span><span className="mono">días de desistimiento</span></div>
            </article>
            <article className="sp-ukb__c sp-ukb__c--en" data-reveal="" style={{ '--d': '.06s' }}>
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="aa" /></span><span className="mono">05</span></div>
              <b>Aviso legal y condiciones</b><p>Las páginas obligatorias en España, listas para que las revise su asesor legal.</p>
              <ul className="sp-ukb__vis sp-en sp-en--fr" aria-hidden="true">{['Aviso legal (LSSI)', 'Condiciones generales', 'Política de privacidad'].map((t, i) => <li key={t} style={{ '--i': i }}><span aria-hidden="true">✓</span><b>{t}</b></li>)}</ul>
            </article>
            <article className="sp-ukb__c sp-ukb__c--ck" data-reveal="" style={{ '--d': '.12s' }}>
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name="shield" /></span><span className="mono">06</span></div>
              <b>Cookies conformes AEPD</b><p>Rechazar debe ser tan fácil como aceptar. La analítica solo se activa tras el consentimiento.</p>
              <div className="sp-ukb__vis sp-ck" aria-hidden="true">{['Necesarias', 'Analítica', 'Marketing'].map((t, i) => <span key={t} style={{ '--i': i }}><em>{t}</em><i className={i === 0 ? 'is-on' : ''}></i></span>)}</div>
            </article>
          </div>
          <p className="sp-vs__src mono">Los plazos de envío son ejemplos. Los métodos de pago dependen de su proveedor de pagos.</p>
        </section>

        {/* Local: ciudades. */}
        <section className="section wrap">
          <SpHead n="02" label="En toda España" title={<>{'Expertos Shopify, '}<span className="it">de Bilbao a Sevilla</span></>} lead="Trabajamos en remoto con marcas de toda España, con llamadas en horario peninsular." />
          <ul className="sp-cacity">
            {CITIES.map(([c, p, k], i) => (
              <li key={c} data-reveal="" style={{ '--d': `${i * 0.05}s` }}>
                <div className="sp-cacity__top"><b>{c}</b><span className="mono">CET</span></div>
                <p>{p}</p>
                <span className="sp-cacity__k mono">{k}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="section wrap">
          <SpHead n="03" label="Nuestros servicios Shopify" title={<>{'Todo Shopify, '}<span className="it">un solo equipo</span></>} lead="Elija lo que necesita. Cada página detalla lo que hacemos, los plazos y los entregables (páginas en inglés)." />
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

        <EsWork n="04" title={<>{'Tiendas Shopify '}<span className="it">realizadas</span></>} lead="Tiendas reales de clientes en salud, belleza, moda y hogar." />

        <EsReceipts n="05" title={<>{'Resultados de '}<span className="it">proyectos reales</span></>} />

        <EsCheckout
          n="06"
          title={<>{'Cómo trabajamos '}<span className="it">con usted</span></>}
          steps={[
            ['Solicitud', 'Día 1', 'Envíe su tienda. Respuesta en 2 horas en horario laboral.'],
            ['Llamada', 'Hora peninsular', 'Objetivos, alcance y calendario acordados.'],
            ['Presupuesto', 'Días 2–4', 'Preferimos presupuesto cerrado. Se aplican condiciones.'],
            ['Desarrollo', 'Cada semana', 'Enlaces de vista previa y reuniones semanales.'],
            ['Lanzamiento', 'Puesta en marcha', 'Probado con IVA, envíos y cookies.'],
          ]}
        />

        <EsFit
          n="07"
          yes={['Es una marca española en Shopify o va a migrar', 'Quiere un equipo que entienda al comprador español', 'Quiere vender también en Portugal o el resto de Europa']}
          no={['Necesita a alguien en su oficina cada día', 'No usa Shopify ni piensa usarlo', 'Solo busca el presupuesto más barato']}
        />

        <EsFaq n="08" title={<>{'Preguntas sobre nuestra '}<span className="it">agencia Shopify</span></>} items={FAQ} />

        <EsBrief service={NAME} n="09" title={<>{'3 mejoras gratis '}<span className="it">para su tienda</span></>} lead="Envíe la URL de su tienda. Un desarrollador Shopify le responde en 2 horas en horario laboral." goals={['Tienda nueva', 'Rediseño', 'SEO Shopify', 'Shopify Plus', 'Migración']} />

        <EsClose title={<>{'Su equipo Shopify, '}<span className="it">listo.</span></>} line="Envíe su tienda. Respondemos en horario peninsular." />
        <EsSticky />
      </div>
    </SvcPage>
  );
}

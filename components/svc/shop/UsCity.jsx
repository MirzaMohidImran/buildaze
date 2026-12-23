/* US city pages (New York, Los Angeles, Miami). UK-page style hero with a US map,
   shared Shopify kit blocks below. All city-specific copy comes from cfg. */
import BtnIcon from '@/components/BtnIcon';
import SvcPage from '@/components/svc/SvcPage';
import { US_VIEW, US_LAND, US_BORDERS, US_STATES, US_CITIES } from '@/components/svc/shop/usMapData';
import { Ico } from '@/components/svc/shop/ShopIcons';
import {
  spHref, SpLd, SpCrumb, SpAnswer, SpHead, SpCheckout, SpReceipts, SpWork, SpFit,
  SpFaq, SpBrief, SpRelated, SpSticky, SpClose,
} from '@/components/svc/shop/ShopKit';

const LABEL = {
  'New York': [-14, 24, 'end'], Boston: [-10, -10, 'end'], Chicago: [0, -14, 'middle'], Atlanta: [-12, 5, 'end'], Miami: [-12, 5, 'end'],
  Dallas: [-10, -8, 'end'], Houston: [0, 24, 'middle'], Denver: [0, -14, 'middle'], Seattle: [12, 5, 'start'], 'Los Angeles': [8, 24, 'start'],
  'San Francisco': [10, -10, 'start'], Phoenix: [0, 24, 'middle'],
};

function arc(a, b, k = 0.18) {
  const [x1, y1] = US_CITIES[a]; const [x2, y2] = US_CITIES[b];
  const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2;
  const dx = x2 - x1; const dy = y2 - y1;
  return `M${x1} ${y1} Q${(mx + dy * k).toFixed(1)} ${(my - dx * k).toFixed(1)} ${x2} ${y2}`;
}

function UsMap({ m, id }) {
  return (
    <svg className="sp-ukm__svg sp-usm__svg" viewBox={US_VIEW} role="img" aria-label={m.aria}>
      <defs>
        <pattern id={`sp-${id}-dots`} width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" /></pattern>
        <linearGradient id={`sp-${id}-fill`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8f542" stopOpacity=".12" /><stop offset="1" stopColor="#FF4F1F" stopOpacity=".1" /></linearGradient>
      </defs>
      <path d={US_LAND} fill={`url(#sp-${id}-fill)`} />
      <path d={US_LAND} fill={`url(#sp-${id}-dots)`} />
      <path d={US_BORDERS} className="sp-usm__borders" />
      <path d={US_STATES[m.state]} className="sp-usm__state" />
      <path d={US_LAND} className="sp-ukm__edge" pathLength="1" />
      {m.routes.map((c, i) => (
        <g key={c}>
          <path id={`sp-${id}r-${i}`} d={arc(m.hub, c, m.k)} className="sp-ukm__route" pathLength="1" style={{ '--i': i }} />
          <circle r="4" className="sp-ukm__pkt">
            <animateMotion dur={`${3 + (i % 3) * 0.6}s`} begin={`${i * 0.4}s`} repeatCount="indefinite"><mpath href={`#sp-${id}r-${i}`} /></animateMotion>
          </circle>
        </g>
      ))}
      {[m.hub, ...m.routes].map((c, i) => {
        const [x, y] = US_CITIES[c];
        const [dx, dy, anchor] = (m.label && m.label[c]) || LABEL[c];
        return (
          <g key={c} className={`sp-ukm__city sp-usm__city${c === m.hub ? ' is-hub' : ''}`} style={{ '--i': i }}>
            <circle cx={x} cy={y} r={c === m.hub ? 7.5 : 4.8} className="sp-ukm__pin" />
            <circle cx={x} cy={y} r="13" className="sp-ukm__ring" />
            <text x={x + dx} y={y + dy} textAnchor={anchor}>{c}</text>
          </g>
        );
      })}
    </svg>
  );
}

function Vis({ v }) {
  if (v.type === 'vat') return <div className="sp-ukb__vis sp-vat" aria-hidden="true"><span className="sp-vat__a">{v.a} <em className="mono">{v.ae}</em></span><span className="sp-vat__b">{v.b} <em className="mono">{v.be}</em></span></div>;
  if (v.type === 'p3') return <div className="sp-ukb__vis sp-p3" aria-hidden="true">{v.items.map((t, i) => <span key={t} style={{ '--i': i }}><i></i><em className="mono">{t}</em></span>)}</div>;
  if (v.type === 'tax') return <ul className="sp-ukb__vis sp-tax" aria-hidden="true">{v.rows.map(([p, r], i) => <li key={p} style={{ '--i': i }}><span>{p}</span><b className="mono">{r}</b></li>)}</ul>;
  if (v.type === 'ret') return <div className="sp-ukb__vis sp-ret" aria-hidden="true"><span className="sp-ret__n">{v.n}</span><span className="mono">{v.label}</span></div>;
  if (v.type === 'en') return <ul className="sp-ukb__vis sp-en sp-en--fr" aria-hidden="true">{v.items.map((t, i) => <li key={t} style={{ '--i': i }}><span aria-hidden="true">✓</span><b>{t}</b></li>)}</ul>;
  if (v.type === 'bil') return <div className="sp-ukb__vis sp-bil" aria-hidden="true"><span className="sp-bil__en">{v.en}</span><span className="sp-bil__fr" lang="es">{v.es}</span></div>;
  return <div className="sp-ukb__vis sp-ck" aria-hidden="true">{v.items.map((t, i) => <span key={t} style={{ '--i': i }}><em>{t}</em><i className={i === 0 ? 'is-on' : ''}></i></span>)}</div>;
}

const CARD_MOD = ['vat', 'pay', 'del', 'ret', 'en', 'ck'];

export default function UsCity({ cfg }) {
  const { hero, m } = cfg;
  const id = cfg.id;
  return (
    <SvcPage body="page-svc-shopify page-sp" current="Shopify">
      <SpLd slug={cfg.slug} name={cfg.name} desc={cfg.desc} faq={cfg.faq} area={cfg.area} />

      <section className={`sp-hero sp-hero--uk sp-hero--${id}`}>
        <div className="sp-ukbg" aria-hidden="true"><i className="sp-ukbg__b1"></i><i className="sp-ukbg__b2"></i><i className="sp-ukbg__b3"></i><span className="sp-ukbg__dots"></span><span className="sp-ukbg__grain"></span></div>
        <div className="sp-hero__grid sp-usm__grid wrap">
          <div className="sp-hero__copy">
            <SpCrumb name={cfg.crumb} />
            <span className="sp-hero__kick mono" data-reveal=""><i className="sp-dot" aria-hidden="true"></i>{hero.kick}</span>
            <h1 className="sp-hero__h" data-split="">{hero.h1a}<span className="it">{hero.h1b}</span></h1>
            <p className="sp-hero__lead" data-reveal="">{hero.lead}</p>
            <div className="sp-hero__cta" data-reveal="">
              <a className="btn btn--sun" href="#brief">Get 3 free fixes <BtnIcon /></a>
              <a className="sp-ghost mono" href="#work">See Shopify work ↓</a>
            </div>
            <dl className="sp-ukstat" data-reveal="">
              {hero.stats.map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
          <div className={`sp-hero__stage sp-ukm sp-usm sp-usm--${id}`} aria-hidden="true">
            <UsMap m={m} id={id} />
            <div className="sp-ukm__toasts sp-usm__toasts">
              {hero.orders.map(([c, p, pay], i) => (
                <div key={c} className="sp-ukm__toast" style={{ '--i': i }}>
                  <span className="sp-ukm__ic"><Ico name="bag" /></span>
                  <div><b>New order · {c}</b><span className="mono">{p} · {pay}</span></div>
                </div>
              ))}
            </div>
            <div className="sp-ukm__cut sp-usm__cut">
              <span className="mono">{hero.cut[0]}</span>
              {hero.cut[2] ? <b className="sp-cam__sw"><span>{hero.cut[1]}</span><span lang="es">{hero.cut[2]}</span></b> : <b>{hero.cut[1]}</b>}
              <i aria-hidden="true"><em></em></i>
            </div>
          </div>
        </div>
      </section>

      <SpAnswer q={cfg.answer.q} a={cfg.answer.a} facts={cfg.answer.facts} />

      <section className="section wrap">
        <SpHead n="01" label={cfg.bento.label} title={<>{cfg.bento.t1}<span className="it">{cfg.bento.t2}</span></>} lead={cfg.bento.lead} />
        <div className="sp-ukb">
          {cfg.bento.cards.map((c, i) => (
            <article key={c.t} className={`sp-ukb__c sp-ukb__c--${CARD_MOD[i]}`} data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <div className="sp-ukb__hd"><span className="sp-ukb__ic"><Ico name={c.ic} /></span><span className="mono">{String(i + 1).padStart(2, '0')}</span></div>
              <b>{c.t}</b><p>{c.p}</p>
              <Vis v={c.v} />
            </article>
          ))}
        </div>
        <p className="sp-vs__src mono">{cfg.bento.note}</p>
      </section>

      <section className="section wrap">
        <SpHead n="02" label={cfg.areas.label} title={<>{cfg.areas.t1}<span className="it">{cfg.areas.t2}</span></>} lead={cfg.areas.lead} />
        <ul className="sp-cacity">
          {cfg.areas.list.map(([c, p, k], i) => (
            <li key={c} data-reveal="" style={{ '--d': `${i * 0.05}s` }}>
              <div className="sp-cacity__top"><b>{c}</b><span className="mono">{cfg.tz}</span></div>
              <p>{p}</p>
              <span className="sp-cacity__k mono">{k}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap">
        <SpHead n="03" label={`Shopify services in ${cfg.city}`} title={<>{'Everything Shopify, '}<span className="it">one team</span></>} lead="Pick the job. Each page explains what we do, how long it takes and what you get." />
        <ul className="sp-ukdir">
          {cfg.services.map(([s, t, p, ic, wide], i) => (
            <li key={s} className={wide ? 'is-wide' : ''} data-reveal="" style={{ '--d': `${(i % 4) * 0.05}s` }}>
              <a href={spHref(s)}>
                <span className="sp-ukdir__ic"><Ico name={ic} /></span>
                <span className="sp-ukdir__tx"><b>{t}</b><span>{p}</span></span>
                <i aria-hidden="true">↗</i>
              </a>
            </li>
          ))}
        </ul>
        <p className="sp-vs__src mono">Also selling outside {cfg.city}? See our <a href={spHref('')}>Shopify agency</a> page{cfg.others.map(([s, t]) => <span key={s}>, <a href={spHref(s)}>{t}</a></span>)}.</p>
      </section>

      <SpWork n="04" title={<>{'Shopify stores '}<span className="it">we’ve built</span></>} lead="Every store here is real client work, across health, beauty, fashion, food and home." />

      <SpReceipts n="05" title={<>{'Results from '}<span className="it">real projects</span></>} pick={['speed', 'cart', 'stores']} />

      <SpCheckout
        n="06"
        title={<>{'How we work '}<span className="it">{cfg.workWith}</span></>}
        steps={[
          ['Brief', 'Day 1', 'Send the store. We reply within 2 working hours.'],
          ['Call', cfg.tzLong, 'Goals, scope and timeline agreed.'],
          ['Quote', 'Days 2–4', 'Fixed scope preferred. Terms apply.'],
          ['Build', 'Weekly', 'Preview links and updates every week.'],
          ['Launch', 'Go live', cfg.launch],
        ]}
      />

      <SpFit n="07" yes={cfg.fit.yes} no={cfg.fit.no} />

      <SpFaq n="08" title={<>{`${cfg.city} Shopify `}<span className="it">questions</span></>} items={cfg.faq} />

      <SpBrief service={cfg.name} n="09" title={<>{'Get 3 free fixes '}<span className="it">for your store</span></>} lead="Send your store URL. A Shopify developer replies within 2 working hours." goals={cfg.goals} />

      <SpRelated current={cfg.slug} n="10" pick={['seo', 'store-design-development', 'shopify-plus', 'hire-shopify-developer']} />

      <SpClose title={<>{`Your ${cfg.city} Shopify team, `}<span className="it">ready.</span></>} line={`Send the store. We’ll reply in ${cfg.tzLong}.`} />
      <SpSticky />
    </SvcPage>
  );
}

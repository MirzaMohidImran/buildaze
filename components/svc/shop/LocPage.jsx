/* Generic native-language Shopify country page (NL, IT, SE, DK).
   Same markup and classes as the UK/FR/DE/ES pages; all copy comes from the page's cfg. */
import BtnIcon from '@/components/BtnIcon';
import SvcPage from '@/components/svc/SvcPage';
import { SHOPIFY_WORK } from '@/lib/shopifyWork';
import { Ico } from '@/components/svc/shop/ShopIcons';
import { spHref, SpHead } from '@/components/svc/shop/ShopKit';

const SITE = 'https://www.buildaze.com';

function Ld({ cfg }) {
  const url = `${SITE}${cfg.path}`;
  const { ui } = cfg;
  const graph = [
    {
      '@type': 'Service', '@id': `${url}#service`, name: cfg.name, serviceType: cfg.name, description: cfg.desc, url, inLanguage: cfg.lang,
      provider: { '@type': 'Organization', name: 'BUILDAZE', url: SITE },
      areaServed: [{ '@type': 'Country', name: cfg.country }, ...cfg.areaCities.map((c) => ({ '@type': 'City', name: c }))],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ui.home, item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Shopify', item: `${SITE}/shopify-growth-agency` },
        { '@type': 'ListItem', position: 3, name: cfg.name, item: url },
      ],
    },
    { '@type': 'FAQPage', inLanguage: cfg.lang, mainEntity: cfg.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />;
}

function arc(P, a, b, k) {
  const [x1, y1] = P[a]; const [x2, y2] = P[b];
  const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2;
  const dx = x2 - x1; const dy = y2 - y1;
  return `M${x1} ${y1} Q${(mx - dy * k).toFixed(1)} ${(my + dx * k).toFixed(1)} ${x2} ${y2}`;
}

function LocMap({ m, id, label }) {
  return (
    <svg className="sp-ukm__svg sp-locm__svg" viewBox={m.view} role="img" aria-label={label} style={{ '--lf-m': m.fontM, width: m.width }}>
      <defs>
        <pattern id={`sp-${id}-dots`} width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" /></pattern>
        <linearGradient id={`sp-${id}-fill`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8f542" stopOpacity=".16" /><stop offset="1" stopColor="#FF4F1F" stopOpacity=".12" /></linearGradient>
      </defs>
      <path d={m.path} fill={`url(#sp-${id}-fill)`} />
      <path d={m.path} fill={`url(#sp-${id}-dots)`} />
      <path d={m.path} className="sp-ukm__edge" pathLength="1" />
      {m.routes.map((c, i) => (
        <g key={c}>
          <path id={`sp-${id}r-${i}`} d={arc(m.cities, m.hub, c, m.k ?? 0.2)} className="sp-ukm__route" pathLength="1" style={{ '--i': i }} />
          <circle r="4" className="sp-ukm__pkt">
            <animateMotion dur={`${2.8 + (i % 3) * 0.6}s`} begin={`${i * 0.4}s`} repeatCount="indefinite"><mpath href={`#sp-${id}r-${i}`} /></animateMotion>
          </circle>
        </g>
      ))}
      {Object.entries(m.cities).map(([c, [x, y]], i) => {
        const [dx, dy, anchor] = m.label[c];
        return (
          <g key={c} className={`sp-ukm__city sp-locm__city${c === m.hub ? ' is-hub' : ''}`} style={{ '--i': i }}>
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
  return <div className="sp-ukb__vis sp-ck" aria-hidden="true">{v.items.map((t, i) => <span key={t} style={{ '--i': i }}><em>{t}</em><i className={i === 0 ? 'is-on' : ''}></i></span>)}</div>;
}

const CARD_MOD = ['vat', 'pay', 'del', 'ret', 'en', 'ck'];

export default function LocPage({ cfg }) {
  const { ui, hero, m } = cfg;
  const work = SHOPIFY_WORK;
  const receipts = [
    { ref: 'BZ-PERF', big: '28 → 91', ...ui.rc[0] },
    { ref: 'BZ-DISC', big: '+12 %', ...ui.rc[1] },
    { ref: 'BZ-PORT', big: String(work.length), ...ui.rc[2], lines: [[ui.rc[2].cats[0], String(work.filter((p) => p.cat === 'health').length)], [ui.rc[2].cats[1], String(work.filter((p) => p.cat === 'fashion').length)], [ui.rc[2].cats[2], String(work.filter((p) => p.cat === 'food' || p.cat === 'home').length)]] },
  ];
  const id = cfg.id;
  return (
    <SvcPage lang={cfg.htmlLang} body="page-svc-shopify page-sp" current="Shopify">
      <div lang={cfg.htmlLang}>
        <Ld cfg={cfg} />

        {/* Hero with country map */}
        <section className={`sp-hero sp-hero--uk sp-hero--${id}`}>
          <div className="sp-ukbg" aria-hidden="true"><i className="sp-ukbg__b1"></i><i className="sp-ukbg__b2"></i><i className="sp-ukbg__b3"></i><span className="sp-ukbg__dots"></span><span className="sp-ukbg__grain"></span></div>
          <div className="sp-hero__grid sp-locm__grid wrap">
            <div className="sp-hero__copy">
              <nav className="sp-crumb mono" aria-label={ui.crumbLabel}>
                <a href="/">{ui.home}</a><i>/</i><a href="/shopify-growth-agency">Shopify</a><i>/</i><span aria-current="page">{cfg.name}</span>
              </nav>
              <span className="sp-hero__kick mono" data-reveal=""><i className="sp-dot" aria-hidden="true"></i>{hero.kick}</span>
              <h1 className="sp-hero__h" data-split="">{hero.h1a}<span className="it">{hero.h1b}</span></h1>
              <p className="sp-hero__lead" data-reveal="">{hero.lead}</p>
              <div className="sp-hero__cta" data-reveal="">
                <a className="btn btn--sun" href="#brief">{hero.cta} <BtnIcon /></a>
                <a className="sp-ghost mono" href="#work">{hero.ghost}</a>
              </div>
              <dl className="sp-ukstat" data-reveal="">
                {hero.stats.map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </div>
            <div className={`sp-hero__stage sp-ukm sp-locm sp-locm--${id}`} aria-hidden="true">
              <LocMap m={m} id={id} label={m.aria} />
              <div className={`sp-ukm__toasts sp-locm__toasts is-${m.toasts}`}>
                {hero.orders.map(([c, p, pay], i) => (
                  <div key={c} className="sp-ukm__toast" style={{ '--i': i }}>
                    <span className="sp-ukm__ic"><Ico name="bag" /></span>
                    <div><b>{ui.newOrder} · {c}</b><span className="mono">{p} · {pay}</span></div>
                  </div>
                ))}
              </div>
              <div className={`sp-ukm__cut sp-locm__cut is-${m.cut}`}>
                <span className="mono">{hero.cut[0]}</span>
                <b>{hero.cut[1]}</b>
                <i aria-hidden="true"><em></em></i>
              </div>
            </div>
          </div>
        </section>

        {/* Quick answer (AEO) */}
        <section className="sp-answer wrap" aria-label={ui.quick}>
          <div className="sp-answer__in" data-reveal="">
            <div className="sp-answer__q"><span className="mono">{ui.quick}</span><h2>{cfg.answer.q}</h2></div>
            <p className="sp-answer__a">{cfg.answer.a}</p>
            <ul className="sp-answer__f">{cfg.answer.facts.map(([k, v]) => <li key={v}><b>{k}</b><span className="mono">{v}</span></li>)}</ul>
          </div>
        </section>

        {/* 01 Local buying details */}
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

        {/* 02 Cities (local SEO) */}
        <section className="section wrap">
          <SpHead n="02" label={cfg.cities.label} title={<>{cfg.cities.t1}<span className="it">{cfg.cities.t2}</span></>} lead={cfg.cities.lead} />
          <ul className="sp-cacity">
            {cfg.cities.list.map(([c, p, k], i) => (
              <li key={c} data-reveal="" style={{ '--d': `${i * 0.05}s` }}>
                <div className="sp-cacity__top"><b>{c}</b><span className="mono">CET</span></div>
                <p>{p}</p>
                <span className="sp-cacity__k mono">{k}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 03 Services */}
        <section className="section wrap">
          <SpHead n="03" label={cfg.services.label} title={<>{cfg.services.t1}<span className="it">{cfg.services.t2}</span></>} lead={cfg.services.lead} />
          <ul className="sp-ukdir">
            {cfg.services.list.map(([s, t, p, ic, wide], i) => (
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

        {/* 04 Work */}
        <section className="section" id="work">
          <div className="wrap"><SpHead n="04" label={ui.workLabel} title={<>{ui.workT1}<span className="it">{ui.workT2}</span></>} lead={ui.workLead} /></div>
          <div className="sp-work" data-reveal="">
            <div className="sp-work__track" style={{ '--n': work.length }}>
              {[...work, ...work].map((p, i) => (
                <figure key={`${p.img}-${i}`} className="sp-work__card" aria-hidden={i >= work.length ? 'true' : undefined}>
                  <div className="sp-work__img"><img src={`/assets/img/shopify/${p.img}-desktop.jpg`} alt={i < work.length ? ui.workAlt(p.title) : ''} loading="eager" fetchPriority="low" decoding="async" width="1440" height="900" /></div>
                  <figcaption><b>{p.title}</b><span className="mono">{p.sector}{p.region ? ` · ${p.region}` : ''}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="wrap sp-work__more"><a className="sp-ghost mono" href="/work#shopify">{ui.workMore(work.length)}</a></div>
        </section>

        {/* 05 Receipts */}
        <section className="section wrap">
          <SpHead n="05" label={ui.rcLabel} title={<>{ui.rcT1}<span className="it">{ui.rcT2}</span></>} />
          <div className="sp-rc">
            {receipts.map((r, i) => (
              <a key={r.ref} href="/work#shopify" className="sp-rc__card" data-reveal="" style={{ '--d': `${i * 0.08}s` }}>
                <div className="sp-rc__top mono"><span>{r.ref}</span><span>{ui.receipt}</span></div>
                <b className="sp-rc__t">{r.title}</b>
                <span className="sp-rc__w mono">{r.where}</span>
                <div className="sp-rc__lines mono">{r.lines.map(([a, b]) => <div key={a}><span>{a}</span><i></i><span>{b}</span></div>)}</div>
                <div className="sp-rc__total"><span className="mono">{r.unit}</span><strong>{r.big}</strong></div>
                <span className="sp-rc__note">{r.note} ↗</span>
              </a>
            ))}
          </div>
        </section>

        {/* 06 Process */}
        <section className="section wrap">
          <SpHead n="06" label={ui.howLabel} title={<>{ui.howT1}<span className="it">{ui.howT2}</span></>} />
          <ol className="sp-co" data-reveal="" style={{ '--steps': ui.steps.length }}>
            <span className="sp-co__track" aria-hidden="true"><span></span></span>
            {ui.steps.map(([t, time, p], i) => (
              <li key={t} className="sp-co__s" style={{ '--i': i }}>
                <span className="sp-co__dot mono">{i + 1}</span><span className="sp-co__time mono">{time}</span><b>{t}</b><p>{p}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 07 Fit */}
        <section className="section wrap">
          <SpHead n="07" label={ui.fitLabel} title={<>{ui.fitT1}<span className="it">{ui.fitT2}</span></>} center />
          <div className="sp-fit">
            <div className="sp-fit__c sp-fit__c--y" data-reveal=""><span className="mono">{ui.fitYes}</span><ul>{cfg.fit.yes.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div className="sp-fit__c sp-fit__c--n" data-reveal="" style={{ '--d': '.08s' }}><span className="mono">{ui.fitNo}</span><ul>{cfg.fit.no.map((t) => <li key={t}>{t}</li>)}</ul></div>
          </div>
        </section>

        {/* 08 FAQ */}
        <section className="section wrap" id="faq">
          <div className="sp-faq">
            <div className="sp-faq__l">
              <SpHead n="08" label={ui.faqLabel} title={<>{ui.faqT1}<span className="it">{ui.faqT2}</span></>} />
              <p className="sp-lead" data-reveal="">{ui.faqMail[0]}<a className="ulink c-paper" href="mailto:team@buildaze.com">team@buildaze.com</a>{ui.faqMail[1]}</p>
            </div>
            <div className="acc acc--faq sp-faq__acc" data-single="">
              {cfg.faq.map(([q, a], i) => (
                <div key={q} className={`acc__item${i === 0 ? ' is-open' : ''}`} data-reveal="">
                  <button className="acc__head" type="button"><span className="mono">{String(i + 1).padStart(2, '0')}</span><span className="acc__t">{q}</span><span className="acc__pm"></span></button>
                  <div className="acc__body"><div><div className="acc__inner"><p>{a}</p></div></div></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 09 Brief form */}
        <section className="section wrap" id="brief">
          <div className="sp-brief">
            <div className="sp-brief__l">
              <SpHead n="09" label={ui.briefLabel} title={<>{ui.briefT1}<span className="it">{ui.briefT2}</span></>} lead={ui.briefLead} />
              <div className="sp-brief__free" data-reveal=""><b>{ui.freeT}</b><p>{ui.freeP}</p></div>
            </div>
            <div className="form form--bordered sp-brief__f">
              <form data-form="" action="#" method="post" className="form__body">
                <input type="hidden" name="service" value={cfg.name} />
                <ol className="sp-brief__prog mono" aria-hidden="true">{ui.prog.map((p, i) => <li key={p} className={i === 0 ? 'is-on' : ''}>{p}</li>)}</ol>
                <fieldset className="sp-brief__step">
                  <legend className="mono">1 · {ui.prog[0]}</legend>
                  <div className="field"><input id="brief-name" name="name" type="text" placeholder=" " required autoComplete="name" /><label htmlFor="brief-name">{ui.fName}</label><span className="field__err">{ui.fNameErr}</span></div>
                  <div className="field"><input id="brief-email" name="email" type="email" placeholder=" " required autoComplete="email" /><label htmlFor="brief-email">{ui.fEmail}</label><span className="field__err">{ui.fEmailErr}</span></div>
                </fieldset>
                <fieldset className="sp-brief__step">
                  <legend className="mono">2 · {ui.prog[1]}</legend>
                  <div className="field"><input id="brief-url" name="store" type="text" placeholder=" " autoComplete="url" /><label htmlFor="brief-url">{ui.fUrl}</label></div>
                </fieldset>
                <fieldset className="sp-brief__step">
                  <legend className="mono">3 · {ui.prog[2]}</legend>
                  <div className="chips mono">{ui.goals.map((g, i) => <label key={g} className="chip"><input type="radio" name="goal" value={g} defaultChecked={i === 0} />{g}</label>)}</div>
                </fieldset>
                <div className="field"><textarea id="brief-msg" name="message" placeholder=" " rows="2" /><label htmlFor="brief-msg">{ui.fMsg}</label></div>
                <div className="form__send"><span className="mono muted">{ui.noSpam}</span><button className="btn btn--sun" type="submit">{ui.send}{' '}<BtnIcon /></button></div>
              </form>
              <div className="form__ok" role="status"><div className="form__ok-orb"></div><b>{ui.okT}</b><p className="muted">{ui.okP}{' '}<a className="ulink" href="tel:+14152946773">+1 (415) 294-6773</a></p></div>
            </div>
          </div>
        </section>

        {/* Close */}
        <section className="section wrap">
          <div className="sp-close" data-reveal="">
            <span className="sp-close__ticker mono" aria-hidden="true">{'Shopify ✺ Shopify Plus ✺ SEO ✺ Markets ✺ Checkout ✺ Liquid ✺ '.repeat(3)}</span>
            <h2 className="sp-h2" data-split="">{ui.closeT1}<span className="it">{ui.closeT2}</span></h2>
            <p className="sp-lead">{ui.closeLine}</p>
            <div className="sp-close__cta"><a className="btn btn--sun" href="#brief">{ui.closeCta}{' '}<BtnIcon /></a><a className="sp-ghost mono" href="/contact">{ui.closeCall}</a></div>
          </div>
        </section>

        <div className="sp-sticky" role="complementary" aria-label={ui.stickyLabel}>
          <span className="mono">{ui.stickyText}</span>
          <a className="btn btn--sun" href="#brief">{ui.stickyBtn}{' '}<BtnIcon /></a>
        </div>
      </div>
    </SvcPage>
  );
}

import { SHOPIFY_WORK, SHOPIFY_CATS } from '@/lib/shopifyWork';

// Shopify portfolio grid: hero screenshots (desktop in a browser frame + mobile in a phone frame).
// No links to the live stores, by design. Used on /work (all, filterable) and the Shopify page (first 6).
export default function ShopifyWork({ limit, filters = false, id = 'shopify-grid' }) {
  const list = limit ? SHOPIFY_WORK.slice(0, limit) : SHOPIFY_WORK;
  const count = (c) => String(SHOPIFY_WORK.filter((p) => p.cat === c).length).padStart(2, '0');
  return (
    <>
      {filters && (
        <div className="wfilters swork__filters">
          <div className="chips mono" data-filter-group={`#${id}`} data-filter-count={`#${id}-count`}>
            <button className="chip is-active" data-filter="*" aria-pressed="true">{'All '}<sup>{String(SHOPIFY_WORK.length).padStart(2, '0')}</sup></button>
            {SHOPIFY_CATS.map(([k, label]) => (
              <button key={k} className="chip" data-filter={k} aria-pressed="false">{`${label} `}<sup>{count(k)}</sup></button>
            ))}
          </div>
          <span className="mono muted">Showing <span id={`${id}-count`}>{String(list.length).padStart(2, '0')}</span> stores</span>
        </div>
      )}
      <div className="swork" id={id}>
        {list.map((p, i) => (
          <article key={p.img} className="swork__card" data-cat={p.cat} data-reveal="" style={{ '--d': `${(i % 2) * 0.08}s` }}>
            <div className="swork__stage">
              <div className="swork__browser">
                <div className="swork__bar" aria-hidden="true"><i></i><i></i><i></i><span className="mono">Shopify store</span></div>
                <img src={`/assets/img/shopify/${p.img}-desktop.jpg`} alt={`${p.title} — Shopify store homepage on desktop`} loading="lazy" decoding="async" width="1440" height="900" />
              </div>
              <div className="swork__phone">
                <img src={`/assets/img/shopify/${p.img}-mobile.jpg`} alt={`${p.title} — Shopify store homepage on mobile`} loading="lazy" decoding="async" width="390" height="844" />
              </div>
            </div>
            <div className="swork__meta">
              <span className="mono muted">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.title}</h3>
              <div className="swork__tags mono"><span>{p.sector}</span>{p.region && <span>{p.region}</span>}<span>Shopify</span></div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

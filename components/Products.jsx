import { PRODUCTS } from '@/lib/products';

// Cards for BUILDAZE's own products, in the template's work-card style.
// `other` is where products without their own page link to.
export default function Products({ other = '/work#products' }) {
  const ink = ['var(--paper)', 'var(--ink)', 'var(--primary)', 'var(--paper)', 'var(--ink)'];
  return (
    <div className="works wrap">
      {PRODUCTS.map((p, i) => (
        <a key={p.key} id={`product-${p.key}`} className={`wcard c${i + 1}`} href={p.href || other} data-cursor="View ↗" data-reveal="">
          <div className="art" data-reveal="clip" data-skew="" data-view={p.href === '/contact' ? 'Contact to buy' : p.href ? 'View product' : 'Ask about it'}>
            {p.img ? <img className="ph" src={p.img} alt={`${p.name} ${p.it} by Buildaze`} loading="lazy" /> : <svg data-art={p.art} aria-hidden="true"></svg>}
          </div>
          <div className="wcard__tags mono">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          <div className="wcard__num" style={{ color: ink[i] }}>{String(i + 1).padStart(2, '0')}</div>
          <div className="wcard__cap"><h3>{`${p.name} `}<span className="it">{p.it}</span></h3><span className="mono">{p.where}</span></div>
          <p className="wcard__result mono">{p.line}</p>
        </a>
      ))}
    </div>
  );
}

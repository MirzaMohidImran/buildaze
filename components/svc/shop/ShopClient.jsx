'use client';
// Interactive pieces of the Shopify kit: symptom picker and before/after scrubber.
import { useState } from 'react';

/** Visitors tap what's wrong; the panel shows the fix that fits. */
export function SpSymptoms({ n, label = 'Diagnose your store', title, items }) {
  const [on, setOn] = useState(0);
  const cur = items[on];
  return (
    <section className="section wrap" id="diagnose">
      <div className="sp-head">
        <div>
          <span className="sp-kick mono" data-reveal="">{n && <b>{n}</b>}{label}</span>
          <h2 className="sp-h2" data-split="">{title}</h2>
        </div>
        <p className="sp-lead" data-reveal="">Tap what sounds like your store. You’ll see the fix we’d start with.</p>
      </div>
      <div className="sp-sym" data-reveal="">
        <div className="sp-sym__list" role="tablist" aria-label="Store symptoms">
          {items.map((s, i) => (
            <button key={s.q} type="button" role="tab" aria-selected={i === on} className={`sp-sym__b${i === on ? ' is-on' : ''}`} onClick={() => setOn(i)}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>{s.q}
            </button>
          ))}
        </div>
        <div className="sp-sym__out" role="tabpanel" key={on}>
          <span className="sp-sym__tag mono">Our first move</span>
          <b className="sp-sym__fix">{cur.fix}</b>
          <p>{cur.why}</p>
          {cur.signs && <ul className="sp-sym__signs mono">{cur.signs.map((x) => <li key={x}>{x}</li>)}</ul>}
          <a className="sp-ghost mono" href={cur.href || '#brief'}>{cur.cta || 'Fix this for my store'} ↗</a>
        </div>
      </div>
    </section>
  );
}

/** Drag to compare two states. `before` and `after` are React nodes of equal size. */
export function SpScrub({ n, title, lead, before, after, labels = ['Before', 'After'], note }) {
  const [x, setX] = useState(50);
  return (
    <section className="section wrap">
      <div className="sp-head">
        <div>
          <span className="sp-kick mono" data-reveal="">{n && <b>{n}</b>}Drag to compare</span>
          <h2 className="sp-h2" data-split="">{title}</h2>
        </div>
        {lead && <p className="sp-lead" data-reveal="">{lead}</p>}
      </div>
      <div className="sp-scrub" data-reveal="" style={{ '--x': `${x}%` }}>
        <div className="sp-scrub__pane sp-scrub__pane--a">{after}</div>
        <div className="sp-scrub__pane sp-scrub__pane--b">{before}</div>
        <span className="sp-scrub__lab sp-scrub__lab--b mono">{labels[0]}</span>
        <span className="sp-scrub__lab sp-scrub__lab--a mono">{labels[1]}</span>
        <span className="sp-scrub__line" aria-hidden="true"><i>⟷</i></span>
        <input className="sp-scrub__in" type="range" min="0" max="100" value={x} onChange={(e) => setX(+e.target.value)} aria-label={`Compare ${labels[0]} and ${labels[1]}`} />
      </div>
      {note && <p className="sp-scrub__note mono">{note}</p>}
    </section>
  );
}

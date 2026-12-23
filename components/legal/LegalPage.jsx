import SvcPage from '@/components/svc/SvcPage';

// Shared layout for policy pages (privacy, terms, cookies). Plain, readable text.
export default function LegalPage({ title, updated, intro, sections }) {
  return (
    <SvcPage body="page-legal" current="">
      <section className="phero">
        <nav className="phero__crumb mono" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span aria-current="page">{title}</span></nav>
        <h1 className="phero__title" style={{ fontSize: 'var(--fs-d3)' }}>{title}</h1>
        <p className="mono muted" style={{ marginTop: 20 }}>Last updated: {updated}</p>
      </section>
      <section className="section--tight wrap">
        <div className="body-copy" style={{ maxWidth: 780, fontSize: 17 }}>
          <p>{intro}</p>
          {sections.map(([h, ps]) => (
            <div key={h} style={{ marginTop: 40 }}>
              <h2 style={{ fontFamily: 'var(--f-grot)', fontWeight: 700, fontSize: 'var(--fs-h4)', letterSpacing: '-.03em', color: 'var(--paper)', marginBottom: 12 }}>{h}</h2>
              {ps.map((p) => <p key={p}>{p}</p>)}
            </div>
          ))}
          <p style={{ marginTop: 40 }}>Questions? Email <a className="ulink c-paper" href="mailto:team@buildaze.com">team@buildaze.com</a>.</p>
        </div>
      </section>
    </SvcPage>
  );
}

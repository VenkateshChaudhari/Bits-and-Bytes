import { SITE_DATA } from '../data/siteData';

export default function Process() {
  return (
    <section id="process" className="py-5 bb-section-alt border-top border-bottom">
      <div className="container-xl py-3">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-2 mb-4">
          <div>
            <div className="bb-eyebrow bb-text-accent">
              <i className="bi bi-diagram-3-fill" /> Delivery Model
            </div>
            <h2 className="h2 fw-bold mt-1 mb-1">How we onboard and stabilize environments</h2>
            <p className="text-secondary small mb-0">
              Structured 4-stage execution designed for minimal disruption and documented handovers.
            </p>
          </div>
          <span className="badge rounded-pill bb-bg-primary-soft bb-text-primary-dark px-3 py-2 align-self-start align-self-md-auto">
            <i className="bi bi-stopwatch me-1" /> {SITE_DATA.brand.responseSla}
          </span>
        </div>

        <div id="processGrid" className="row g-4 bb-process-grid">
          {SITE_DATA.process.map((p, idx) => {
            const isAccent = idx % 2 === 1;
            const badgeBg = isAccent ? 'bb-bg-accent' : 'bb-bg-primary';
            const iconClass = isAccent ? 'bb-text-accent' : 'bb-text-primary';

            return (
              <div key={p.step} className="col-sm-6 col-lg-3 bb-process-step">
                <div className="bb-card p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <span className={`bb-step-badge ${badgeBg}`}>{p.step}</span>
                      <span
                        className="badge rounded-pill bg-light text-dark border font-monospace"
                        style={{ fontSize: '0.72rem' }}
                      >
                        {p.phase}
                      </span>
                    </div>
                    <h3 className="h6 fw-bold mb-2 bb-card-title">
                      <i className={`bi ${p.icon} me-1 ${iconClass}`} /> {p.title}
                    </h3>
                    <p className="small text-secondary mb-3 lh-base">{p.detail}</p>
                  </div>
                  <ul className="list-unstyled small vstack gap-1 mb-0 border-top pt-2">
                    {(p.deliverables || []).map((d) => (
                      <li key={d} className="bb-card-title">
                        <i className={`bi bi-check2-circle me-1 ${iconClass}`} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

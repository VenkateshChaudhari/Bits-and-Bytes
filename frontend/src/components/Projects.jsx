import { SITE_DATA } from '../data/siteData';

export default function Projects({ onOpenFormTab }) {
  return (
    <section id="work" className="py-5">
      <div className="container-xl py-3">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-2 mb-4">
          <div>
            <div className="bb-eyebrow bb-text-primary">
              <i className="bi bi-briefcase-fill" /> Projects &amp; Outcomes
            </div>
            <h2 className="h2 fw-bold mt-1 mb-1">Proven enterprise deployments</h2>
            <p className="text-secondary small mb-0">
              Measurable reliability, recovery speed, and security compliance across sectors.
            </p>
          </div>
          <a
            href="#contact"
            className="btn btn-sm btn-bb-outline rounded-pill px-3 align-self-start align-self-md-auto"
            onClick={() => onOpenFormTab('contact')}
          >
            Discuss a Similar Project <i className="bi bi-arrow-right ms-1" />
          </a>
        </div>

        <div id="projectsGrid" className="row g-4">
          {SITE_DATA.projects.map((item, idx) => {
            const isAccent = idx === 1;
            const cardClass = isAccent
              ? 'bb-project-card bb-project-card-accent'
              : 'bb-project-card';
            const iconClass = isAccent ? 'bb-icon-accent' : 'bb-icon-primary';
            const sectorClass = isAccent ? 'bb-text-accent' : 'bb-text-primary';

            return (
              <div key={item.id} className="col-lg-4">
                <div className={`${cardClass} h-100 p-4 p-xl-5 d-flex flex-column`}>
                  <div className={`bb-project-icon ${iconClass} mb-4`}>
                    <i className={`bi ${item.icon || 'bi-globe'}`} />
                  </div>
                  <div
                    className={`small fw-bold text-uppercase ${sectorClass} mb-2`}
                    style={{ letterSpacing: '0.08em', fontSize: '0.72rem' }}
                  >
                    {item.sector}
                  </div>
                  <h3 className="h4 fw-bold bb-card-title mb-3 lh-sm">{item.title}</h3>
                  <p className="small text-secondary mb-4 lh-lg flex-grow-1">{item.impact}</p>
                  <div className="d-flex flex-wrap gap-2 pt-3 border-top">
                    {item.stack.map((tag) => (
                      <span key={tag} className="bb-project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

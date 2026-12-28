import { SITE_DATA } from '../data/siteData';

export default function Careers({ onApplyRole }) {
  return (
    <section id="careers" className="py-5 bb-section-alt border-top border-bottom">
      <div className="container-xl py-3">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-3 mb-4">
          <div>
            <div className="bb-eyebrow bb-text-accent">
              <i className="bi bi-stars" /> Careers
            </div>
            <h2 className="h2 fw-bold mt-1 mb-1">Open engineering roles</h2>
            <p className="text-secondary small mb-0">
              Join our growing infrastructure, cloud, security, and helpdesk teams across Maharashtra.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-bb-outline rounded-pill px-4 align-self-start align-self-sm-auto"
            onClick={() => onApplyRole('General Application / Resume')}
          >
            Open Application Form <i className="bi bi-send ms-1" />
          </button>
        </div>

        <div id="perksStrip" className="row g-2 g-md-3 mb-4">
          {SITE_DATA.perks.map((perk) => (
            <div key={perk.label} className="col-6 col-lg-3">
              <div className="p-3 rounded-3 bb-mini-box border d-flex align-items-center gap-2 small fw-medium bb-card-title h-100">
                <i className={`bi ${perk.icon} fs-5 bb-text-primary`} />
                <span>{perk.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div id="careersGrid" className="row g-3">
          {SITE_DATA.careers.map((role) => (
            <div key={role.title} className="col-md-6">
              <div className="bb-card p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
                    <div>
                      <h3 className="h6 fw-bold mb-1 bb-card-title">{role.title}</h3>
                      <div className="small text-secondary">
                        <i className="bi bi-geo-alt me-1" />
                        {role.location} · {role.type} · {role.exp}
                      </div>
                    </div>
                    <span className="badge rounded-pill bb-bg-primary flex-shrink-0">Hiring</span>
                  </div>
                  <p className="small text-secondary mb-3 lh-base">{role.desc}</p>
                  <div className="d-flex flex-wrap gap-1 mb-3">
                    {(role.skills || []).map((skill) => (
                      <span
                        key={skill}
                        className="badge rounded-pill bg-light text-dark border fw-normal"
                        style={{ fontSize: '0.7rem' }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="border-top pt-3 d-flex justify-content-end">
                  <button
                    type="button"
                    className="btn btn-sm btn-bb-outline rounded-pill px-3"
                    onClick={() => onApplyRole(`${role.title} (${role.location})`)}
                  >
                    Apply Now <i className="bi bi-arrow-right ms-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

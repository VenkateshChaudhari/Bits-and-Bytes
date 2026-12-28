import { SITE_DATA } from '../data/siteData';

const STATS = [
  { value: '3+', label: 'MH Offices', colorClass: 'bb-text-primary-dark' },
  { value: '15m', label: 'Triage SLA', colorClass: 'bb-text-accent' },
  { value: '99.9%', label: 'Uptime SLA', colorClass: 'bb-text-primary-dark' },
  { value: '100%', label: 'Runbooks', colorClass: 'bb-card-title' },
];

export default function About() {
  return (
    <section id="about" className="py-5 bb-section-alt border-top border-bottom">
      <div className="container-xl py-3">
        <div className="row g-4 g-lg-5 align-items-center">
          <div className="col-lg-6">
            <div className="bb-eyebrow bb-text-primary">
              <i className="bi bi-building-check" /> About Us
            </div>
            <h2 className="h2 fw-bold mt-1">
              One accountable team from rack cabling to 3 a.m. alerts
            </h2>
            <p className="text-secondary mt-3 lh-base">
              <strong className="bb-card-title">{SITE_DATA.brand.name}</strong> partners with
              growing enterprises, factories, healthcare providers, and SaaS teams across
              Maharashtra to build, secure, and run dependable IT environments.
            </p>
            <p className="text-secondary mb-4 lh-base">
              Instead of juggling separate vendors for servers, firewalls, cloud, and end-user
              helpdesk, you get transparent SLAs, written runbooks, and verified recovery testing
              from one engineering team.
            </p>
            <div className="row g-3 text-center">
              {STATS.map((stat) => (
                <div key={stat.label} className="col-6 col-sm-3">
                  <div className="p-3 rounded-3 bb-mini-box border h-100">
                    <div className={`fs-5 fw-bold font-monospace ${stat.colorClass}`}>
                      {stat.value}
                    </div>
                    <div className="text-secondary" style={{ fontSize: '0.75rem' }}>
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-6">
            <div id="aboutPillarsGrid" className="row g-3">
              {SITE_DATA.aboutPillars.map((pillar, idx) => (
                <div key={pillar.title} className="col-sm-6">
                  <div className="p-4 rounded-4 bb-mini-box border h-100">
                    <span className={`bb-icon-wrap ${idx % 2 === 1 ? 'bb-icon-accent' : 'bb-icon-primary'} mb-3`}>
                      <i className={`bi ${pillar.icon}`} />
                    </span>
                    <h3 className="h6 fw-bold mb-1 bb-card-title">{pillar.title}</h3>
                    <p className="small text-secondary mb-0 lh-base">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-top">
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-3">
            <h3 className="h6 fw-bold mb-0 bb-card-title">
              <i className="bi bi-geo-alt-fill me-1 bb-text-accent" /> Our Regional Offices
            </h3>
            <span className="small text-secondary">{SITE_DATA.brand.hours}</span>
          </div>
          <div id="aboutOfficesGrid" className="row g-3">
            {SITE_DATA.offices.map((office) => (
              <div key={office.city} className="col-md-4">
                <div className="bb-office-card p-3 h-100">
                  <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
                    <div className="fw-bold small bb-card-title">{office.city}</div>
                    <span
                      className="badge rounded-pill bg-light text-dark border"
                      style={{ fontSize: '0.68rem' }}
                    >
                      {office.badge}
                    </span>
                  </div>
                  <p className="text-secondary mb-2 lh-sm" style={{ fontSize: '0.78rem' }}>
                    {office.address}
                  </p>
                  <a
                    className="small fw-semibold text-decoration-none bb-text-primary"
                    href={`tel:${office.phone.replace(/\s+/g, '')}`}
                  >
                    <i className="bi bi-telephone me-1" />
                    {office.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

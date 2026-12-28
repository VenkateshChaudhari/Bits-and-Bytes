import { HERO_CARDS } from '../data/siteData';

export default function Hero({ onOpenFormTab, onSelectService }) {
  return (
    <section id="home" className="bb-hero py-5">
      <div className="bb-hero-bg" aria-hidden="true" />
      <div className="bb-hero-overlay" aria-hidden="true" />

      <div className="container-xl py-lg-4">
        <div className="row g-4 align-items-center">
          <div className="col-lg-7">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span
                className="rounded-circle border border-2 d-inline-block bb-text-primary"
                style={{ width: '12px', height: '12px', borderColor: 'currentColor' }}
              />
              <span
                className="font-monospace small fw-bold text-uppercase bb-text-primary-dark"
                style={{ letterSpacing: '0.12em' }}
              >
                IT Infrastructure Partner
              </span>
            </div>

            <h1 className="display-5 fw-bold lh-sm">
              Industry-Ready Skills.
              <br />
              <span className="bb-text-primary">Real-World</span> Solutions.
            </h1>

            <p className="text-secondary mt-3 mb-4 lh-base" style={{ maxWidth: '56ch' }}>
              Servers, networks, cloud and security, planned and run by one accountable team across
              Chhatrapati Sambhajinagar, Pune, Pimpri Chinchwad and Nashik. From the first cable to
              the 3 a.m. alert.
            </p>

            <div className="d-flex flex-wrap gap-2 gap-sm-3">
              <a
                href="#contact"
                className="btn btn-bb-accent rounded-pill px-4 py-2"
                onClick={() => onOpenFormTab('contact')}
              >
                Request IT Assessment <i className="bi bi-arrow-right ms-1" />
              </a>
              <a href="#services" className="btn btn-bb-outline rounded-pill px-4 py-2">
                Explore Services
              </a>
            </div>
          </div>

          <div className="col-lg-5">
            <div id="heroStrip" className="row g-2 g-sm-3">
              {HERO_CARDS.map((card) => (
                <div key={card.title} className="col-6">
                  <button
                    type="button"
                    className="bb-card w-100 h-100 p-3 text-start d-flex flex-column justify-content-between"
                    onClick={() => onSelectService(card.service)}
                  >
                    <div>
                      <div className={`bb-icon-wrap ${card.accent ? 'bb-icon-accent' : 'bb-icon-primary'}`}>
                        <i className={`bi ${card.icon}`} />
                      </div>
                      <h2 className="small fw-bold mt-2 mb-0 bb-card-title">{card.title}</h2>
                      <p className="text-secondary mb-2" style={{ fontSize: '0.76rem' }}>
                        {card.subtitle}
                      </p>
                    </div>
                    <span className={`bb-accent-bar ${card.accent ? 'bb-bg-accent' : 'bb-bg-primary'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bb-trust-strip px-4 py-3 mt-4">
          <div className="row g-3 align-items-center text-center text-md-start">
            <div className="col-md-5 d-flex align-items-center justify-content-center justify-content-md-start gap-2">
              <i className="bi bi-patch-check-fill fs-5 bb-text-primary" />
              <div>
                <div className="fw-semibold small bb-card-title">Trusted by growing businesses</div>
                <div className="text-secondary" style={{ fontSize: '0.74rem' }}>
                  3 regional offices across Maharashtra
                </div>
              </div>
            </div>
            <div className="col-4 col-md-2 text-center bb-stat-divider bb-stat-divider-first">
              <div className="fw-bold font-monospace fs-5 bb-text-primary-dark">99.9%</div>
              <div className="text-secondary" style={{ fontSize: '0.75rem' }}>
                Uptime SLA
              </div>
            </div>
            <div className="col-4 col-md-2 text-center bb-stat-divider">
              <div className="fw-bold font-monospace fs-5 bb-text-accent">24/7</div>
              <div className="text-secondary" style={{ fontSize: '0.75rem' }}>
                NOC Support
              </div>
            </div>
            <div className="col-4 col-md-3 text-center bb-stat-divider">
              <div className="fw-bold font-monospace fs-5 bb-card-title">100+</div>
              <div className="text-secondary" style={{ fontSize: '0.75rem' }}>
                Deployments
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

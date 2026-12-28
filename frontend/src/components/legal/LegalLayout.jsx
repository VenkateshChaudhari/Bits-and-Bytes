import { SITE_DATA } from '../../data/siteData';

export default function LegalLayout({ title, lastUpdated, children }) {
  return (
    <div className="bb-legal-body min-vh-100 d-flex flex-column">
      <nav className="navbar navbar-expand-lg sticky-top bb-navbar py-2 py-lg-3">
        <div className="container-xl">
          <a className="navbar-brand d-flex align-items-center gap-2" href="./index.html">
            <img className="bb-logo-box object-fit-contain" src="/image/logo.png" alt="Bits and Bytes Logo" />
            <span className="lh-1">
              <span className="d-block fw-bold fs-6 bb-brand-title">{SITE_DATA.brand.shortName}</span>
              <span className="d-block text-secondary text-uppercase" style={{ fontSize: '0.65rem' }}>
                {SITE_DATA.brand.subName}
              </span>
            </span>
          </a>

          <a href="./index.html" className="btn btn-sm btn-bb-outline rounded-pill px-3">
            <i className="bi bi-arrow-left me-1" /> Back to home
          </a>
        </div>
      </nav>

      <main className="container-xl py-4 py-lg-5 flex-grow-1">
        <div className="mx-auto" style={{ maxWidth: '960px' }}>
          <div className="bb-hub-shell bb-contact-shell mb-4">
            <div className="bb-contact-sidebar p-4 p-lg-5">
              <div className="bb-contact-eyebrow mb-2">
                <span className="bb-contact-dot" /> LEGAL &amp; COMPLIANCE
              </div>
              <h1 className="display-6 fw-bold text-white mb-2">{title}</h1>
              <div className="d-flex flex-wrap gap-2 small mt-3">
                <span className="badge rounded-pill bg-white text-dark px-3 py-2">
                  Last updated: {lastUpdated}
                </span>
                <span className="badge rounded-pill border border-white border-opacity-25 text-white px-3 py-2">
                  {SITE_DATA.brand.location}
                </span>
              </div>
            </div>
          </div>

          <div className="bb-card p-4 p-lg-5 vstack gap-4">{children}</div>
        </div>
      </main>

      <footer className="bb-footer border-top py-4 small text-secondary text-center">
        <div className="container-xl">© 2026 {SITE_DATA.brand.name}</div>
      </footer>
    </div>
  );
}

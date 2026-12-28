import { SERVICE_OPTIONS, SITE_DATA } from '../data/siteData';

export default function Footer({ onOpenFormTab, onSelectService, onSelectCity }) {
  return (
    <footer className="bb-footer border-top pt-5 pb-4 small text-secondary">
      <div className="container-xl">
        <div className="row g-4">
          <div className="col-md-3">
            <div className="d-flex align-items-center gap-2 mb-3">
              <img
                className="bb-logo-box object-fit-contain"
                style={{ width: '40px', height: '40px' }}
                src="/image/logo.png"
                alt="Bits and Bytes Logo"
              />
              <div className="fw-bold bb-card-title lh-sm">{SITE_DATA.brand.name}</div>
            </div>
            <p className="mb-3 lh-base">
              Premier technology partner specializing in managed IT, cyber defense, cloud migration,
              and agile software development.
            </p>
            <a
              href="#contact"
              className="btn btn-sm btn-bb-primary rounded-pill px-3"
              onClick={() => onOpenFormTab('contact')}
            >
              Get a Quote <i className="bi bi-arrow-right ms-1" />
            </a>
          </div>

          <div className="col-6 col-md-3">
            <div className="fw-bold bb-card-title mb-2">Services</div>
            <ul id="footerServicesList" className="list-unstyled vstack gap-1 mb-0">
              {SERVICE_OPTIONS.slice(0, -2).map((title) => (
                <li key={title}>
                  <a
                    className="bb-footer-link"
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectService(title);
                    }}
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-md-2">
            <div className="fw-bold bb-card-title mb-2">Company</div>
            <ul className="list-unstyled vstack gap-1 mb-0">
              <li><a className="bb-footer-link" href="#home">Home</a></li>
              <li><a className="bb-footer-link" href="#about">About</a></li>
              <li><a className="bb-footer-link" href="#team">Team</a></li>
              <li><a className="bb-footer-link" href="#work">Projects</a></li>
              <li><a className="bb-footer-link" href="#process">Process</a></li>
              <li>
                <a className="bb-footer-link" href="#careers" onClick={() => onOpenFormTab('careers')}>
                  Careers
                </a>
              </li>
              <li>
                <a className="bb-footer-link" href="#contact" onClick={() => onOpenFormTab('contact')}>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-4 vstack gap-3">
            <div id="footerOfficesList" className="vstack gap-2">
              <div className="fw-bold bb-card-title">Reach us</div>
              {SITE_DATA.offices.map((office) => (
                <div key={office.city}>
                  <div className="fw-semibold bb-card-title">{office.city}</div>
                  <div className="lh-sm">{office.address}</div>
                </div>
              ))}
            </div>
            <div className="border-top pt-2">
              <div>
                <a className="bb-footer-link" href={`tel:${SITE_DATA.brand.phone.replace(/\s+/g, '')}`}>
                  <i className="bi bi-telephone me-1" />
                  {SITE_DATA.brand.phone}
                </a>
              </div>
              <div>
                <a className="bb-footer-link" href={`mailto:${SITE_DATA.brand.email}`}>
                  <i className="bi bi-envelope me-1" />
                  {SITE_DATA.brand.email}
                </a>
              </div>
              <div>
                <i className="bi bi-clock me-1" />
                {SITE_DATA.brand.hours}
              </div>
            </div>
          </div>
        </div>

        <div className="border-top mt-4 pt-3 d-flex flex-wrap align-items-center gap-2">
          <span className="fw-semibold bb-card-title">Areas We Serve:</span>
          {SITE_DATA.areasWeServe.map((area, idx) => (
            <span key={area} className="d-inline-flex align-items-center gap-2">
              {idx > 0 && <span>·</span>}
              <a
                className="bb-footer-link"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCity(area);
                }}
              >
                IT Services in {area}
              </a>
            </span>
          ))}
        </div>

        <div className="border-top mt-3 pt-3 d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
          <div>© 2026 {SITE_DATA.brand.name}</div>
          <div className="d-flex flex-wrap gap-3">
            <a className="bb-footer-link" href="#about">About</a>
            <a className="bb-footer-link" href="#services">Services</a>
            <a className="bb-footer-link" href="#contact">Contact</a>
            <a className="bb-footer-link" href="./privacy-policy.html">Privacy Policy</a>
            <a className="bb-footer-link" href="./terms.html">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

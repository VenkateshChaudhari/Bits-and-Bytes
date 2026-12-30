import { forwardRef } from 'react';
import { NAV_LINKS, SITE_DATA } from '../../data/siteData';

const MobileNav = forwardRef(function MobileNav({ onQuoteClick }, ref) {
  const handleLinkClick = (e, href) => {
    e.preventDefault();

    const el = ref?.current;
    const instance =
      el && window.bootstrap?.Offcanvas
        ? window.bootstrap.Offcanvas.getOrCreateInstance(el)
        : null;

    const target = document.querySelector(href);
    const scrollToTarget = () => {
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (instance && el) {
      el.addEventListener('hidden.bs.offcanvas', scrollToTarget, { once: true });
      instance.hide();
    } else {
      scrollToTarget();
    }
  };

  const handleQuote = (e) => {
    e.preventDefault();

    const el = ref?.current;
    const instance =
      el && window.bootstrap?.Offcanvas
        ? window.bootstrap.Offcanvas.getOrCreateInstance(el)
        : null;

    const finish = () => {
      onQuoteClick();
      const target = document.getElementById('contact');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    };

    if (instance && el) {
      el.addEventListener('hidden.bs.offcanvas', finish, { once: true });
      instance.hide();
    } else {
      finish();
    }
  };

  return (
    <div
      ref={ref}
      className="offcanvas offcanvas-end"
      tabIndex={-1}
      id="mobileNav"
      aria-labelledby="mobileNavLabel"
    >
      <div className="offcanvas-header border-bottom">
        <div className="d-flex align-items-center gap-2">
          <img
            className="bb-logo-box object-fit-contain"
            style={{ width: '36px', height: '36px' }}
            src="/image/logo.png"
            alt="Logo"
          />
          <h5 className="offcanvas-title fw-bold fs-6 mb-0" id="mobileNavLabel">
            {SITE_DATA.brand.shortName}
          </h5>
        </div>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        />
      </div>

      <div className="offcanvas-body d-flex flex-column justify-content-between">
        <div>
          <div className="list-group list-group-flush">
            <a
              className="list-group-item list-group-item-action fw-medium"
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
            >
              Home
            </a>
            <a
              className="list-group-item list-group-item-action fw-medium"
              href="#services"
              onClick={(e) => handleLinkClick(e, '#services')}
            >
              Services
            </a>
            {NAV_LINKS.slice(1).map((item) => (
              <a
                key={item.href}
                className="list-group-item list-group-item-action fw-medium"
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-4 pt-3 border-top small text-secondary vstack gap-2">
            <div>
              <i className="bi bi-telephone-fill me-2 bb-text-primary" />
              {SITE_DATA.brand.phone}
            </div>
            <div>
              <i className="bi bi-envelope-fill me-2 bb-text-primary" />
              {SITE_DATA.brand.email}
            </div>
            <div>
              <i className="bi bi-clock-fill me-2 bb-text-accent" />
              {SITE_DATA.brand.hours}
            </div>
          </div>
        </div>

        <a
          className="btn btn-bb-primary rounded-pill mt-4 w-100"
          href="#contact"
          onClick={handleQuote}
        >
          Get a Quote <i className="bi bi-arrow-right ms-1" />
        </a>
      </div>
    </div>
  );
});

export default MobileNav;
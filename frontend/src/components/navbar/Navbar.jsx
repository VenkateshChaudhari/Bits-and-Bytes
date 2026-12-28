import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS, SITE_DATA } from '../../data/siteData';
import ServicesMegaMenu from './ServicesMegaMenu';
import MobileNav from './MobileNav';

export default function Navbar({ onOpenFormTab, onSelectService, onSelectCity }) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const megaRef = useRef(null);
  const triggerRef = useRef(null);
  const offcanvasRef = useRef(null);

  const hideOffcanvas = () => {
    const el = offcanvasRef.current;
    const instance =
      el && window.bootstrap?.Offcanvas ? window.bootstrap.Offcanvas.getInstance(el) : null;
    if (instance) instance.hide();
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        megaRef.current &&
        !megaRef.current.contains(e.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target)
      ) {
        setMegaOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMegaOpen(false);
    };

    document.addEventListener('click', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const sections = document.querySelectorAll('section[id]');
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.getAttribute('id'));
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleAction = (cb) => {
    setMegaOpen(false);
    hideOffcanvas();
    cb();
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg sticky-top bb-navbar py-2 py-lg-3">
        <div className="container-xl">
          <a className="navbar-brand d-flex align-items-center gap-2" href="#home">
            <img className="bb-logo-box object-fit-contain" src="/image/logo.png" alt="Bits and Bytes Logo" />
            <span className="lh-1">
              <span className="d-block fw-bold fs-6 bb-brand-title">{SITE_DATA.brand.shortName}</span>
              <span className="d-block text-secondary text-uppercase" style={{ fontSize: '0.65rem' }}>
                {SITE_DATA.brand.subName}
              </span>
            </span>
          </a>

          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#mobileNav"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse justify-content-end">
            <ul className="navbar-nav align-items-lg-center gap-lg-2 gap-xl-3 small">
              <li className="nav-item">
                <a className={`nav-link ${activeId === 'home' ? 'active' : ''}`} href="#home">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <button
                  ref={triggerRef}
                  id="servicesToggleBtn"
                  type="button"
                  className="nav-link btn btn-link text-decoration-none d-inline-flex align-items-center gap-1"
                  aria-expanded={megaOpen}
                  aria-controls="servicesMegaMenu"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMegaOpen((prev) => !prev);
                  }}
                >
                  Services <i className="bi bi-chevron-down" />
                </button>
              </li>
              {NAV_LINKS.slice(1).map((item) => (
                <li key={item.href} className="nav-item">
                  <a
                    className={`nav-link ${activeId === item.href.slice(1) ? 'active' : ''}`}
                    href={item.href}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="nav-item ms-lg-1">
                <a
                  className="btn btn-bb-primary rounded-pill px-3"
                  href="#contact"
                  onClick={() => handleAction(() => onOpenFormTab('contact'))}
                >
                  Get a Quote <i className="bi bi-arrow-right ms-1" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <ServicesMegaMenu
        ref={megaRef}
        open={megaOpen}
        onSelectService={(title) => handleAction(() => onSelectService(title))}
        onSelectCity={(city) => handleAction(() => onSelectCity(city))}
        onClose={() => setMegaOpen(false)}
      />

      <MobileNav
        ref={offcanvasRef}
        onQuoteClick={() => handleAction(() => onOpenFormTab('contact'))}
      />
    </>
  );
}

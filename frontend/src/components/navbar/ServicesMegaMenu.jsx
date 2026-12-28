import { forwardRef } from 'react';
import { SITE_DATA } from '../../data/siteData';

const ServicesMegaMenu = forwardRef(function ServicesMegaMenu(
  { open, onSelectService, onSelectCity, onClose },
  ref
) {
  return (
    <div
      ref={ref}
      id="servicesMegaMenu"
      className={`bb-megamenu ${open ? 'show' : ''}`}
      role="dialog"
      aria-label="Services Menu"
    >
      <div className="row g-3">
        {SITE_DATA.serviceCatalog.map((group) => {
          const isAccent = group.track === 'amber';
          const borderColor = isAccent ? 'var(--bb-accent)' : 'var(--bb-primary)';
          const colorClass = isAccent ? 'bb-text-accent' : 'bb-text-primary';

          return (
            <div key={group.category} className="col-md-4">
              <div
                className={`bb-mega-col-title ${colorClass}`}
                style={{ borderLeft: `2px solid ${borderColor}` }}
              >
                {group.category}
              </div>
              {group.items.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  className="bb-mega-item"
                  onClick={() => onSelectService(item.title)}
                >
                  <div className="fw-semibold small bb-card-title">{item.title}</div>
                  <div className="text-secondary" style={{ fontSize: '0.74rem' }}>
                    {item.desc}
                  </div>
                </button>
              ))}
            </div>
          );
        })}
      </div>

      <div className="border-top mt-3 pt-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div className="d-flex flex-wrap align-items-center gap-2">
          <span className="font-monospace text-secondary fw-bold me-1" style={{ fontSize: '0.68rem' }}>
            AREAS WE SERVE:
          </span>
          {SITE_DATA.areasWeServe.map((area) => (
            <button
              key={area}
              type="button"
              className="badge rounded-pill border bg-light text-dark fw-medium px-3 py-1"
              onClick={() => onSelectCity(area)}
            >
              {area}
            </button>
          ))}
        </div>
        <a
          href="#services"
          className="small fw-semibold text-decoration-none bb-text-primary"
          onClick={onClose}
        >
          View all services <i className="bi bi-arrow-right" />
        </a>
      </div>
    </div>
  );
});

export default ServicesMegaMenu;

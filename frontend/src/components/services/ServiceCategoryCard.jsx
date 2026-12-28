import { SITE_DATA } from '../../data/siteData';

export default function ServiceCategoryCard({ group, colClass, itemColClass, onSelectService }) {
  const isAccent = group.track === 'amber';
  const borderColor = isAccent ? 'var(--bb-accent)' : 'var(--bb-primary)';
  const colorClass = isAccent ? 'bb-text-accent' : 'bb-text-primary';
  const iconClass = isAccent ? 'bb-icon-accent' : 'bb-icon-primary';
  const rowAccentClass = isAccent ? 'bb-service-row-accent' : '';

  return (
    <div className={colClass}>
      <div className="bb-card h-100 p-4 d-flex flex-column justify-content-between">
        <div>
          <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
            <div
              className={`bb-mega-col-title mb-0 ${colorClass}`}
              style={{ borderLeft: `3px solid ${borderColor}` }}
            >
              {group.category}
            </div>
            <span className="badge rounded-pill bg-light text-dark border fw-normal">
              {group.items.length} services
            </span>
          </div>
          <p className="text-secondary small mb-3">{group.summary || ''}</p>
          <div className="row g-2">
            {group.items.map((item) => (
              <div key={item.title} className={itemColClass}>
                <button
                  type="button"
                  className={`w-100 h-100 text-start p-2 rounded-3 border-0 bg-transparent d-flex align-items-start gap-3 bb-service-row ${rowAccentClass}`}
                  onClick={() => onSelectService(item.title)}
                >
                  <span className={`bb-icon-wrap ${iconClass} flex-shrink-0`}>
                    <i className={`bi ${item.icon}`} />
                  </span>
                  <span className="flex-grow-1">
                    <span className="d-flex justify-content-between align-items-center gap-2">
                      <span className="fw-bold small bb-card-title">{item.title}</span>
                      <span
                        className="badge rounded-pill bg-light text-dark border fw-normal"
                        style={{ fontSize: '0.68rem' }}
                      >
                        {item.tag}
                      </span>
                    </span>
                    <span className="d-flex justify-content-between align-items-center gap-2 mt-1">
                      <span className="text-secondary" style={{ fontSize: '0.78rem' }}>
                        {item.desc}
                      </span>
                      <i className={`bi bi-arrow-right-short fs-5 flex-shrink-0 bb-service-arrow ${colorClass}`} />
                    </span>
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="border-top mt-3 pt-3 d-flex flex-wrap gap-1">
          {SITE_DATA.areasWeServe.map((area) => (
            <span
              key={area}
              className="badge rounded-pill bg-light text-dark border fw-normal"
              style={{ fontSize: '0.7rem' }}
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

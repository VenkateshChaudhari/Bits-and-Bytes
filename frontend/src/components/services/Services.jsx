import { useState } from 'react';
import { SITE_DATA } from '../../data/siteData';
import ServiceCategoryCard from './ServiceCategoryCard';

const FILTERS = [
  { key: 'all', label: 'All (11 Services)' },
  { key: 'teal', label: 'Infra & Intelligence' },
  { key: 'amber', label: 'Dev & Advisory' },
];

export default function Services({ onSelectService }) {
  const [filter, setFilter] = useState('all');

  const groups =
    filter === 'all'
      ? SITE_DATA.serviceCatalog
      : SITE_DATA.serviceCatalog.filter((g) => g.track === filter);

  const colClass =
    groups.length === 1 ? 'col-12' : groups.length === 2 ? 'col-lg-6' : 'col-lg-4';
  const itemColClass = groups.length === 1 ? 'col-md-6' : 'col-12';

  return (
    <section id="services" className="py-5">
      <div className="container-xl py-3">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-4">
          <div>
            <div className="bb-eyebrow bb-text-primary">
              <i className="bi bi-grid-1x2-fill" /> Services
            </div>
            <h2 className="h2 fw-bold mt-1 mb-1">Infrastructure, Development &amp; Intelligence</h2>
            <p className="text-secondary small mb-0">
              Click any service below to jump straight to our assessment form with that service pre-selected.
            </p>
          </div>
          <div className="btn-group flex-wrap" role="group" aria-label="Service track filter">
            {FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`btn btn-sm btn-outline-secondary bb-filter-btn ${filter === item.key ? 'active' : ''}`}
                onClick={() => setFilter(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div id="servicesGrid" className="row g-4">
          {groups.map((group) => (
            <ServiceCategoryCard
              key={group.category}
              group={group}
              colClass={colClass}
              itemColClass={itemColClass}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

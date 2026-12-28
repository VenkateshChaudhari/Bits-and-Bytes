import { useState } from 'react';
import { SITE_DATA } from '../data/siteData';

export default function Team({ onOpenFormTab }) {
  const [imgError, setImgError] = useState(false);
  const lead = SITE_DATA.leadership;

  return (
    <section id="team" className="py-5">
      <div className="container-xl py-3">
        <div className="mb-4">
          <div className="bb-eyebrow bb-text-primary">
            <i className="bi bi-people-fill" /> Leadership &amp; Team
          </div>
          <h2 className="h2 fw-bold mt-1 mb-1">The people behind your uptime.</h2>
          <p className="text-secondary small mb-0">{lead.subtitle}</p>
        </div>

        <div id="teamGrid">
          <div className="bb-leader-card p-4 p-lg-5">
            <div className="row g-4 g-lg-5 align-items-center">
              <div className="col-md-5 col-lg-4">
                <div className="position-relative">
                  {imgError ? (
                    <div
                      className="bb-avatar bb-avatar-teal w-100"
                      style={{ height: '340px', fontSize: '3rem' }}
                    >
                      {lead.initials || 'MD'}
                    </div>
                  ) : (
                    <img
                      src={lead.photo}
                      alt={lead.name}
                      className="bb-leader-photo w-100 object-fit-cover"
                      onError={() => setImgError(true)}
                    />
                  )}
                </div>
              </div>

              <div className="col-md-7 col-lg-8">
                <div
                  className="small fw-bold text-uppercase bb-text-primary mb-2"
                  style={{ letterSpacing: '0.12em', fontSize: '0.74rem' }}
                >
                  {lead.roleLabel}
                </div>
                <h3 className="display-6 fw-bold bb-card-title mb-3 lh-sm">{lead.name}</h3>
                <blockquote className="text-secondary fst-italic mb-4 lh-lg" style={{ maxWidth: '58ch' }}>
                  “{lead.quote}”
                </blockquote>

                <div className="row g-3 mb-4" style={{ maxWidth: '540px' }}>
                  {lead.stats.map((stat) => (
                    <div key={stat.label} className="col-4">
                      <div className="bb-leader-stat p-3 h-100">
                        <div className="fw-bold font-monospace fs-4 bb-card-title">{stat.value}</div>
                        <div className="text-secondary" style={{ fontSize: '0.75rem' }}>
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="d-flex flex-wrap gap-2">
                  <a
                    href={lead.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bb-leader-action"
                    aria-label="LinkedIn"
                  >
                    <i className="bi bi-linkedin" />
                  </a>
                  <a href={`mailto:${lead.email}`} className="bb-leader-action" aria-label="Email">
                    <i className="bi bi-envelope" />
                  </a>
                  <a
                    href={lead.profileHref || '#contact'}
                    className="bb-leader-action"
                    aria-label="Contact"
                    onClick={() => onOpenFormTab('contact')}
                  >
                    <i className="bi bi-arrow-right" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

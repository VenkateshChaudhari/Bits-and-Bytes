import { SITE_DATA } from '../../data/siteData';

const HIGHLIGHTS = [
  { icon: 'bi-clock', text: 'Response within 48 hours' },
  { icon: 'bi-shield-lock', text: 'Your data is secure and confidential' },
  { icon: 'bi-check2-circle', text: 'Equal opportunity employer' },
];

export default function ApplicationSidebar() {
  return (
    <div className="col-lg-5 bb-careers-sidebar p-4 p-lg-5 d-flex flex-column justify-content-between">
      <div>
        <div className="bb-careers-eyebrow mb-3">
          <span className="bb-careers-dot" /> CAREERS
        </div>
        <h2 className="display-6 fw-bold text-white lh-sm mb-1">Ready to</h2>
        <h3 className="display-6 fw-bold bb-careers-accent mb-3">Join Us?</h3>
        <p className="small text-white-80 mb-4 lh-base">
          Fill out the form and attach your resume. We will get back to you within 2 business days.
        </p>

        <div className="vstack gap-3 mb-4">
          {HIGHLIGHTS.map((item) => (
            <div key={item.text} className="bb-careers-perk">
              <span className="bb-careers-perk-icon">
                <i className={`bi ${item.icon}`} />
              </span>
              <span className="small fw-semibold text-white">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-2">
        <a
          href={`mailto:${SITE_DATA.brand.email}`}
          className="text-white fw-semibold small text-decoration-underline"
        >
          <i className="bi bi-envelope me-2" />
          {SITE_DATA.brand.email}
        </a>
      </div>
    </div>
  );
}

import { SITE_DATA } from '../../data/siteData';

export default function ContactSidebar({ onCityChange }) {
  return (
    <div className="col-lg-5 bb-contact-sidebar p-4 p-lg-5 d-flex flex-column justify-content-between">
      <div>
        <div className="bb-contact-eyebrow mb-3">
          <span className="bb-contact-dot" /> CONTACT
        </div>
        <h2 className="display-6 fw-bold text-white lh-sm mb-2">Tell Us What You Need.</h2>
        <h3 className="h3 fw-bold bb-contact-accent mb-3">We’ll Handle the Rest.</h3>
        <p className="small text-white-80 mb-4 lh-base">
          Share a few details and an engineer will reply within one business day.
        </p>

        <div className="vstack gap-3 small">
          <div>
            <div className="bb-contact-label">CHHATRAPATI SAMBHAJINAGAR OFFICE</div>
            <div className="text-white-90 lh-sm">
              Shop No. 111, First Floor, BIZ SQUARE, Near Kamalnayan Bajaj Hospital, Gut No.58, Beed Bypass Road, Chhatrapati Sambhajinagar, Maharashtra 431010, India
            </div>
          </div>
          <div>
            <div className="bb-contact-label">PUNE &amp; PCMC BRANCH</div>
            <div className="text-white-90 lh-sm">
              F-Wing, Goyal Garima, Keshav Nagar, Chinchwad Gaon, Pune, Maharashtra 411033, India
            </div>
          </div>
          <div>
            <div className="bb-contact-label">PHONE</div>
            <a
              className="text-white text-decoration-none fw-medium"
              href={`tel:${SITE_DATA.brand.phone.replace(/\s+/g, '')}`}
            >
              {SITE_DATA.brand.phone}
            </a>
          </div>
          <div>
            <div className="bb-contact-label">EMAIL</div>
            <a
              className="text-white text-decoration-none fw-medium"
              href={`mailto:${SITE_DATA.brand.email}`}
            >
              {SITE_DATA.brand.email}
            </a>
          </div>
          <div>
            <div className="bb-contact-label">HOURS</div>
            <div className="text-white-90">{SITE_DATA.brand.hours}</div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-top border-white border-opacity-15">
        <div className="bb-contact-label mb-2">AREAS WE SERVE</div>
        <div id="contactAreasBadges" className="d-flex flex-wrap gap-2">
          {SITE_DATA.areasWeServe.map((area) => (
            <button
              key={area}
              type="button"
              className="badge rounded-pill border bg-light text-dark fw-medium px-3 py-2"
              onClick={() => onCityChange(area)}
            >
              {area}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { CITY_OPTIONS, SERVICE_OPTIONS } from '../../data/siteData';
import { submitQuote } from '../../utils/api';
import ContactSidebar from './ContactSidebar';

const INITIAL_FORM = {
  full_name: '',
  company: '',
  email: '',
  phone: '',
  message: '',
  website: '',
};

export default function ContactForm({
  selectedService,
  onServiceChange,
  selectedCity,
  onCityChange,
  onAlert,
  onClearAlert,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    onClearAlert();
    setSubmitting(true);

    try {
      const { status, data } = await submitQuote({
        full_name: form.full_name.trim(),
        company: form.company.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        service_interested: selectedService || 'General Inquiry',
        preferred_city: selectedCity,
        message: form.message.trim(),
        website: form.website.trim(),
      });

      if (status === 201) {
        const refText = data.id ? ` (Ref #${data.id})` : '';
        onAlert({
          variant: 'success',
          title: `Inquiry sent${refText}`,
          message: data.message || 'Thank you! Our team will get back to you shortly.',
        });
        setForm(INITIAL_FORM);
        onServiceChange(SERVICE_OPTIONS[0]);
        onCityChange(CITY_OPTIONS[0]);
      } else {
        onAlert({
          variant: 'danger',
          title: 'Could not send inquiry',
          message: data.error || 'Please check your details and try again.',
        });
      }
    } catch (err) {
      console.error('Quote submission failed:', err);
      onAlert({
        variant: 'danger',
        title: 'Connection error',
        message: 'Unable to reach the server right now. Please try again shortly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="contactPanel" className="bb-hub-shell bb-contact-shell">
      <div className="row g-0">
        <ContactSidebar onCityChange={onCityChange} />

        <div className="col-lg-7 bb-contact-pane p-4 p-lg-5">
          <form id="inquiryForm" className="row g-3" noValidate onSubmit={handleSubmit}>
            <div className="col-sm-6">
              <label className="form-label small fw-semibold" htmlFor="clientName">
                Full name <span className="text-danger">*</span>
              </label>
              <input id="clientName" name="full_name" type="text" className="form-control bb-contact-input" placeholder="Priya Sharma" required value={form.full_name} onChange={handleChange} />
            </div>

            <div className="col-sm-6">
              <label className="form-label small fw-semibold" htmlFor="clientCompany">Company</label>
              <input id="clientCompany" name="company" type="text" className="form-control bb-contact-input" placeholder="Northfield Logistics" value={form.company} onChange={handleChange} />
            </div>

            <div className="col-sm-6">
              <label className="form-label small fw-semibold" htmlFor="clientEmail">
                Work email <span className="text-danger">*</span>
              </label>
              <input id="clientEmail" name="email" type="email" className="form-control bb-contact-input" placeholder="priya@northfield.example" required value={form.email} onChange={handleChange} />
            </div>

            <div className="col-sm-6">
              <label className="form-label small fw-semibold" htmlFor="clientPhone">Phone</label>
              <input id="clientPhone" name="phone" type="tel" className="form-control bb-contact-input" placeholder="+00 00000 00000" value={form.phone} onChange={handleChange} />
            </div>

            <div className="col-sm-6">
              <label className="form-label small fw-semibold" htmlFor="serviceFocus">Service interested in</label>
              <select id="serviceFocus" name="service_interested" className="form-select bb-contact-input" value={selectedService} onChange={(e) => onServiceChange(e.target.value)}>
                {SERVICE_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>

            <div className="col-sm-6">
              <label className="form-label small fw-semibold" htmlFor="preferredCity">Preferred office / city</label>
              <select id="preferredCity" name="preferred_city" className="form-select bb-contact-input" value={selectedCity} onChange={(e) => onCityChange(e.target.value)}>
                {CITY_OPTIONS.map((city) => <option key={city} value={city}>{city}</option>)}
              </select>
            </div>

            <div className="col-12">
              <label className="form-label small fw-semibold" htmlFor="clientNotes">What are you planning?</label>
              <textarea id="clientNotes" name="message" rows={4} className="form-control bb-contact-input" placeholder="Two sites, 60 users, ageing file server, want a backup plan." value={form.message} onChange={handleChange} />
            </div>

            <div className="bb-honeypot" aria-hidden="true">
              <label htmlFor="inquiryWebsite">Website</label>
              <input id="inquiryWebsite" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
            </div>

            <div className="col-12 d-flex flex-wrap align-items-center gap-3 pt-1">
              <button type="submit" className="btn bb-contact-submit rounded-pill px-4 py-2" disabled={submitting}>
                {submitting ? 'Sending...' : (<>Send message <i className="bi bi-arrow-right ms-1" /></>)}
              </button>
              <span className="text-secondary small">
                <i className="bi bi-shield-check me-1 bb-contact-accent-text" />
                No spam. Direct engineering response.
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

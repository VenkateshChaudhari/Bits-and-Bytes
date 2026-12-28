import { useEffect, useRef } from 'react';
import ContactForm from './ContactForm';
import ApplicationForm from './ApplicationForm';

export default function ContactHub({
  activeTab,
  onTabChange,
  selectedService,
  onServiceChange,
  selectedCity,
  onCityChange,
  selectedRole,
  onRoleChange,
  bio,
  onBioChange,
  alert,
  onAlert,
  onClearAlert,
}) {
  const alertRef = useRef(null);

  useEffect(() => {
    if (alert && alertRef.current) {
      alertRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [alert]);

  return (
    <section id="contact" className="py-5">
      <div className="container-xl py-3">
        <div className="mb-4">
          <div className="bb-hub-tabs" role="tablist" aria-label="Contact or Careers Application">
            <button
              type="button"
              id="tabContactBtn"
              className={`bb-hub-tab bb-tab-contact ${activeTab === 'contact' ? 'active' : ''}`}
              role="tab"
              aria-selected={activeTab === 'contact'}
              onClick={() => onTabChange('contact')}
            >
              <i className="bi bi-chat-dots-fill me-1" /> Contact Form
            </button>
            <button
              type="button"
              id="tabCareersBtn"
              className={`bb-hub-tab bb-tab-careers ${activeTab === 'careers' ? 'active' : ''}`}
              role="tab"
              aria-selected={activeTab === 'careers'}
              onClick={() => onTabChange('careers')}
            >
              <i className="bi bi-briefcase-fill me-1" /> Application Form
            </button>
          </div>
        </div>

        {alert && (
          <div
            ref={alertRef}
            id="formAlert"
            className={`alert alert-${alert.variant} rounded-3 mb-4`}
            role="alert"
          >
            <div className="fw-bold mb-1">
              <i
                className={`bi ${
                  alert.variant === 'danger'
                    ? 'bi-exclamation-triangle-fill'
                    : 'bi-check-circle-fill'
                } me-1`}
              />
              {alert.title}
            </div>
            <div className="small">{alert.message}</div>
          </div>
        )}

        {activeTab === 'contact' ? (
          <ContactForm
            selectedService={selectedService}
            onServiceChange={onServiceChange}
            selectedCity={selectedCity}
            onCityChange={onCityChange}
            onAlert={onAlert}
            onClearAlert={onClearAlert}
          />
        ) : (
          <ApplicationForm
            selectedRole={selectedRole}
            onRoleChange={onRoleChange}
            bio={bio}
            onBioChange={onBioChange}
            onAlert={onAlert}
            onClearAlert={onClearAlert}
          />
        )}
      </div>
    </section>
  );
}

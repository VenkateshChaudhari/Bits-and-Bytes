import { useRef, useState } from 'react';
import { ROLE_OPTIONS } from '../../data/siteData';
import { submitApplication, validateResumeFile } from '../../utils/api';
import ApplicationSidebar from './ApplicationSidebar';
import ResumeDropzone from './ResumeDropzone';

const INITIAL_FORM = {
  full_name: '',
  email: '',
  phone: '',
  website: '',
};

export default function ApplicationForm({
  selectedRole,
  onRoleChange,
  bio,
  onBioChange,
  onAlert,
  onClearAlert,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [resumeFile, setResumeFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    onClearAlert();

    const fileError = validateResumeFile(resumeFile);
    if (fileError) {
      onAlert({ variant: 'danger', ...fileError });
      return;
    }

    const formData = new FormData();
    formData.append('full_name', form.full_name.trim());
    formData.append('email', form.email.trim());
    formData.append('phone', form.phone.trim());
    formData.append('position', selectedRole.trim());
    formData.append('bio', bio.trim());
    formData.append('website', form.website.trim());
    formData.append('resume', resumeFile);

    setSubmitting(true);

    try {
      const { status, data } = await submitApplication(formData);

      if (status === 201) {
        const refText = data.id ? ` (Ref #${data.id})` : '';
        onAlert({
          variant: 'success',
          title: `Application submitted${refText}`,
          message: data.message || 'Thank you! Our team will review your application shortly.',
        });
        setForm(INITIAL_FORM);
        onRoleChange('');
        onBioChange('');
        setResumeFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      } else {
        onAlert({
          variant: 'danger',
          title: 'Could not submit application',
          message: data.error || 'Please check your details and try again.',
        });
      }
    } catch (err) {
      console.error('Application submission failed:', err);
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
    <div id="careersPanel" className="bb-hub-shell bb-careers-shell">
      <div className="row g-0">
        <ApplicationSidebar />

        <div className="col-lg-7 bb-careers-pane p-4 p-lg-5">
          <div className="d-flex justify-content-between align-items-baseline mb-4">
            <h3 className="h4 fw-bold mb-0">Application Form</h3>
            <span className="small text-secondary">* Required</span>
          </div>

          <form id="applicationForm" className="row g-3" noValidate onSubmit={handleSubmit}>
            <div className="col-sm-6">
              <label className="form-label small fw-semibold" htmlFor="applicantName">
                Full name <span className="text-danger">*</span>
              </label>
              <input id="applicantName" name="full_name" type="text" className="form-control bb-careers-input" placeholder="Your full name" required value={form.full_name} onChange={handleChange} />
            </div>

            <div className="col-sm-6">
              <label className="form-label small fw-semibold" htmlFor="applicantEmail">
                Email <span className="text-danger">*</span>
              </label>
              <input id="applicantEmail" name="email" type="email" className="form-control bb-careers-input" placeholder="you@example.com" required value={form.email} onChange={handleChange} />
            </div>

            <div className="col-sm-6">
              <label className="form-label small fw-semibold" htmlFor="applicantPhone">Phone</label>
              <input id="applicantPhone" name="phone" type="tel" className="form-control bb-careers-input" placeholder="+91 00000 00000" value={form.phone} onChange={handleChange} />
            </div>

            <div className="col-sm-6">
              <label className="form-label small fw-semibold" htmlFor="applicantRole">
                Position applying for <span className="text-danger">*</span>
              </label>
              <select id="applicantRole" name="position" className="form-select bb-careers-input" required value={selectedRole} onChange={(e) => onRoleChange(e.target.value)}>
                <option value="">Select a role</option>
                {ROLE_OPTIONS.map((role) => (
                  <option key={role.value} value={role.value}>{role.label}</option>
                ))}
              </select>
            </div>

            <ResumeDropzone ref={fileInputRef} file={resumeFile} onFileSelect={setResumeFile} />

            <div className="col-12">
              <label className="form-label small fw-semibold" htmlFor="applicantBio">Tell us about yourself</label>
              <textarea id="applicantBio" name="bio" rows={4} className="form-control bb-careers-input" placeholder="A few lines about your experience, projects or what you would like to learn." value={bio} onChange={(e) => onBioChange(e.target.value)} />
            </div>

            <div className="bb-honeypot" aria-hidden="true">
              <label htmlFor="applicationWebsite">Website</label>
              <input id="applicationWebsite" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
            </div>

            <div className="col-12 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 pt-2">
              <span className="text-secondary" style={{ fontSize: '0.78rem' }}>
                By applying you agree that we may contact you about this application.
              </span>
              <button type="submit" className="btn bb-careers-submit rounded-pill px-4 py-2 flex-shrink-0" disabled={submitting}>
                {submitting ? 'Submitting...' : (<>Submit application <i className="bi bi-arrow-right ms-1" /></>)}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

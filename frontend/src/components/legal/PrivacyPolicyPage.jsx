import LegalLayout from './LegalLayout';

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="December 28, 2026">
      <section id="sec-1">
        <h2 className="h5 fw-bold bb-card-title mb-2">1. Who We Are</h2>
        <p className="text-secondary small lh-lg mb-3">
          Bits and Bytes Services (OPC) Pvt. Ltd. (&quot;Bits and Bytes Services&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates this website.
        </p>
        <div className="row g-3 small mb-3">
          <div className="col-md-4">
            <div className="bb-office-card p-3 h-100">
              <div className="fw-bold bb-card-title mb-1">Nashik Office (HQ)</div>
              <div className="text-secondary lh-sm">
                1st Floor, Avhoot Apt, Opp. Vihar Misal, Old Gangapur Naka Signal, Gangapur Road, Nashik, Maharashtra 422005, India.
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="bb-office-card p-3 h-100">
              <div className="fw-bold bb-card-title mb-1">Chhatrapati Sambhajinagar Office</div>
              <div className="text-secondary lh-sm">
                Shop No.111, First Floor, BIZ SQUARE, Near Kamalnayan Bajaj Hospital, Gut No.58, Beed Bypass Road, Chhatrapati Sambhaji Nagar, Maharashtra 431010, India.
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="bb-office-card p-3 h-100">
              <div className="fw-bold bb-card-title mb-1">Pune and Pimpri-Chinchwad Branch</div>
              <div className="text-secondary lh-sm">
                F-Wing, Goyal Garima, Keshav Nagar, Chinchwad Gaon, Pune, Maharashtra 411033, India.
              </div>
            </div>
          </div>
        </div>
        <div className="small text-secondary vstack gap-1">
          <div><strong className="bb-card-title">Email:</strong> <a className="bb-footer-link" href="mailto:info@bitsandbytesservices.com">info@bitsandbytesservices.com</a></div>
          <div><strong className="bb-card-title">Phone:</strong> <a className="bb-footer-link" href="tel:+919156204812">+91 9156204812</a></div>
        </div>
      </section>

      <section id="sec-2" className="border-top pt-4">
        <h2 className="h5 fw-bold bb-card-title mb-2">2. Information We Collect</h2>
        <p className="text-secondary small lh-lg mb-3">
          We collect personal and business information when you voluntarily provide it or interact with tools on this website.
        </p>
        <h3 className="h6 fw-bold bb-card-title mb-1">Enquiry and Quote Forms</h3>
        <p className="text-secondary small lh-lg mb-3">
          We may collect your full name, company or organisation name, work email address, phone number, service of interest, city or location, and enquiry message.
        </p>
        <h3 className="h6 fw-bold bb-card-title mb-1">Careers and Internship Applications</h3>
        <p className="text-secondary small lh-lg mb-3">
          We may collect your full name, email address, phone number, position applied for, application message, and uploaded resume or CV file.
        </p>
        <h3 className="h6 fw-bold bb-card-title mb-1">Technical and Server Logs</h3>
        <p className="text-secondary small lh-lg mb-0">
          Our web server and hosting infrastructure may automatically receive standard technical information such as IP address, browser type, device type, referring page, and request timestamps. IP addresses may also be processed temporarily for rate limiting and spam or abuse prevention on form endpoints.
        </p>
      </section>

      <section id="sec-3" className="border-top pt-4">
        <h2 className="h5 fw-bold bb-card-title mb-2">3. How We Use Your Information</h2>
        <ul className="text-secondary small lh-lg mb-3">
          <li>Respond to service enquiries, prepare technical assessments, and provide fixed-scope quotes.</li>
          <li>Deliver contracted IT, networking, cybersecurity, cloud, software, or training services.</li>
          <li>Review and process job or internship applications and contact candidates.</li>
          <li>Communicate regarding support requests, appointments, or project updates.</li>
          <li>Maintain website security, prevent spam or abuse, and improve website performance.</li>
        </ul>
        <p className="text-secondary small fw-semibold mb-0">
          We do not sell, rent, or trade your personal information to third parties.
        </p>
      </section>

      <section id="sec-4" className="border-top pt-4">
        <h2 className="h5 fw-bold bb-card-title mb-2">4. Third-Party Services and Data Processors</h2>
        <p className="text-secondary small lh-lg mb-0">
          To operate this website and handle enquiries, we rely on Railway (cloud hosting and PostgreSQL database storage), Resend (optional transactional email notifications sent to our team when a form is submitted), and jsDelivr CDN (for delivering Bootstrap stylesheets, scripts, and icons). These providers process data under their respective privacy policies and security controls.
        </p>
      </section>

      <section id="sec-5" className="border-top pt-4">
        <h2 className="h5 fw-bold bb-card-title mb-2">5. Cookies and Tracking Technologies</h2>
        <p className="text-secondary small lh-lg mb-0">
          This website does not use advertising cookies, third-party analytics trackers, or tracking pixels. Only standard browser functionality needed to render the site and submit forms is used. You can manage or restrict cookies and browser storage through your browser settings.
        </p>
      </section>

      <section id="sec-6" className="border-top pt-4">
        <h2 className="h5 fw-bold bb-card-title mb-2">6. Data Retention</h2>
        <ul className="text-secondary small lh-lg mb-0">
          <li><strong className="bb-card-title">Business and service enquiries:</strong> Retained for as long as needed to respond to your request, maintain client records, or comply with legal and accounting obligations.</li>
          <li><strong className="bb-card-title">Job and internship applications:</strong> Retained for up to three months for recruitment evaluation and suitable future openings, unless you request earlier deletion or a longer period is required by law.</li>
        </ul>
      </section>

      <section id="sec-7" className="border-top pt-4">
        <h2 className="h5 fw-bold bb-card-title mb-2">7. Data Security</h2>
        <p className="text-secondary small lh-lg mb-0">
          We use reasonable technical and organisational measures—including HTTPS encryption in transit, server-side input validation, rate limiting, spam filtering, and restricted database access (with no public endpoints to list submitted enquiries or applications)—to protect personal data against unauthorised access, alteration, or disclosure. No method of electronic transmission or storage is completely secure.
        </p>
      </section>

      <section id="sec-8" className="border-top pt-4">
        <h2 className="h5 fw-bold bb-card-title mb-2">8. Your Rights</h2>
        <p className="text-secondary small lh-lg mb-2">
          Subject to applicable Indian law, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023 where applicable, you may request access to, correction of, or deletion of personal information we hold about you, and withdraw consent where processing is based on consent.
        </p>
        <p className="text-secondary small lh-lg mb-0">
          To exercise these rights, email <a className="bb-footer-link fw-semibold" href="mailto:info@bitsandbytesservices.com">info@bitsandbytesservices.com</a> or call <a className="bb-footer-link fw-semibold" href="tel:+919156204812">+91 9156204812</a>.
        </p>
      </section>

      <section id="sec-9" className="border-top pt-4">
        <h2 className="h5 fw-bold bb-card-title mb-2">9. Grievance Contact</h2>
        <p className="text-secondary small lh-lg mb-1">
          For privacy concerns or grievances, contact Bits and Bytes Services (OPC) Pvt. Ltd. at{' '}
          <a className="bb-footer-link fw-semibold" href="mailto:info@bitsandbytesservices.com">info@bitsandbytesservices.com</a>{' '}
          or <a className="bb-footer-link fw-semibold" href="tel:+919156204812">+91 9156204812</a>.
        </p>
        <p className="text-secondary small lh-lg mb-0">
          <strong className="bb-card-title">Office hours:</strong> Monday to Saturday, 9:30 AM to 6:30 PM IST.
        </p>
      </section>

      <section id="sec-10" className="border-top pt-4">
        <h2 className="h5 fw-bold bb-card-title mb-2">10. Links to Other Websites</h2>
        <p className="text-secondary small lh-lg mb-0">
          This website may link to external websites. We are not responsible for the privacy practices or content of third-party websites.
        </p>
      </section>

      <section id="sec-11" className="border-top pt-4">
        <h2 className="h5 fw-bold bb-card-title mb-2">11. Changes to This Privacy Policy</h2>
        <p className="text-secondary small lh-lg mb-0">
          We may update this Privacy Policy from time to time. The updated version will be posted on this page with a revised Last Updated date.
        </p>
      </section>
    </LegalLayout>
  );
}

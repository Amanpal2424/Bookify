import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function PrivacyPolicy() {
  const effectiveDate = "August 26, 2025"; // update when needed

  return (
    <div className="container py-5">
      {/* Title */}
      <div className="text-center mb-4">
        <h1 className="fw-bold">Privacy Policy</h1>
        <p className="text-muted mb-1">Effective Date: {effectiveDate}</p>
        <p className="text-muted">
          Last Updated: {effectiveDate}
        </p>
      </div>

      {/* Intro */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <p className="mb-0">
            This Privacy Policy explains how <strong>Audiify</strong> (“we,” “us,” or “our”) collects,
            uses, shares, and protects your information when you use our event ticket booking platform (web/app),
            including browsing events, selecting seats, making payments, and contacting support.
            By using our services, you agree to the practices described here.
          </p>
        </div>
      </div>

      {/* Quick Summary */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold">What we collect</h5>
              <p className="mb-0">Account, booking, and device info; limited payment details via processors; cookies/analytics.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold">Why we collect</h5>
              <p className="mb-0">Provide and secure bookings, process payments, prevent fraud, comply with law, and improve UX.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold">Your choices</h5>
              <p className="mb-0">Access/update/delete, marketing opt-out, cookie controls, data portability (where applicable).</p>
            </div>
          </div>
        </div>
      </div>

      {/* Accordion Sections */}
      <div className="accordion" id="ppAccordion">
        {/* 1. Information We Collect */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="pp1">
            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#pp1c">
              1) Information We Collect
            </button>
          </h2>
          <div id="pp1c" className="accordion-collapse collapse show" data-bs-parent="#ppAccordion">
            <div className="accordion-body">
              <ul className="mb-0">
                <li><strong>Account Information:</strong> Name, email, phone number, password (hashed), profile preferences.</li>
                <li><strong>Booking Details:</strong> Event name, venue, show date/time, seats selected, number of tickets, order IDs.</li>
                <li><strong>Payment Information:</strong> Payments are processed by third-party providers (e.g., Stripe/Razorpay/PayPal). 
                  We receive limited data such as payment status, method, and transaction reference; we do not store full card details.</li>
                <li><strong>Device & Usage Data:</strong> IP address, browser type, device identifiers, pages viewed, clickstream, referrers.</li>
                <li><strong>Location Data (optional):</strong> City/region for showing nearby events (if you allow it).</li>
                <li><strong>Cookies & Similar Tech:</strong> Session cookies for login, analytics cookies to improve performance, and preference cookies.</li>
                <li><strong>Support Communications:</strong> Messages you send via the contact form or email, and related attachments.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 2. How We Use Your Information */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="pp2">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#pp2c">
              2) How We Use Your Information
            </button>
          </h2>
          <div id="pp2c" className="accordion-collapse collapse" data-bs-parent="#ppAccordion">
            <div className="accordion-body">
              <ul className="mb-0">
                <li>To create/manage your account and authenticate sessions (JWT/cookies).</li>
                <li>To enable event discovery, seat selection, bookings, confirmations, and e-ticket delivery.</li>
                <li>To process payments and handle refunds/chargebacks via payment processors.</li>
                <li>To provide customer support and respond to inquiries.</li>
                <li>To monitor, detect, and prevent fraud or abuse; enhance security.</li>
                <li>To analyze usage and improve performance, features, and user experience.</li>
                <li>To send transactional emails/SMS (booking confirmations, OTPs, reminders).</li>
                <li>With consent, to send marketing updates and offers (you can opt-out anytime).</li>
                <li>To comply with legal obligations and enforce our Terms.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3. Legal Bases (GDPR-style) */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="pp3">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#pp3c">
              3) Legal Bases for Processing (where applicable)
            </button>
          </h2>
          <div id="pp3c" className="accordion-collapse collapse" data-bs-parent="#ppAccordion">
            <div className="accordion-body">
              <ul className="mb-0">
                <li><strong>Contract:</strong> To fulfill your bookings and provide the services you request.</li>
                <li><strong>Legitimate Interests:</strong> Security, fraud prevention, analytics, platform improvement.</li>
                <li><strong>Consent:</strong> Marketing communications, optional location access, certain cookies.</li>
                <li><strong>Legal Obligation:</strong> Tax, accounting, and regulatory compliance.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 4. Sharing & Disclosure */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="pp4">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#pp4c">
              4) Sharing & Disclosure
            </button>
          </h2>
          <div id="pp4c" className="accordion-collapse collapse" data-bs-parent="#ppAccordion">
            <div className="accordion-body">
              <ul className="mb-0">
                <li><strong>Service Providers:</strong> Hosting, email/SMS, analytics, customer support tools, and cloud services.</li>
                <li><strong>Payment Processors:</strong> We share necessary order and user details to process payments securely.</li>
                <li><strong>Event Organizers/Venues:</strong> We may share attendee name/ticket details to validate entry and manage events.</li>
                <li><strong>Business Transfers:</strong> In a merger, acquisition, or asset sale, data may be transferred with safeguards.</li>
                <li><strong>Legal/Compliance:</strong> When required by law, subpoena, or to protect rights, safety, and security.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 5. Cookies & Tracking */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="pp5">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#pp5c">
              5) Cookies & Tracking Technologies
            </button>
          </h2>
          <div id="pp5c" className="accordion-collapse collapse" data-bs-parent="#ppAccordion">
            <div className="accordion-body">
              <p className="mb-2">
                We use session and persistent cookies to keep you logged in, remember preferences, and measure performance.
                You can control cookies via your browser settings. Disabling some cookies may impact core functionality.
              </p>
              <ul className="mb-0">
                <li><strong>Essential:</strong> Authentication, security, basic operations.</li>
                <li><strong>Analytics:</strong> Usage measurement and performance.</li>
                <li><strong>Marketing (optional):</strong> Personalized offers/ads if enabled.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 6. Data Retention */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="pp6">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#pp6c">
              6) Data Retention
            </button>
          </h2>
          <div id="pp6c" className="accordion-collapse collapse" data-bs-parent="#ppAccordion">
            <div className="accordion-body">
              <p className="mb-0">
                We keep personal data only as long as necessary for the purposes described above—typically for the duration
                of your account and for a reasonable period thereafter to comply with legal, tax, and fraud-prevention requirements.
                We anonymize or securely delete data when no longer required.
              </p>
            </div>
          </div>
        </div>

        {/* 7. Your Rights */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="pp7">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#pp7c">
              7) Your Rights & Choices
            </button>
          </h2>
          <div id="pp7c" className="accordion-collapse collapse" data-bs-parent="#ppAccordion">
            <div className="accordion-body">
              <ul className="mb-0">
                <li>Access, correct, or delete your personal data (subject to applicable law).</li>
                <li>Opt-out of marketing communications anytime (transactional messages will still be sent).</li>
                <li>Object to or restrict certain processing, and request data portability where applicable.</li>
                <li>Control cookies through your browser or in-app settings.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 8. Children’s Privacy */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="pp8">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#pp8c">
              8) Children’s Privacy
            </button>
          </h2>
          <div id="pp8c" className="accordion-collapse collapse" data-bs-parent="#ppAccordion">
            <div className="accordion-body">
              <p className="mb-0">
                Our services are not directed to children under the age of 13 (or the minimum age in your jurisdiction).
                We do not knowingly collect personal information from children. If you believe a child has provided data,
                please contact us to remove it.
              </p>
            </div>
          </div>
        </div>

        {/* 9. International Transfers */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="pp9">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#pp9c">
              9) International Data Transfers
            </button>
          </h2>
          <div id="pp9c" className="accordion-collapse collapse" data-bs-parent="#ppAccordion">
            <div className="accordion-body">
              <p className="mb-0">
                Your information may be processed in countries other than where you reside. We implement appropriate
                safeguards (e.g., contractual clauses) to protect your data consistent with applicable laws.
              </p>
            </div>
          </div>
        </div>

        {/* 10. Third-Party Links */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="pp10">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#pp10c">
              10) Third-Party Links & Integrations
            </button>
          </h2>
          <div id="pp10c" className="accordion-collapse collapse" data-bs-parent="#ppAccordion">
            <div className="accordion-body">
              <p className="mb-0">
                Our platform may contain links to third-party websites, apps, or services (including payment gateways).
                We are not responsible for their privacy practices. Please review their policies for more information.
              </p>
            </div>
          </div>
        </div>

        {/* 11. Security */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="pp11">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#pp11c">
              11) Data Security
            </button>
          </h2>
          <div id="pp11c" className="accordion-collapse collapse" data-bs-parent="#ppAccordion">
            <div className="accordion-body">
              <ul className="mb-0">
                <li>Encryption in transit (HTTPS/TLS) and secure password hashing.</li>
                <li>Access controls, monitoring, and periodic security reviews.</li>
                <li>No method of transmission or storage is 100% secure; we strive to use commercially acceptable means to protect your data.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 12. Do Not Track */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="pp12">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#pp12c">
              12) “Do Not Track” Signals
            </button>
          </h2>
          <div id="pp12c" className="accordion-collapse collapse" data-bs-parent="#ppAccordion">
            <div className="accordion-body">
              <p className="mb-0">
                Some browsers offer “Do Not Track” signals. Our platform does not currently respond to DNT signals,
                but you can manage cookie preferences as described above.
              </p>
            </div>
          </div>
        </div>

        {/* 13. Changes to This Policy */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="pp13">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#pp13c">
              13) Changes to This Privacy Policy
            </button>
          </h2>
          <div id="pp13c" className="accordion-collapse collapse" data-bs-parent="#ppAccordion">
            <div className="accordion-body">
              <p className="mb-0">
                We may update this Privacy Policy from time to time. The “Effective Date” above shows when it was last updated.
                If changes are material, we may notify you via email or prominent notice on our platform.
              </p>
            </div>
          </div>
        </div>

        {/* 14. Contact Us */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="pp14">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#pp14c">
              14) Contact Us
            </button>
          </h2>
          <div id="pp14c" className="accordion-collapse collapse" data-bs-parent="#ppAccordion">
            <div className="accordion-body">
              <p className="mb-2">
                If you have any questions about this Privacy Policy or our data practices, contact:
              </p>
              <ul className="mb-0">
                <li><strong>Name:</strong> Aman Kumar Pal</li>
                <li><strong>Email:</strong> <a href="mailto:pal028696@gmail.com">pal028696@gmail.com</a></li>
                <li><strong>Address:</strong> [Add your full address / city, state, country]</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="text-muted small mt-4">
        <p className="mb-0">
          This template is provided for general informational purposes and does not constitute legal advice.
          Please consult a qualified attorney to tailor this policy to your specific operations and jurisdiction.
        </p>
      </div>
    </div>
  );
}

export default PrivacyPolicy;

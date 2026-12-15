
import { useState, useEffect, useRef } from "react";
import {
  User,
  Mail,
  Phone,
  Building2,
  MapPin,
  Briefcase,
  Clock,
  Calendar,
  MessageSquare,
  Lock,
  ArrowRight,
  LoaderCircle,
  CheckCircle2,
  XCircle,
  X,
  ShieldCheck
} from "lucide-react";

import "../Styles/inquiries.css";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyJk-gO7HN4i59_lc6HUZtkwhukHB0uRDbRK_JpVY9K7Nh75QRL793IVUj1cryC4PmXwQ/exec";

const businessTypes = [
  "Bank and Financial",
  "Energy and Electric Cooperative",
  "Manufacturing and Trading",
  "Entertainment and Media",
  "Holding Companies",
  "Agri-ventures",
  "Hotels & Restaurant",
  "Hospitals and Medical Services",
  "Other"
];

const services = [
  "BUSINESS & CORPORATE ADVISORY",
  "REGULATORY, FINANCE, AND TAX COMPLIANCE SERVICES",
  "HR & EMPLOYEE BENEFITS AND ACTUARIAL CONSULTING",
  "TRANSFER PRICING ADVISORY",
  "INSURANCE SERVICES",
  "INVESTMENT SERVICES",
  "Other"
];

const Field = ({ label, icon: Icon, children, full = false }) => (
  <div className={`field ${full ? "full" : ""}`}>
    <label>{label}</label>
    <div className="input-wrapper">
      <Icon size={18} strokeWidth={1.7} />
      {children}
    </div>
  </div>
);

const Section = ({ number, title, description, children }) => (
  <section className="form-section">
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
    <div className="form-grid">{children}</div>
  </section>
);

export default function InquiryForm() {
  const formRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");

  const closeResult = () => setResult(null);

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const form = formRef.current;
    if (!form || !form.reportValidity()) return;

    setLoading(true);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: new URLSearchParams(new FormData(form)),
        signal: controller.signal
      });

      const data = await response.json();

      if (data.success) {
        setResult({
          success: true,
          message:
            "Thank you for choosing Machica Group. Your inquiry has been successfully received. Our team will contact you soon."
        });

        form.reset();
        setMessage("");
      } else {
        setResult({
          success: false,
          message:
            data.message || "Your inquiry was not recorded. Please try again."
        });
      }
    } catch (err) {
      setResult({
        success: false,
        message:
          err.name === "AbortError"
            ? "Your request timed out. Please check your connection and try again."
            : "Something went wrong while submitting your inquiry. Please try again."
      });
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") closeResult();
    };

    document.addEventListener("keydown", handleEscape);

    if (result) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.classList.remove("modal-open");
    };
  }, [result]);

  return (
    <div className="registration-page">

      {/* LEFT INFORMATION PANEL */}
      <aside className="registration-sidebar">
        <div className="sidebar-content">

          <div className="sidebar-main">
            <span className="sidebar-eyebrow">
              YOUR TRUSTED BUSINESS PARTNER
            </span>

            <h1>
              Let's Build
              <span> Your Future </span>
              Together.
            </h1>

            <p>
              Discover professional business, financial, tax, and
              consulting solutions designed to help your business grow.
            </p>

            <div className="sidebar-divider" />

            <div className="sidebar-benefits">
              <div className="benefit-item">
                <span className="benefit-icon">
                  <ShieldCheck size={21} />
                </span>
                <div>
                  <h4>Confidential & Secure</h4>
                  <p>Your information is handled with care.</p>
                </div>
              </div>

              <div className="benefit-item">
                <span className="benefit-icon">
                  <Briefcase size={21} />
                </span>
                <div>
                  <h4>Professional Assistance</h4>
                  <p>Expert guidance for your business needs.</p>
                </div>
              </div>

              <div className="benefit-item">
                <span className="benefit-icon">
                  <Clock size={21} />
                </span>
                <div>
                  <h4>Personalized Support</h4>
                  <p>We'll help you find the right solutions.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </aside>

      {/* RIGHT FORM PANEL */}
      <main className="registration-content">

        <div className="form-topbar">
            <span className="required-note">
            <span>*</span> Required fields
          </span>
        </div>

        <div className="form-container">

          <div className="form-intro">
            <h2>Registration <span>Form</span></h2>
            <p>
              Please complete the information below so our team can
              better understand your business requirements.
            </p>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} id="inquiryForm">

            {/* PERSONAL INFORMATION */}
            <Section
              number="01"
              title="Personal Information"
              description="Tell us who we will be communicating with."
            >
              <Field label={<>First Name <span>*</span></>} icon={User}>
                <input
                  type="text"
                  name="first_name"
                  placeholder="Enter first name"
                  autoComplete="given-name"
                  required
                />
              </Field>

              <Field label={<>Last Name <span>*</span></>} icon={User}>
                <input
                  type="text"
                  name="last_name"
                  placeholder="Enter last name"
                  autoComplete="family-name"
                  required
                />
              </Field>

              <Field label={<>Email Address <span>*</span></>} icon={Mail}>
                <input
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  autoComplete="email"
                  required
                />
              </Field>

              <Field label={<>Contact Number <span>*</span></>} icon={Phone}>
                <input
                  type="tel"
                  name="contact"
                  placeholder="09XXXXXXXXX"
                  pattern="[0-9+\-\s()]{7,20}"
                  autoComplete="tel"
                  required
                />
              </Field>
            </Section>

            {/* BUSINESS INFORMATION */}
            <Section
              number="02"
              title="Business Information"
              description="Help us understand your company and industry."
            >
              <Field label="Business Type" icon={Building2}>
                <select name="business_type" defaultValue="">
                  <option value="" disabled>Select business type</option>
                  {businessTypes.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </Field>

              <Field label="Business Name" icon={Building2}>
                <input
                  type="text"
                  name="business_name"
                  placeholder="Enter business name"
                />
              </Field>

              <Field label="Business Address" icon={MapPin} full>
                <textarea
                  name="address"
                  rows="3"
                  placeholder="Enter complete business address"
                />
              </Field>
            </Section>

            {/* SERVICE AND APPOINTMENT */}
            <Section
              number="03"
              title="Service & Appointment"
              description="Choose the service you need and your preferred schedule."
            >
              <Field label={<>Preferred Service <span>*</span></>} icon={Briefcase} full>
                <select name="service" defaultValue="" required>
                  <option value="" disabled>Select a service</option>
                  {services.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </Field>

              <Field label="Preferred Appointment" icon={Clock}>
                <select name="appointment" defaultValue="">
                  <option value="">Select appointment type</option>
                  <option value="Zoom Meeting">Zoom Meeting</option>
                  <option value="Walk-in">Walk-in</option>
                  <option value="Anytime">Anytime</option>
                </select>
              </Field>

              <Field label="Preferred Date" icon={Calendar}>
                <input
                  type="date"
                  name="date"
                  min={minDate}
                />
              </Field>
            </Section>

            {/* MESSAGE */}
            <Section
              number="04"
              title="Your Message"
              description="Tell us more about how we can assist you."
            >
              <Field label={<>Message <span>*</span></>} icon={MessageSquare} full>
                <textarea
                  name="message"
                  rows="5"
                  maxLength={500}
                  placeholder="Describe your inquiry or the services you are interested in..."
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </Field>

              <div className="character-count">
                {message.length} / 500 characters
              </div>
            </Section>

            {/* SUBMIT */}
            <div className="form-submit">

              <div className="privacy-note">
                <Lock size={16} />
                <span>
                  Your personal and business information will be
                  handled confidentially.
                </span>
              </div>

              <button
                type="submit"
                className="submit-button"
                disabled={loading}
              >
                {loading ? (
                  <>
                    Submitting...
                    <LoaderCircle className="spin" size={19} />
                  </>
                ) : (
                  <>
                    Submit Registration
                    <ArrowRight size={19} />
                  </>
                )}
              </button>

              <p className="form-bottom-note">
                By submitting this form, you acknowledge that the
                information provided is accurate.
              </p>

            </div>

          </form>
        </div>
      </main>

      {/* RESULT MODAL */}
      {result && (
        <div className="result-modal active" role="dialog" aria-modal="true">

          <div
            className="result-modal-backdrop"
            onClick={closeResult}
          />

          <div className="result-modal-box">

            <button
              type="button"
              className="result-modal-close"
              onClick={closeResult}
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className={`result-icon ${result.success ? "success" : "error"}`}>
              {result.success
                ? <CheckCircle2 size={36} />
                : <XCircle size={36} />
              }
            </div>

            <span className={`result-label ${result.success ? "success-text" : "error-text"}`}>
              {result.success ? "SUCCESSFULLY SUBMITTED" : "SUBMISSION FAILED"}
            </span>

            <h2>
              {result.success ? "Thank You!" : "Something Went Wrong"}
            </h2>

            <p>{result.message}</p>

            <button
              type="button"
              className="result-button"
              onClick={closeResult}
            >
              {result.success ? "Done" : "Try Again"}
              <ArrowRight size={17} />
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

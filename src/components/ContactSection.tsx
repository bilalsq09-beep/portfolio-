import { useEffect, useState, type FormEvent } from 'react';
import {
  PROFILE,
  buildMailtoHref,
  createMathChallenge,
  saveInquiryToStorage,
  validateContactForm,
  type ContactValues,
} from '../utils/portfolioLogic';
import { RiseText } from './RiseText';

interface ContactSectionProps {
  prefilledSubject: string;
  onToast: (message: string) => void;
}

const INITIAL_VALUES: ContactValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  captchaInput: '',
};

export function ContactSection({ prefilledSubject, onToast }: ContactSectionProps) {
  const [values, setValues] = useState<ContactValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactValues, string>>>({});
  const [challenge, setChallenge] = useState(() => createMathChallenge());
  const [submitted, setSubmitted] = useState<ContactValues | null>(null);
  const [copiedKey, setCopiedKey] = useState<'email' | 'linkedin' | null>(null);

  useEffect(() => {
    if (!prefilledSubject) return;
    setSubmitted(null);
    setValues((prev) => ({ ...prev, subject: prefilledSubject }));
    setErrors((prev) => ({ ...prev, subject: undefined }));
  }, [prefilledSubject]);

  const handleCopy = async (key: 'email' | 'linkedin', value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onToast(`${label} copied to clipboard.`);
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 2000);
    } catch {
      onToast(`Unable to copy automatically — please copy: ${value}`);
    }
  };

  const handleFieldChange = (field: keyof ContactValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleRefreshCaptcha = () => {
    setChallenge(createMathChallenge());
    setValues((prev) => ({ ...prev, captchaInput: '' }));
    setErrors((prev) => ({ ...prev, captchaInput: undefined }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values, challenge.answer);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    saveInquiryToStorage(values);
    setSubmitted(values);
    setErrors({});
    onToast('Message verified & saved. You can open it in your email app below.');
  };

  const handleReset = () => {
    setSubmitted(null);
    setValues(INITIAL_VALUES);
    setErrors({});
    setChallenge(createMathChallenge());
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-block">
      <div className="container">
        <header className="section-header">
          <span className="section-index font-mono-tabular">08.</span>
          <span className="section-label font-mono-tabular">
            <RiseText>Contact</RiseText>
          </span>
          <span className="section-line" aria-hidden="true" />
        </header>

        <div className="contact-grid">
          <div data-zoom="zoom-right" className="zoom-reveal contact-channels-col">
            <div className="contact-intro">
              <h2 id="contact-heading" className="section-heading font-display">
                <RiseText>Have a</RiseText>{' '}
                <em className="heading-italic">
                  <RiseText delay={90}>project</RiseText>
                </em>{' '}
                <RiseText delay={160}>in mind?</RiseText>
              </h2>
              <p className="contact-description">
                <RiseText delay={60} maxStaggerMs={380}>
                  Looking to build a responsive site, update an existing page, or discuss a
                  collaboration? Reach out via email, LinkedIn, or the inquiry form.
                </RiseText>
              </p>
            </div>

            <dl className="contact-dl">
              <div className="contact-dl-row">
                <dt className="contact-dt font-mono-tabular">Email</dt>
                <dd className="contact-dd">
                  <a href={`mailto:${PROFILE.email}`} className="contact-link">
                    <svg
                      className="icon-sm shrink-0 text-accent"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <span className="break-email">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    aria-label="Copy email to clipboard"
                    onClick={() => handleCopy('email', PROFILE.email, 'Email address')}
                    className="copy-btn"
                  >
                    {copiedKey === 'email' ? (
                      <svg
                        className="icon-xs text-accent"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    ) : (
                      <svg
                        className="icon-xs"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                      </svg>
                    )}
                  </button>
                </dd>
              </div>

              <div className="contact-dl-row">
                <dt className="contact-dt font-mono-tabular">LinkedIn</dt>
                <dd className="contact-dd">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    <svg
                      className="icon-sm"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                    <span>Bilal Khan</span>
                  </a>
                  <button
                    type="button"
                    aria-label="Copy LinkedIn URL to clipboard"
                    onClick={() => handleCopy('linkedin', PROFILE.linkedinUrl, 'LinkedIn URL')}
                    className="copy-btn"
                  >
                    {copiedKey === 'linkedin' ? (
                      <svg
                        className="icon-xs text-accent"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    ) : (
                      <svg
                        className="icon-xs"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                      </svg>
                    )}
                  </button>
                </dd>
              </div>

              <div className="contact-dl-row">
                <dt className="contact-dt font-mono-tabular">GitHub</dt>
                <dd className="contact-dd">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    <svg
                      className="icon-sm"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                    <span>bilalsq09-beep</span>
                  </a>
                </dd>
              </div>

              <div className="contact-dl-row">
                <dt className="contact-dt font-mono-tabular">Status</dt>
                <dd className="contact-status">Open to suitable opportunities &amp; collaborations</dd>
              </div>
            </dl>
          </div>

          <div data-zoom="zoom-left" data-zoom-delay="80" className="zoom-reveal contact-form-col">
            <div className="contact-form-card">
              {submitted ? (
                <div id="contact-success" data-testid="contact-success" className="contact-success">
                  <div className="contact-success-icon">
                    <svg
                      className="icon-lg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <div className="contact-success-copy">
                    <h3 id="contact-success-title" className="contact-success-title font-display">
                      Message ready, {submitted.name.trim()}
                    </h3>
                    <p className="contact-success-desc">
                      Your inquiry details are validated and formatted. Open your email client to
                      deliver it directly to{' '}
                      <span className="text-strong">{PROFILE.email}</span>.
                    </p>
                  </div>
                  <div className="contact-success-preview">
                    <p id="contact-preview-subject" className="text-strong">
                      Subject: {submitted.subject.trim()}
                    </p>
                    <p id="contact-preview-message" className="contact-preview-message">
                      {submitted.message.trim()}
                    </p>
                  </div>
                  <div className="contact-success-actions">
                    <a
                      id="contact-mailto-link"
                      href={buildMailtoHref(submitted)}
                      className="btn-primary"
                    >
                      <svg
                        className="icon-sm"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      id="contact-reset-btn"
                      onClick={handleReset}
                      className="btn-secondary"
                    >
                      <svg
                        className="icon-sm"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                        <path d="M3 3v5h5" />
                      </svg>
                      <span>Send Another Message</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form id="contact-form" noValidate onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row-2">
                    <div className="form-field">
                      <label htmlFor="contact-name" className="form-label font-mono-tabular">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        placeholder="e.g. Ayesha Siddiqui"
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        className={`form-input${errors.name ? ' is-invalid' : ''}`}
                      />
                      {errors.name && (
                        <p id="error-name" className="form-error" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-email" className="form-label font-mono-tabular">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        className={`form-input${errors.email ? ' is-invalid' : ''}`}
                      />
                      {errors.email && (
                        <p id="error-email" className="form-error" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-subject" className="form-label font-mono-tabular">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="Website build, update request, or collaboration"
                      value={values.subject}
                      onChange={(e) => handleFieldChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      className={`form-input${errors.subject ? ' is-invalid' : ''}`}
                    />
                    {errors.subject && (
                      <p id="error-subject" className="form-error" role="alert">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-message" className="form-label font-mono-tabular">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="Share a brief overview of your project, timeline, or goals..."
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      className={`form-input${errors.message ? ' is-invalid' : ''}`}
                    />
                    {errors.message && (
                      <p id="error-message" className="form-error" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-captcha" className="form-label font-mono-tabular">
                      Quick Check: What is{' '}
                      <span id="captcha-label" data-testid="captcha-label" className="captcha-label">
                        {challenge.label}
                      </span>{' '}
                      ?
                    </label>
                    <div className="captcha-row">
                      <input
                        id="contact-captcha"
                        name="captchaInput"
                        type="text"
                        inputMode="numeric"
                        placeholder="Answer"
                        value={values.captchaInput}
                        onChange={(e) => handleFieldChange('captchaInput', e.target.value)}
                        aria-invalid={Boolean(errors.captchaInput)}
                        className={`form-input captcha-input font-mono-tabular${
                          errors.captchaInput ? ' is-invalid' : ''
                        }`}
                      />
                      <button
                        type="button"
                        id="captcha-refresh-btn"
                        aria-label="Generate a new math question"
                        onClick={handleRefreshCaptcha}
                        className="captcha-refresh-btn"
                      >
                        <svg
                          className="icon-sm"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                          <path d="M21 3v5h-5" />
                          <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                          <path d="M8 16H3v5" />
                        </svg>
                      </button>
                    </div>
                    {errors.captchaInput && (
                      <p id="error-captchaInput" className="form-error" role="alert">
                        {errors.captchaInput}
                      </p>
                    )}
                  </div>

                  <div className="form-footer">
                    <p className="form-hint">
                      Submissions are saved for review · Replies within 24 hours.
                    </p>
                    <button type="submit" className="btn-primary">
                      <svg
                        className="icon-sm"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                        <path d="m21.854 2.147-10.94 10.939" />
                      </svg>
                      <span>Prepare Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

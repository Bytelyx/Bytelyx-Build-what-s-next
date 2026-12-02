import React, { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, ChevronDown, Plus } from 'lucide-react';
import Ctafinal from '../components/Ctafinal.jsx';
import {
  TOPIC_OPTIONS,
  CONTACT_FAQS,
  SIDE_TICKS,
  DEFAULT_WHATSAPP_PHONE,
  INITIAL_CONTACT_FORM,
  CONTACT_COPY,
  buildContactWhatsAppUrl,
} from '../data/contact.js';

export function Contact() {
  const formCardRef = useRef(null);
  const fullNameInputRef = useRef(null);
  const topicContainerRef = useRef(null);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [isTopicOpen, setIsTopicOpen] = useState(false);

  const [formData, setFormData] = useState({ ...INITIAL_CONTACT_FORM });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [openFaqIndices, setOpenFaqIndices] = useState([]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        topicContainerRef.current &&
        !topicContainerRef.current.contains(event.target)
      ) {
        setIsTopicOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsTopicOpen(false);
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const whatsappPhone =
    import.meta.env.VITE_WHATSAPP_PHONE || DEFAULT_WHATSAPP_PHONE;

  const handleCardMouseMove = (e) => {
    if (!formCardRef.current) return;

    const rect = formCardRef.current.getBoundingClientRect();

    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleFieldChange = (field) => (e) => {
    const value = e.target.value;

    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Full Name is required.';
    }

    const phoneDigits = formData.phone.replace(/[^\d]/g, '');

    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone Number is required.';
    } else if (
      !/^[+\d\s()-]{7,20}$/.test(formData.phone.trim()) ||
      phoneDigits.length < 7
    ) {
      nextErrors.phone = 'Enter a valid phone number.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!formData.topic.trim()) {
      nextErrors.topic = 'Topic is required.';
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Message is required.';
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    const snapshot = {
      fullName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      topic: formData.topic,
      message: formData.message.trim(),
    };
    const whatsappUrl = buildContactWhatsAppUrl(snapshot, whatsappPhone);
    setSubmittedPayload(snapshot);
    setIsSubmitting(false);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setSubmittedPayload(null);
    setFormData({ ...INITIAL_CONTACT_FORM });
    setErrors({});
  };

  const toggleFaq = (idx) => {
    setOpenFaqIndices((prev) =>
      prev.includes(idx) ? [] : [idx]
    );
  };

  return (
    <div className="contact-page">
      {/* Hero section */}
      <section className="contact-hero" aria-label="Contact introduction">
        <div className="contact-hero-ambient" aria-hidden="true" />
        <h1 className="contact-hero-title">
          <span className="contact-hero-title-gradient">
            {CONTACT_COPY.heroBrandPrefix}{' '}
            <span className="contact-hero-brand">{CONTACT_COPY.heroBrandName}</span>
          </span>
        </h1>
        <div className="contact-hero-subwrap">
          <p className="contact-hero-subtitle">{CONTACT_COPY.heroSubtitle}</p>
          <div className="contact-hero-bottom-glow" aria-hidden="true" />
          <div className="contact-hero-divider" aria-hidden="true" />
        </div>
      </section>

      {/* Contact form section */}
      <section className="contact-form-stage" aria-label="Contact form">
        <div className="contact-side-ticks" aria-hidden="true">
          {SIDE_TICKS.map((_, idx) => (
            <div key={`left-tick-${idx}`} className="contact-tick-line" />
          ))}
        </div>
        <div className="contact-form-outer">
          <div className="contact-form-card-wrap">
            <div
              ref={formCardRef}
              onMouseMove={handleCardMouseMove}
              onMouseEnter={() => setIsCardHovered(true)}
              onMouseLeave={() => setIsCardHovered(false)}
              className="contact-form-card">
              {/* Mouse spotlight */}
              <div
                className={`contact-form-spotlight pointer-events-none absolute -z-10 h-32 w-32 rounded-full blur-xl transition-opacity duration-300 ${isCardHovered ? 'is-visible' : ''
                  }`}
                style={{
                  '--spotlight-x': `${mousePos.x}px`,
                  '--spotlight-y': `${mousePos.y}px`,
                }}
                aria-hidden="true" />
              <div className="contact-form-card-border-mask" aria-hidden="true" />
              <span className="contact-form-card-ambient" aria-hidden="true" />
              <div className="contact-form-inner">
                {submittedPayload ? (
                  <div className="contact-success-box flex min-h-[600px] flex-col items-center justify-center py-10 text-center">
                    <CheckCircle2 className="contact-success-icon mb-4 size-14" />
                    <h2 className="contact-success-title mb-2 text-2xl font-semibold">
                      {CONTACT_COPY.successTitle}
                    </h2>
                    <p className="contact-success-copy mb-6 max-w-sm text-sm leading-relaxed">
                      {CONTACT_COPY.successDescription}
                    </p>
                    <div className="contact-summary-box mb-6 w-full rounded-xl border p-4 text-left text-xs space-y-2">
                      <div>
                        <span className="contact-summary-label">Name:</span>{' '}
                        {submittedPayload.fullName}
                      </div>
                      <div>
                        <span className="contact-summary-label">Topic:</span>{' '}
                        {submittedPayload.topic}
                      </div>
                      <div>
                        <span className="contact-summary-label">Phone:</span>{' '}
                        {submittedPayload.phone}
                      </div>
                    </div>
                    <a
                      href={buildContactWhatsAppUrl(submittedPayload, whatsappPhone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-submit-btn flex-1 text-center no-underline">
                      {CONTACT_COPY.continueCta}
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="contact-reset-btn mt-5 text-xs font-medium transition cursor-pointer bg-transparent border-0">
                      {CONTACT_COPY.resetCta}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    {/* Full name & phone number */}
                    <div className="contact-form-grid-row">
                      <div className="contact-field-group">
                        <label htmlFor="contact-full-name" className="contact-field-label">
                          Full Name<span className="contact-required-star"> *</span>
                        </label>

                        <div className={`contact-input-box ${errors.fullName ? 'is-error' : ''}`}>
                          <input
                            ref={fullNameInputRef}
                            id="contact-full-name"
                            name="full_name"
                            type="text"
                            required
                            placeholder="Enter your full name"
                            value={formData.fullName}
                            onChange={handleFieldChange('fullName')}
                            aria-invalid={Boolean(errors.fullName)}
                            className="contact-input-el"
                          />
                        </div>
                        {errors.fullName && (
                          <span className="contact-error-text">{errors.fullName}</span>
                        )}
                      </div>

                      <div className="contact-field-group">
                        <label htmlFor="contact-phone" className="contact-field-label">
                          Phone Number<span className="contact-required-star"> *</span>
                        </label>

                        <div className={`contact-input-box ${errors.phone ? 'is-error' : ''}`}>
                          <input
                            id="contact-phone"
                            name="phone"
                            type="tel"
                            required
                            placeholder="Enter your mobile no."
                            value={formData.phone}
                            onChange={handleFieldChange('phone')}
                            aria-invalid={Boolean(errors.phone)}
                            className="contact-input-el"
                          />
                        </div>
                        {errors.phone && (
                          <span className="contact-error-text">{errors.phone}</span>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    <div className="contact-field-group">
                      <label htmlFor="contact-email" className="contact-field-label">
                        Email<span className="contact-required-star"> *</span>
                      </label>

                      <div className={`contact-input-box ${errors.email ? 'is-error' : ''}`}>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          placeholder="Enter your mail id"
                          value={formData.email}
                          onChange={handleFieldChange('email')}
                          aria-invalid={Boolean(errors.email)}
                          className="contact-input-el"
                        />
                      </div>
                      {errors.email && (
                        <span className="contact-error-text">{errors.email}</span>
                      )}
                    </div>

                    {/* Topic */}
                    <div className="contact-field-group" ref={topicContainerRef}>
                      <label id="contact-topic-label" htmlFor="contact-topic" className="contact-field-label">
                        Topic<span className="contact-required-star"> *</span>
                      </label>
                      <div className={`contact-input-box ${errors.topic ? 'is-error' : ''}`}>
                        <button
                          id="contact-topic"
                          type="button"
                          role="combobox"
                          aria-labelledby="contact-topic-label"
                          aria-expanded={isTopicOpen}
                          aria-haspopup="listbox"
                          aria-invalid={Boolean(errors.topic)}
                          onClick={() => setIsTopicOpen((prev) => !prev)}
                          className={`contact-select-trigger ${formData.topic === 'General' ? 'is-placeholder' : 'is-filled'
                            }`}>
                          <span>{formData.topic}</span>
                          <ChevronDown
                            className={`contact-select-chevron ${isTopicOpen ? 'is-open' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                        {isTopicOpen && (
                          <ul role="listbox" aria-labelledby="contact-topic-label" className="contact-select-menu">
                            {TOPIC_OPTIONS.map((opt) => {
                              const selected = formData.topic === opt;
                              return (
                                <li key={opt} role="option" aria-selected={selected}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setFormData((prev) => ({ ...prev, topic: opt }));
                                      setErrors((prev) => ({ ...prev, topic: undefined }));
                                      setIsTopicOpen(false);
                                    }}
                                    className={`contact-select-option ${selected ? 'is-selected' : ''}`}>
                                    <span>{opt}</span>
                                    {selected && <Check className="contact-option-check size-3.5" />}
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                      {errors.topic && (
                        <span className="contact-error-text">{errors.topic}</span>
                      )}
                    </div>

                    {/* Message */}
                    <div className="contact-field-group">
                      <label htmlFor="contact-message" className="contact-field-label">
                        Message<span className="contact-required-star"> *</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        placeholder="Enter message..."
                        value={formData.message}
                        onChange={handleFieldChange('message')}
                        aria-invalid={Boolean(errors.message)}
                        className={`contact-textarea-el ${errors.message ? 'is-error' : ''}`}
                      />
                      {errors.message && (
                        <span className="contact-error-text">{errors.message}</span>
                      )}
                    </div>

                    {/* WhatsApp Submit Button */}
                    <button type="submit" disabled={isSubmitting} className="contact-submit-btn">
                      {isSubmitting ? (
                        <>
                          <span className="contact-spinner size-4 animate-spin rounded-full border-2" />
                          <span>{CONTACT_COPY.submitBusy}</span>
                        </>
                      ) : (
                        <span>{CONTACT_COPY.submitIdle}</span>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
          <div className="contact-form-bottom-line-wrap" aria-hidden="true">
            <div className="contact-form-bottom-line" />
            <div className="contact-form-bottom-glow" />
          </div>
        </div>
        <div className="contact-side-ticks" aria-hidden="true">
          {SIDE_TICKS.map((_, idx) => (
            <div key={`right-tick-${idx}`} className="contact-tick-line" />
          ))}
        </div>
      </section>

      {/* 4. FAQ Section */}
      <section className="contact-faq-section" aria-label="Frequently asked questions">
        <div className="contact-section-header">
          <div className="contact-pill-badge">
            <span className="contact-pill-dot" aria-hidden="true" />
            <span className="contact-pill-text">{CONTACT_COPY.faqBadge}</span>
          </div>
          <h2 className="contact-faq-heading">
            {CONTACT_COPY.faqHeading}
          </h2>
          <p className="contact-faq-subtitle">{CONTACT_COPY.faqSubtitle}</p>
        </div>
        <div className="contact-faq-list">
          {CONTACT_FAQS.map((item, idx) => {
            const isOpen = openFaqIndices.includes(idx);
            return (
              <div key={item.question} className="contact-faq-item">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                    className="contact-faq-trigger">
                    <span>{item.question}</span>
                    <span className={`contact-faq-icon-box ${isOpen ? 'is-open' : ''}`} aria-hidden="true">
                      <Plus className="size-4" />
                    </span>
                  </button>
                </h3>

                <div className={`contact-faq-answer-grid ${isOpen ? 'is-open' : ''}`}>
                  <div className="contact-faq-answer-inner">
                    <p className="contact-faq-answer-text">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Ready to start */}
      <section className="contact-ready-wrapper" aria-label="Ready to Start">
        <Ctafinal />

        <div className="contact-ready-bottom" aria-hidden="true">
          <div className="contact-ready-bottom-glow" />
        </div>
      </section>
    </div>
  );
}

export default Contact;
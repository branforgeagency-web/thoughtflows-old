import React, { useState, useEffect, useRef, useId, useCallback } from 'react';
import emailjs from '@emailjs/browser';
import {
  User,
  MapPin,
  Phone,
  Mail,
  Building2,
  Briefcase,
  ArrowRight,
  Check,
  Sparkles,
  X,
  ShieldCheck,
} from 'lucide-react';
import { logEnquiry } from '../utils/enquiryLog';
import { isValidPhone, normalizePhone, PHONE_ERROR } from '../utils/phone';
import franchiseBannerImg from '../images/franchise/franchise-enquiry-banner.jpg';
import './FranchiseEnquiryModal.css';

const INITIAL_FORM = {
  name: '',
  city: '',
  phone: '',
  email: '',
  hasExistingBusiness: 'No',
  businessName: '',
  businessNature: '',
};

const FranchiseEnquiryModal = ({ isOpen, onClose }) => {
  const dialogRef = useRef(null);
  const titleId = useId();
  const nameId = useId();
  const cityId = useId();
  const phoneId = useId();
  const emailId = useId();
  const bizNameId = useId();
  const bizNatureId = useId();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState(INITIAL_FORM);

  const resetFormState = useCallback(() => {
    setTimeout(() => {
      setIsSuccess(false);
      setErrorMsg('');
      setFormData(INITIAL_FORM);
    }, 300);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return undefined;

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleDialogClose = () => {
    if (isOpen) {
      onClose();
    }
    resetFormState();
  };

  const handleClose = (e) => {
    if (e) e.preventDefault();
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      onClose();
      resetFormState();
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      if (name === 'hasExistingBusiness' && value === 'No') {
        return {
          ...prev,
          hasExistingBusiness: 'No',
          businessName: '',
          businessNature: '',
        };
      }
      return { ...prev, [name]: value };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!isValidPhone(formData.phone)) {
      setErrorMsg(PHONE_ERROR);
      return;
    }

    if (
      formData.hasExistingBusiness === 'Yes' &&
      (!formData.businessName.trim() || !formData.businessNature.trim())
    ) {
      setErrorMsg('Please enter both the name and nature of your existing business.');
      return;
    }

    setIsSubmitting(true);

    try {
      const existingBusinessSummary =
        formData.hasExistingBusiness === 'Yes'
          ? `Yes (Business Name: ${formData.businessName}, Nature of Business: ${formData.businessNature})`
          : 'No';

      const fullDetails = `Franchise Partner Enquiry
Name: ${formData.name}
City: ${formData.city}
Mobile Number: ${formData.phone}
Email ID: ${formData.email}
Existing Business: ${existingBusinessSummary}`;

      const templateParams = {
        to_email: 'thoughtflowsinfo@gmail.com',
        name: formData.name,
        from_name: formData.name,
        user_name: formData.name,
        email: formData.email,
        from_email: formData.email,
        user_email: formData.email,
        reply_to: formData.email,
        phone: normalizePhone(formData.phone),
        mobile: normalizePhone(formData.phone),
        ph: normalizePhone(formData.phone),
        user_phone: normalizePhone(formData.phone),
        location: formData.city,
        course: 'Franchise Partner Enquiry',
        message: fullDetails,
        user_message: existingBusinessSummary,
        subject: `Franchise Partner Enquiry - ${formData.name} (${formData.city})`,
        full_message: fullDetails,
      };

      logEnquiry('Franchise Partner Enquiry', {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        location: formData.city,
        course: 'Franchise Partner Enquiry',
        message: existingBusinessSummary,
      });

      await emailjs.send(
        'service_psbuu6o',
        'template_65u7qqm',
        templateParams,
        'Bu4k9osIvSGQZvMvy'
      );

      setIsSuccess(true);
      setTimeout(() => {
        handleClose();
      }, 3000);
    } catch (error) {
      console.error('Failed to send franchise enquiry:', error);
      setErrorMsg('Something went wrong. Please try again or call us on +91 93845 76852.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="franchise-lux-dialog"
      closedby="any"
      aria-labelledby={titleId}
      onClose={handleDialogClose}
    >
      <div className="franchise-lux-card">
        <button
          className="franchise-lux-close"
          onClick={handleClose}
          type="button"
          aria-label="Close modal"
        >
          <X size={17} strokeWidth={2.4} />
        </button>

        {!isSuccess ? (
          <>
            <div className="franchise-lux-banner">
              <img
                src={franchiseBannerImg}
                alt="ThoughtFlows Medical Coding Academy Franchise Partner Enquiry"
              />
            </div>

            <div className="franchise-lux-body">
              <div className="franchise-lux-header">
                <span className="franchise-lux-kicker">
                  <Sparkles size={12} />
                  Executive Partnership
                </span>
                <h1 id={titleId}>Franchise Partner Enquiry</h1>
                <p className="franchise-lux-subtitle">
                  Your City. Your Academy. Our Support. Connect directly with our franchise advisory team.
                </p>
              </div>

              <form className="franchise-lux-form" onSubmit={handleSubmit}>
                <div className="franchise-lux-grid">
                  <div className="franchise-lux-field">
                    <label htmlFor={nameId} className="franchise-lux-label">
                      Full Name <span className="franchise-lux-req" aria-hidden="true">*</span>
                    </label>
                    <div className="franchise-lux-input-wrap">
                      <User size={16} className="franchise-lux-input-icon" aria-hidden="true" />
                      <input
                        id={nameId}
                        className="franchise-lux-input"
                        type="text"
                        name="name"
                        autoComplete="name"
                        autoFocus
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  <div className="franchise-lux-field">
                    <label htmlFor={cityId} className="franchise-lux-label">
                      Preferred City <span className="franchise-lux-req" aria-hidden="true">*</span>
                    </label>
                    <div className="franchise-lux-input-wrap">
                      <MapPin size={16} className="franchise-lux-input-icon" aria-hidden="true" />
                      <input
                        id={cityId}
                        className="franchise-lux-input"
                        type="text"
                        name="city"
                        autoComplete="address-level2"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        placeholder="City for franchise"
                      />
                    </div>
                  </div>

                  <div className="franchise-lux-field">
                    <label htmlFor={phoneId} className="franchise-lux-label">
                      Mobile Number <span className="franchise-lux-req" aria-hidden="true">*</span>
                    </label>
                    <div className="franchise-lux-input-wrap">
                      <Phone size={16} className="franchise-lux-input-icon" aria-hidden="true" />
                      <input
                        id={phoneId}
                        className="franchise-lux-input"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        inputMode="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="franchise-lux-field">
                    <label htmlFor={emailId} className="franchise-lux-label">
                      Email Address <span className="franchise-lux-req" aria-hidden="true">*</span>
                    </label>
                    <div className="franchise-lux-input-wrap">
                      <Mail size={16} className="franchise-lux-input-icon" aria-hidden="true" />
                      <input
                        id={emailId}
                        className="franchise-lux-input"
                        type="email"
                        name="email"
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div className="franchise-lux-business-box">
                    <span className="franchise-lux-business-title">
                      <Building2 size={16} aria-hidden="true" />
                      Existing Business Details
                    </span>
                    <div className="franchise-lux-segmented" role="group" aria-label="Do you have an existing business?">
                      <label className="franchise-lux-seg-option">
                        <input
                          type="radio"
                          name="hasExistingBusiness"
                          value="Yes"
                          checked={formData.hasExistingBusiness === 'Yes'}
                          onChange={handleInputChange}
                        />
                        Yes
                      </label>
                      <label className="franchise-lux-seg-option">
                        <input
                          type="radio"
                          name="hasExistingBusiness"
                          value="No"
                          checked={formData.hasExistingBusiness === 'No'}
                          onChange={handleInputChange}
                        />
                        No
                      </label>
                    </div>
                  </div>

                  {formData.hasExistingBusiness === 'Yes' && (
                    <>
                      <div className="franchise-lux-field">
                        <label htmlFor={bizNameId} className="franchise-lux-label">
                          Name of the Business <span className="franchise-lux-req" aria-hidden="true">*</span>
                        </label>
                        <div className="franchise-lux-input-wrap">
                          <Building2 size={16} className="franchise-lux-input-icon" aria-hidden="true" />
                          <input
                            id={bizNameId}
                            className="franchise-lux-input"
                            type="text"
                            name="businessName"
                            value={formData.businessName}
                            onChange={handleInputChange}
                            required
                            placeholder="Company / Venture name"
                          />
                        </div>
                      </div>

                      <div className="franchise-lux-field">
                        <label htmlFor={bizNatureId} className="franchise-lux-label">
                          Nature of the Business <span className="franchise-lux-req" aria-hidden="true">*</span>
                        </label>
                        <div className="franchise-lux-input-wrap">
                          <Briefcase size={16} className="franchise-lux-input-icon" aria-hidden="true" />
                          <input
                            id={bizNatureId}
                            className="franchise-lux-input"
                            type="text"
                            name="businessNature"
                            value={formData.businessNature}
                            onChange={handleInputChange}
                            required
                            placeholder="e.g. Education, Healthcare"
                          />
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {errorMsg && (
                  <p role="alert" className="franchise-lux-error">
                    {errorMsg}
                  </p>
                )}

                <button type="submit" className="franchise-lux-submit" disabled={isSubmitting}>
                  <span>{isSubmitting ? 'Submitting Enquiry...' : 'Request Franchise Prospectus'}</span>
                  <ArrowRight size={17} strokeWidth={2.3} aria-hidden="true" />
                </button>

                <div className="franchise-lux-trust">
                  <span className="franchise-lux-trust-pill">
                    <ShieldCheck size={13} aria-hidden="true" /> FOFO &amp; FOCO Models
                  </span>
                  <span className="franchise-lux-trust-pill">
                    <ShieldCheck size={13} aria-hidden="true" /> 120+ Courses
                  </span>
                  <span className="franchise-lux-trust-pill">
                    <ShieldCheck size={13} aria-hidden="true" /> End-to-End Support
                  </span>
                </div>
              </form>
            </div>
          </>
        ) : (
          <div className="franchise-lux-success" role="status" aria-live="polite">
            <div className="franchise-lux-success-badge">
              <Check size={30} strokeWidth={2.6} />
            </div>
            <h1 id={titleId}>Enquiry Submitted!</h1>
            <p>
              Thank you for your interest in partnering with ThoughtFlows. Our franchise advisory team will contact you shortly.
            </p>
            <button type="button" className="franchise-lux-submit" onClick={handleClose}>
              <span>Done</span>
              <Check size={17} strokeWidth={2.3} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
};

export default FranchiseEnquiryModal;

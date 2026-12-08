import React, { useState, useContext, useEffect, useRef, useId, useCallback } from 'react';
import { PopupContext } from '../context/PopupContext';
import emailjs from '@emailjs/browser';
import { logEnquiry } from '../utils/enquiryLog';
import './RegisterPopup.css';
import { coursesList } from '../coursesList';
import { isValidPhone, normalizePhone, PHONE_ERROR } from '../utils/phone';
import { mediaUrl } from '../config/media';
// Christmas banner (old: mediaUrl('images/ai-medical-coding-banner.png'))
const RegisterBanner = mediaUrl('/images/christmas-popup-banner.jpg');


const RegisterPopupForm = () => {
    const { isOpen, setIsOpen } = useContext(PopupContext);
    const dialogRef = useRef(null);
    const titleId = useId();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        age: '',
        qualification: '',
        location: '',
        course: '',
        message: ''
    });

    const resetFormState = useCallback(() => {
        setTimeout(() => {
            setIsSuccess(false);
            setErrorMsg('');
            setFormData({
                name: '', email: '', phone: '', age: '',
                qualification: '', location: '', course: '', message: ''
            });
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

    // Fallback light-dismiss for browsers without native <dialog closedby="any">
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return undefined;

        const isOutside = (e) => {
            const r = dialog.getBoundingClientRect();
            return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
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
            setIsOpen(false);
        }
        resetFormState();
    };

    const handleClose = (e) => {
        if (e) e.preventDefault();
        const dialog = dialogRef.current;
        if (dialog?.open) {
            dialog.close();
        } else {
            setIsOpen(false);
            resetFormState();
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        if (!isValidPhone(formData.phone)) {
            setErrorMsg(PHONE_ERROR);
            return;
        }
        setIsSubmitting(true);

        try {
            const fullDetails = `Name: ${formData.name}
Email: ${formData.email}
Mobile / Phone: ${formData.phone}
Age: ${formData.age || 'N/A'}
Qualification: ${formData.qualification || 'N/A'}
Course: ${formData.course || 'N/A'}
Location: ${formData.location || 'N/A'}

Message:
${formData.message || 'N/A'}`;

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
                age: formData.age || 'N/A',
                qualification: formData.qualification || 'N/A',
                location: formData.location || 'N/A',
                course: formData.course || 'N/A',
                message: fullDetails,
                user_message: formData.message || 'N/A',
                subject: `Registration from Website Popup - ${formData.name}`,
                full_message: fullDetails
            };

            // Log this enquiry to the Google Sheet (admin report). Fire-and-forget:
            // this never throws, so it can't block or break the email send below.
            logEnquiry('Register Popup', {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                course: formData.course,
                location: formData.location,
                age: formData.age,
                qualification: formData.qualification,
                message: formData.message,
            });

            await emailjs.send(
                'service_psbuu6o',
                'template_65u7qqm',
                templateParams,
                "Bu4k9osIvSGQZvMvy"
            );

            setIsSuccess(true);
            setTimeout(() => {
                handleClose();
            }, 3000);
        } catch (error) {
            console.error('Failed to send email:', error);
            setErrorMsg('Something went wrong. Please try again or call us on 093845 76852.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <dialog
            ref={dialogRef}
            className="register-popup-dialog"
            closedby="any"
            aria-labelledby={titleId}
            onClose={handleDialogClose}
        >
            <div className="register-popup-container xmas">
                <div className="xmas-snow" aria-hidden="true">
                    <span>❄</span><span>❅</span><span>❆</span><span>❄</span><span>❅</span><span>❆</span><span>❄</span><span>❅</span><span>❆</span><span>❄</span>
                </div>
                <div className="ny-confetti" aria-hidden="true">
                    <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                </div>
                <button className="popup-close-btn" onClick={handleClose} type="button" aria-label="Close modal">
                    <i className="fa fa-times"></i>
                </button>

                {!isSuccess ? (
                    <>
                        <div className="popup-banner">
                            <img src={RegisterBanner} alt="Merry Christmas and Happy New Year from ThoughtFlows" className="img-fluid" />
                            <div className="ny-banner-sheen" aria-hidden="true"></div>
                            <div className="ny-lantern-glow" aria-hidden="true"></div>
                            <div className="ny-fireworks" aria-hidden="true">
                                <span className="ny-burst ny-burst--1"></span>
                                <span className="ny-burst ny-burst--2"></span>
                                <span className="ny-burst ny-burst--3"></span>
                            </div>
                            <div className="ny-sparkles" aria-hidden="true">
                                <span>✦</span><span>✦</span><span>✦</span><span>✦</span><span>✦</span><span>✦</span>
                            </div>
                            <div className="xmas-offer-tag" role="note" aria-label="Christmas and New Year offer: spot discount of 2,000 rupees on all courses, refer a friend and earn 750 rupees. Join within this month end.">
                                <span className="xmas-offer-string" aria-hidden="true"></span>
                                <div className="xmas-offer-card">
                                    <span className="xmas-offer-hole" aria-hidden="true"></span>
                                    <span className="xmas-offer-label">Christmas &amp;<br />New Year</span>
                                    <span className="xmas-offer-sub">Spot Discount</span>
                                    <span className="xmas-offer-amount">₹2,000</span>
                                    <span className="xmas-offer-sub">on All Courses</span>
                                    <span className="xmas-offer-refer">Refer &amp; Earn <b>₹750</b></span>
                                    <span className="xmas-offer-foot">Join by Month End</span>
                                </div>
                            </div>
                        </div>

                        <div className="popup-content-wrapper">
                            <div className="popup-header">
                                <span className="xmas-greeting">🎄 Merry Christmas &amp; Happy New Year ✨</span>
                                <h1 id={titleId}>Start Your Medical Coding Career Today</h1>
                                <p className="popup-subtitle">Unwrap a new career this Christmas &amp; New Year — book your free demo class, seats are limited.</p>
                            </div>

                            <form className="popup-form" onSubmit={handleSubmit}>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <div className="input-group">
                                            <input type="text" name="name" autoComplete="name" autoFocus value={formData.name} onChange={handleInputChange} required placeholder="Name" aria-label="Name" />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="input-group">
                                            <input type="email" name="email" autoComplete="email" autoCorrect="off" autoCapitalize="none" spellCheck={false} value={formData.email} onChange={handleInputChange} required placeholder="Email" aria-label="Email" />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="input-group">
                                            <input type="tel" name="phone" autoComplete="tel" inputMode="tel" value={formData.phone} onChange={handleInputChange} required placeholder="Phone Number" aria-label="Phone Number" />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="input-group">
                                            <input type="text" name="age" inputMode="numeric" value={formData.age} onChange={handleInputChange} placeholder="Age" aria-label="Age" />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="input-group">
                                            <input type="text" name="qualification" value={formData.qualification} onChange={handleInputChange} placeholder="Qualification" aria-label="Qualification" />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="input-group">
                                            <select name="location" value={formData.location} onChange={handleInputChange} required aria-label="Select Location">
                                                <option value="" disabled>Select Location</option>
                                                <option value="Saravanampatti, Coimbatore">Saravanampatti, Coimbatore</option>
                                                <option value="Hopes, Coimbatore">Hopes, Coimbatore</option>
                                                <option value="Gandhipuram, Coimbatore">Gandhipuram, Coimbatore</option>
                                                <option value="Salem">Salem</option>
                                                <option value="Trichy">Trichy</option>
                                                <option value="Tirupati">Tirupati</option>
                                                <option value="Ameerpet, Hyderabad">Ameerpet, Hyderabad</option>
                                                <option value="Dilsukhnagar, Hyderabad">Dilsukhnagar, Hyderabad</option>
                                                <option value="Kochi">Kochi</option>
                                                <option value="Trivandrum">Trivandrum</option>
                                                <option value="Vizag">Vizag</option>
                                                <option value="Pune, Maharashtra">Pune, Maharashtra</option>
                                                <option value="Kolhapur, Maharashtra">Kolhapur, Maharashtra</option>
                                                <option value="Theni">Theni</option>
                                                <option value="Online">Online</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="input-group">
                                            <select name="course" value={formData.course} onChange={handleInputChange} required aria-label="Select Course">
                                                <option value="">Select Course</option>
                                                {coursesList.map((group) => (
                                                    <optgroup key={group.category} label={group.category}>
                                                        {group.courses.map(course => (
                                                            <option key={course} value={course}>{course}</option>
                                                        ))}
                                                    </optgroup>
                                                ))}
                                                <option value="OTHER">Other</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {errorMsg && <p role="alert" style={{ color: '#d93025', fontSize: 14, margin: '8px 0 0' }}>{errorMsg}</p>}
                                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                                    {isSubmitting ? 'Submitting...' : '🎁 Book a Free Demo Class!'}
                                </button>

                                <div className="form-features">
                                    <span>❄ Free Demo Class</span>
                                    <span>❄ Placement Support</span>
                                    <span>❄ Limited Seats</span>
                                </div>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="success-content" role="status" aria-live="polite">
                        <div className="success-icon">
                            <i className="fa fa-check"></i>
                        </div>
                        <h1 id={titleId}>Submission Successful!</h1>
                        <p>We've received your request. Our team will contact you shortly to schedule your free demo class.</p>
                        <button type="button" className="submit-btn w-100 mt-4" onClick={handleClose}>
                            Awesome!
                        </button>
                    </div>
                )}
            </div>
        </dialog>
    );
};

export default RegisterPopupForm;
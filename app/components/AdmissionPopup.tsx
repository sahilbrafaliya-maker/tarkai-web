'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { programs } from '@/data/programsData';
import { validateFullName, validateMobileNumber } from '@/lib/securityValidation';
import {
  generateMetaEventId,
  getMetaBrowserCookies,
  hasMetaConsent,
  trackMetaEvent,
} from '@/lib/metaPixel';

const OPEN_EVENT = 'open-admission-popup';

export function openAdmissionPopup(courseTitle?: string) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { course: courseTitle || '' } }));
}

export default function AdmissionPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState(programs[0]?.title || 'AI / ML Architect Program');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ course?: string }>;
      if (custom.detail?.course) {
        setCourse(custom.detail.course);
      }
      setError('');
      setIsSuccess(false);
      setIsOpen(true);
    };
    window.addEventListener(OPEN_EVENT, handler);
    return () => window.removeEventListener(OPEN_EVENT, handler);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const nameVal = validateFullName(name);
    if (!nameVal.isValid) {
      setError(nameVal.error || 'Please enter a valid name');
      return;
    }

    const phoneVal = validateMobileNumber(phone);
    if (!phoneVal.isValid) {
      setError(phoneVal.error || 'Please enter a valid 10-digit mobile number');
      return;
    }

    setIsSubmitting(true);
    try {
      const eventId = generateMetaEventId();
      const { fbp, fbc } = getMetaBrowserCookies();
      const trackingConsent = hasMetaConsent();

      const res = await fetch('/api/quick-admission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          course,
          details: details.trim(),
          eventId,
          fbp,
          fbc,
          eventSourceUrl: typeof window !== 'undefined' ? window.location.href : undefined,
          trackingConsent,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit. Please try again.');
      }

      if (trackingConsent) {
        trackMetaEvent(
          'Lead',
          { content_name: course, content_category: 'Quick Admission Popup' },
          { eventID: eventId }
        );
      }

      setIsSuccess(true);
      setName('');
      setPhone('');
      setDetails('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-9000 flex items-center justify-center p-4 bg-[#071518]/60 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <motion.div
            initial={{ scale: 0.95, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 16, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-4xl p-6 sm:p-8 shadow-[0_24px_60px_rgba(7,21,24,0.28)] relative"
            role="dialog"
            aria-modal="true"
            aria-label="Inquire Form"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-[#071518] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close popup"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {isSuccess ? (
              <div className="text-center py-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#071518] mb-2">Request Received!</h3>
                <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                  Thank you! Our admissions team will call or WhatsApp you shortly regarding <strong className="text-[#071518]">{course}</strong>.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full py-3 rounded-full bg-[#071518] hover:bg-[#20A6A8] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="pr-8 mb-5">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#EBF7F8] text-[#20A6A8] text-[11px] font-bold uppercase tracking-wider mb-2">
                    Inquire Now
                  </span>
                  <h3 className="text-2xl font-bold text-[#071518] tracking-tight">
                    Apply for Admission
                  </h3>
                </div>

                {error && (
                  <div className="mb-4 px-4 py-2.5 rounded-2xl bg-red-50 text-red-600 text-xs font-semibold">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="adm-name" className="block text-xs font-bold text-[#071518] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="adm-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#F5F5F7] text-sm text-[#071518] placeholder:text-slate-400 border border-transparent focus:border-[#20A6A8] focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="adm-phone" className="block text-xs font-bold text-[#071518] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="adm-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#F5F5F7] text-sm text-[#071518] placeholder:text-slate-400 border border-transparent focus:border-[#20A6A8] focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="adm-course" className="block text-xs font-bold text-[#071518] mb-1.5">
                      Course *
                    </label>
                    <select
                      id="adm-course"
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#F5F5F7] text-sm text-[#071518] border border-transparent focus:border-[#20A6A8] focus:bg-white focus:outline-none transition-all"
                    >
                      {programs.map((p) => (
                        <option key={p.slug} value={p.title}>
                          {p.title} ({p.duration})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="adm-details" className="block text-xs font-bold text-[#071518] mb-1.5">
                      Details
                    </label>
                    <textarea
                      id="adm-details"
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Any questions, preferred batch, or background details..."
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#F5F5F7] text-sm text-[#071518] placeholder:text-slate-400 border border-transparent focus:border-[#20A6A8] focus:bg-white focus:outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-full bg-[#071518] hover:bg-[#20A6A8] text-white text-sm font-semibold transition-all duration-300 shadow-sm hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Application'}</span>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  <p className="text-[11px] text-slate-500 text-center leading-relaxed">
                    By submitting, you agree to our{' '}
                    <a href="/privacy" className="text-[#20A6A8] hover:underline font-medium">
                      Privacy Policy
                    </a>
                    . Students under 18 require parent/guardian consent before enrollment.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}


import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_PROFILE } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type DeliveryStatus = 'idle' | 'sending' | 'sent' | 'fallback';

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [deliveryStatus, setDeliveryStatus] = useState<DeliveryStatus>('idle');
  const [submittedPayload, setSubmittedPayload] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const payload: FormState = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      setError('Please complete all fields before sending your message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(payload.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setDeliveryStatus('sending');

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${PERSONAL_PROFILE.links.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            _replyto: payload.email,
            _subject: `[Portfolio] ${payload.subject}`,
            subject: payload.subject,
            message: payload.message,
          }),
        }
      );

      if (response.ok) {
        setSubmittedPayload(payload);
        setDeliveryStatus('sent');
      } else {
        setSubmittedPayload(payload);
        setDeliveryStatus('fallback');
      }
    } catch {
      setSubmittedPayload(payload);
      setDeliveryStatus('fallback');
    }
  };

  const handleCopyInquiry = async () => {
    if (!submittedPayload) return;
    const formatted = `To: ${PERSONAL_PROFILE.name} (${PERSONAL_PROFILE.links.email})\nFrom: ${submittedPayload.name} (${submittedPayload.email})\nSubject: ${submittedPayload.subject}\n\n${submittedPayload.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setSubmittedPayload(null);
    setDeliveryStatus('idle');
    setError(null);
  };

  const activeSubject = submittedPayload?.subject || form.subject || 'Portfolio Inquiry';
  const activeBody = submittedPayload
    ? `From: ${submittedPayload.name} (${submittedPayload.email})\n\n${submittedPayload.message}`
    : form.message;

  const mailtoHref = `mailto:${PERSONAL_PROFILE.links.email}?subject=${encodeURIComponent(
    activeSubject
  )}&body=${encodeURIComponent(activeBody)}`;

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PERSONAL_PROFILE.links.email
  )}&su=${encodeURIComponent(activeSubject)}&body=${encodeURIComponent(activeBody)}`;

  return (
    <section id="contact" className="bg-white py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Coordinates */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono tracking-wider text-[#123B63] mb-3">
              09. Academic &amp; Research Inquiries
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#07111F] text-balance mb-5">
              Let&apos;s Build the Future of Aerospace.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-8">
              Open to graduate research supervision, Erasmus Mundus &amp; international scholarship correspondence, aerospace internships, and collaborative UAV or CFD engineering initiatives.
            </p>

            <div className="border border-slate-200 bg-[#F8FAFC] rounded-lg divide-y divide-slate-200">
              <div className="p-4 flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#123B63] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono text-slate-500">Email</p>
                  <a
                    href={`mailto:${PERSONAL_PROFILE.links.email}`}
                    className="text-sm font-medium text-[#07111F] hover:text-[#38BDF8] transition-colors break-all"
                  >
                    {PERSONAL_PROFILE.links.email}
                  </a>
                </div>
              </div>

              <div className="p-4 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#123B63] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono text-slate-500">Telephone</p>
                  <a
                    href={`tel:${PERSONAL_PROFILE.links.telephone}`}
                    className="text-sm font-mono font-medium text-[#07111F] hover:text-[#38BDF8] transition-colors"
                  >
                    {PERSONAL_PROFILE.links.telephone}
                  </a>
                </div>
              </div>

              <div className="p-4 flex items-start gap-3.5">
                <Linkedin className="w-5 h-5 text-[#123B63] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono text-slate-500">LinkedIn</p>
                  <a
                    href={PERSONAL_PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#07111F] hover:text-[#38BDF8] transition-colors break-all"
                  >
                    linkedin.com/in/kidanu-awoke-55b503351
                  </a>
                </div>
              </div>

              <div className="p-4 flex items-start gap-3.5">
                <Github className="w-5 h-5 text-[#123B63] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono text-slate-500">GitHub</p>
                  <a
                    href={PERSONAL_PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#07111F] hover:text-[#38BDF8] transition-colors break-all"
                  >
                    {PERSONAL_PROFILE.links.github}
                  </a>
                </div>
              </div>

              <div className="p-4 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#123B63] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono text-slate-500">Location</p>
                  <p className="text-sm font-medium text-[#07111F]">
                    Bahir Dar, Ethiopia
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Email Contact Form */}
          <div className="lg:col-span-7">
            <div className="border border-slate-200 bg-white rounded-lg p-7 sm:p-9">
              {submittedPayload ? (
                <div className="space-y-5">
                  <div className="flex items-start gap-3 text-[#123B63]">
                    <Check className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#07111F]">
                        {deliveryStatus === 'sent'
                          ? 'Thank You — Message Sent'
                          : 'Complete Sending Your Message'}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        {deliveryStatus === 'sent'
                          ? 'Your inquiry has been delivered. I appreciate you reaching out and will respond as soon as possible.'
                          : 'Your browser blocked automated form relay. Please complete sending your message using one of the direct options below.'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-md p-4 text-sm text-slate-700 space-y-1.5">
                    <p>
                      <span className="font-semibold">From:</span>{' '}
                      {submittedPayload.name} ({submittedPayload.email})
                    </p>
                    <p>
                      <span className="font-semibold">Subject:</span>{' '}
                      {submittedPayload.subject}
                    </p>
                    <p className="pt-2 border-t border-slate-200 whitespace-pre-wrap">
                      {submittedPayload.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {deliveryStatus === 'fallback' && (
                      <>
                        <a
                          href={gmailComposeHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#07111F] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-md transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                          <span>Send via Gmail Web</span>
                        </a>
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] bg-[#07111F] hover:bg-[#123B63] rounded-md transition-colors"
                        >
                          <Mail className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                          <span>Open Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyInquiry}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                        >
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>{copied ? 'Copied' : 'Copy Message'}</span>
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#07111F] border border-slate-200 rounded-md transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono text-slate-600 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Dr. / Prof. / Recruiter Name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-md text-[#07111F] placeholder:text-slate-400 focus:outline-none focus:border-[#123B63] focus:ring-1 focus:ring-[#123B63]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono text-slate-600 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@institution.edu"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-md text-[#07111F] placeholder:text-slate-400 focus:outline-none focus:border-[#123B63] focus:ring-1 focus:ring-[#123B63]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-mono text-slate-600 mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Graduate Research / Scholarship / Aerospace Collaboration"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-md text-[#07111F] placeholder:text-slate-400 focus:outline-none focus:border-[#123B63] focus:ring-1 focus:ring-[#123B63]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono text-slate-600 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write your message regarding research, academic admission, or aerospace projects..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-slate-200 rounded-md text-[#07111F] placeholder:text-slate-400 focus:outline-none focus:border-[#123B63] focus:ring-1 focus:ring-[#123B63] resize-y"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-md px-3.5 py-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      disabled={deliveryStatus === 'sending'}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#F8FAFC] bg-[#07111F] hover:bg-[#123B63] disabled:opacity-60 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                    >
                      <Send className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                      <span>
                        {deliveryStatus === 'sending' ? 'Sending...' : 'Send Message'}
                      </span>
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

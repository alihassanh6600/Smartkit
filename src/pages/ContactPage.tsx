import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Loader2, Mail, MessageSquare, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/site';
import {
  ResetButton,
  ValidationMessage,
  inputClassName,
  labelClassName,
} from '../components/ToolActions';

type SubmitState = 'idle' | 'submitting' | 'sent';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LIMITS = {
  nameMax: 100,
  emailMax: 254,
  subjectMin: 3,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 5000,
} as const;

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot spam trap
  const [error, setError] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [submittedName, setSubmittedName] = useState('');
  const inFlightRef = useRef(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (inFlightRef.current || submitState === 'submitting') {
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || trimmedName.length > LIMITS.nameMax || /[\r\n]/.test(trimmedName)) {
      setError(`Please enter your name (1–${LIMITS.nameMax} characters).`);
      return;
    }
    if (
      !trimmedEmail ||
      trimmedEmail.length > LIMITS.emailMax ||
      /[\r\n]/.test(trimmedEmail) ||
      !EMAIL_REGEX.test(trimmedEmail)
    ) {
      setError('Please enter a valid email address.');
      return;
    }
    if (
      trimmedSubject.length < LIMITS.subjectMin ||
      trimmedSubject.length > LIMITS.subjectMax ||
      /[\r\n]/.test(trimmedSubject)
    ) {
      setError(`Please enter a subject (${LIMITS.subjectMin}–${LIMITS.subjectMax} characters).`);
      return;
    }
    if (trimmedMessage.length < LIMITS.messageMin || trimmedMessage.length > LIMITS.messageMax) {
      setError(
        `Please enter a message between ${LIMITS.messageMin} and ${LIMITS.messageMax.toLocaleString()} characters.`
      );
      return;
    }

    const endpoint = SITE_CONFIG.contactFormEndpoint;
    if (!endpoint) {
      setError(
        `Online form delivery is currently unavailable. Please email ${SITE_CONFIG.contactEmail} directly.`
      );
      return;
    }

    setError(null);
    setSubmitState('submitting');
    inFlightRef.current = true;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          website,
        }),
      });

      let data: { ok?: unknown; id?: unknown; error?: unknown } | null = null;
      try {
        data = (await response.json()) as { ok?: unknown; id?: unknown; error?: unknown };
      } catch {
        data = null;
      }

      if (!response.ok || !data || data.ok !== true || typeof data.id !== 'string') {
        const serverMessage =
          data && typeof data.error === 'string'
            ? data.error
            : `Unable to send your message right now. Please try again later or email ${SITE_CONFIG.contactEmail} directly.`;
        throw new Error(serverMessage);
      }

      setSubmittedName(trimmedName);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setWebsite('');
      setSubmitState('sent');
    } catch (err) {
      setSubmitState('idle');
      setError(
        err instanceof Error && err.message
          ? err.message
          : `Unable to send your message right now. Please email ${SITE_CONFIG.contactEmail} directly.`
      );
    } finally {
      inFlightRef.current = false;
    }
  }

  function handleReset() {
    inFlightRef.current = false;
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setWebsite('');
    setError(null);
    setSubmittedName('');
    setSubmitState('idle');
  }

  const isSubmitting = submitState === 'submitting';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-fade-in">
      <SeoHead
        title="Contact Us – SmartKit"
        description="Send a message, tool suggestion, or bug report directly to SmartKit. Reach us online or by email."
        path="/contact"
        schemaType="ContactPage"
        schemaName="Contact SmartKit"
      />

      <header className="mb-10 max-w-2xl">
        <p className="text-sm font-medium text-blue-400 mb-3">Contact Us</p>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Get in touch with SmartKit
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed">
          Have a question, tool suggestion, or bug report? Send us a message using the form below or email us directly at{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-blue-400 hover:text-blue-300 underline underline-offset-4 break-all"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 rounded-3xl bg-[#0a1224] border border-slate-800/85 p-6 sm:p-8">
          {submitState === 'sent' ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400 mx-auto">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-white">Message sent</h2>
              <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
                Thank you{submittedName ? `, ${submittedName}` : ''}. Your message has been accepted for delivery to SmartKit. We will reply using the email address you provided.
              </p>
              <div className="pt-3">
                <ResetButton label="Send another message" onClick={handleReset} />
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Honeypot field hidden from human visitors and assistive tech */}
              <div
                aria-hidden="true"
                className="absolute left-[-9999px] top-auto w-px h-px overflow-hidden"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className={labelClassName}>
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    maxLength={LIMITS.nameMax}
                    disabled={isSubmitting}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Your name"
                    autoComplete="name"
                    className={inputClassName}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className={labelClassName}>
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    maxLength={LIMITS.emailMax}
                    disabled={isSubmitting}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={inputClassName}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className={labelClassName}>
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  maxLength={LIMITS.subjectMax}
                  disabled={isSubmitting}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Tool suggestion, bug report, or inquiry"
                  className={inputClassName}
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label htmlFor="contact-message" className={labelClassName + ' mb-0'}>
                    Message
                  </label>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {message.length.toLocaleString()} / {LIMITS.messageMax.toLocaleString()}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  maxLength={LIMITS.messageMax}
                  disabled={isSubmitting}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Describe your question, feedback, or tool idea..."
                  className="w-full rounded-xl bg-[#070c1b] border border-slate-700/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-y disabled:opacity-60"
                  required
                />
              </div>

              <ValidationMessage message={error} />

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed px-6 py-3 text-sm font-semibold text-white transition-colors cursor-pointer electric-glow min-h-[44px]"
                >
                  {isSubmitting && (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  )}
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
                <ResetButton onClick={handleReset} className="min-h-[44px]" />
              </div>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl bg-[#0a1224] border border-slate-800/85 p-6">
            <Mail className="w-5 h-5 text-blue-400 mb-3" aria-hidden="true" />
            <h2 className="text-base font-semibold text-white">Direct email</h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Reach SmartKit directly by email:
            </p>
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="mt-2 inline-block text-sm font-medium text-blue-400 hover:text-blue-300 underline underline-offset-4 break-all"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </div>

          <div className="rounded-2xl bg-[#0a1224] border border-slate-800/85 p-6">
            <MessageSquare className="w-5 h-5 text-blue-400 mb-3" aria-hidden="true" />
            <h2 className="text-base font-semibold text-white">What to include</h2>
            <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
              For bug reports, share the tool name, inputs used, expected output, and your browser or device type so issues can be reproduced quickly.
            </p>
          </div>

          <div className="rounded-2xl bg-[#0a1224] border border-slate-800/85 p-6">
            <ShieldCheck className="w-5 h-5 text-blue-400 mb-3" aria-hidden="true" />
            <h2 className="text-base font-semibold text-white">Privacy note</h2>
            <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
              Avoid entering sensitive passwords or private financial documents into contact forms. Review our{' '}
              <Link to="/privacy-policy" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">
                Privacy Policy
              </Link>{' '}
              for details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

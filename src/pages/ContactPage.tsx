import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info, Mail, MessageSquare, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/site';
import {
  CopyButton,
  DownloadButton,
  ResetButton,
  ValidationMessage,
  downloadTextFile,
  inputClassName,
  labelClassName,
} from '../components/ToolActions';

type SubmitState = 'idle' | 'submitting' | 'sent' | 'prepared';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const formattedMessage = [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Subject: ${subject.trim()}`,
    '',
    message.trim(),
  ].join('\n');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (subject.trim().length < 3) {
      setError('Please enter a subject of at least 3 characters.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please enter a message of at least 10 characters.');
      return;
    }

    setError(null);

    // Real submission only when an actual backend/form endpoint is configured.
    if (SITE_CONFIG.contactFormEndpoint) {
      setSubmitState('submitting');
      try {
        const response = await fetch(SITE_CONFIG.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
          }),
        });
        if (!response.ok) {
          throw new Error('The contact service returned an error. Please try again later.');
        }
        setSubmitState('sent');
      } catch (err) {
        setSubmitState('idle');
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to send your message right now. Please try again later.'
        );
      }
      return;
    }

    // No backend or email service is configured: never falsely claim delivery.
    setSubmitState('prepared');
  }

  function handleReset() {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setError(null);
    setSubmitState('idle');
  }

  const mailtoHref = SITE_CONFIG.contactEmail
    ? `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
        `[SmartKit] ${subject.trim()}`
      )}&body=${encodeURIComponent(formattedMessage)}`
    : null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-fade-in">
      <SeoHead
        title="Contact Us – SmartKit"
        description="Prepare a message, tool suggestion, or bug report for SmartKit. Review our current contact setup and privacy practices."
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
          Have a question, tool suggestion, or bug report? Email us directly or use the form below to validate and prepare a ready-to-send email draft in your browser.
        </p>
      </header>

      {!SITE_CONFIG.contactFormEndpoint && SITE_CONFIG.contactEmail && (
        <div
          role="note"
          className="mb-8 rounded-2xl bg-[#0b152d] border border-blue-500/30 p-5 flex items-start gap-3.5 text-sm text-slate-300"
        >
          <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            This form works locally in your browser to format and validate your message as an email draft. It does not transmit data to a server—click <strong className="text-white">Prepare Email Draft</strong> to open it in your email app addressed to{' '}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="text-blue-400 hover:text-blue-300 underline underline-offset-4"
            >
              {SITE_CONFIG.contactEmail}
            </a>
            , or copy the text directly.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 rounded-3xl bg-[#0a1224] border border-slate-800/85 p-6 sm:p-8">
          {submitState === 'sent' ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400 mx-auto">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-white">Message sent</h2>
              <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
                Thank you, {name.trim()}. Your message has been submitted to the configured contact endpoint.
              </p>
              <div className="pt-3">
                <ResetButton label="Write another message" onClick={handleReset} />
              </div>
            </div>
          ) : submitState === 'prepared' ? (
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400 shrink-0">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Email draft ready
                  </h2>
                  <p className="mt-1 text-sm text-slate-400 leading-relaxed">
                    Your draft has been formatted locally and has not been sent yet. Open it in your email app to send it to{' '}
                    {SITE_CONFIG.contactEmail ?? 'SmartKit'}, or copy or download the text below.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#070c1b] border border-slate-800/90 p-4">
                <pre className="whitespace-pre-wrap break-words font-mono text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {formattedMessage}
                </pre>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {mailtoHref && (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 border border-blue-500/60 px-4 py-2 text-sm font-medium text-white transition-colors min-h-[40px] electric-glow"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open in Email App</span>
                  </a>
                )}
                <CopyButton text={formattedMessage} label="Copy Message" variant={mailtoHref ? 'secondary' : 'primary'} />
                <DownloadButton
                  label="Download .txt"
                  onClick={() => downloadTextFile('smartkit-message.txt', formattedMessage)}
                />
                <ResetButton label="Edit or Start Over" onClick={() => setSubmitState('idle')} />
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className={labelClassName}>
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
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
                    type="email"
                    value={email}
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
                  type="text"
                  value={subject}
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
                <label htmlFor="contact-message" className={labelClassName}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Describe your question, feedback, or tool idea..."
                  className="w-full rounded-xl bg-[#070c1b] border border-slate-700/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none resize-y"
                  required
                />
              </div>

              <ValidationMessage message={error} />

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex items-center justify-center rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-55 px-6 py-3 text-sm font-semibold text-white transition-colors cursor-pointer electric-glow min-h-[44px]"
                >
                  {submitState === 'submitting'
                    ? 'Sending...'
                    : SITE_CONFIG.contactFormEndpoint
                    ? 'Send Message'
                    : 'Prepare Email Draft'}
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

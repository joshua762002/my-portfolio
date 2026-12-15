import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { DEVELOPER } from '../data/portfolio';
import Reveal from './Reveal';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent-backend' }
  | { kind: 'mailto-handoff' }
  | { kind: 'error'; detail: string };

const EMAIL_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    return next;
  };

  const buildMailtoUrl = () => {
    const mailSubject = subject.trim() || `Portfolio Inquiry from ${name.trim()}`;
    const mailBody = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    return `mailto:${DEVELOPER.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    // If a real backend endpoint (e.g. Formspree) is configured via VITE_FORMSPREE_ENDPOINT, submit to it.
    if (EMAIL_ENDPOINT) {
      setSubmitState({ kind: 'submitting' });
      try {
        const res = await fetch(EMAIL_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim() || 'Portfolio Contact',
            message: message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error(`Server responded with status ${res.status}`);
        }
        setSubmitState({ kind: 'sent-backend' });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } catch (err) {
        const detail =
          err instanceof Error ? err.message : 'Unable to reach email service.';
        setSubmitState({ kind: 'error', detail });
      }
      return;
    }

    // No backend configured: do NOT fake a "sent" confirmation.
    // Hand off directly to the visitor's real email client via mailto:.
    window.location.href = buildMailtoUrl();
    setSubmitState({ kind: 'mailto-handoff' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${DEVELOPER.email}`;
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400">
              07 · Contact
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Let&apos;s Connect
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              I&apos;m always open to opportunities, collaborations, and learning experiences. Feel free to reach out!
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {/* Email Card */}
            <Reveal>
              <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${DEVELOPER.email}`}
                  className="flex items-center gap-4 min-w-0 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-blue-300" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono uppercase text-slate-400">
                      Email
                    </div>
                    <div className="text-sm font-medium text-white group-hover:text-blue-300 transition-colors truncate">
                      {DEVELOPER.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </Reveal>

            {/* Phone Card */}
            <Reveal delayMs={60}>
              <a
                href={`tel:${DEVELOPER.phone}`}
                className="glass-card rounded-2xl p-5 flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-violet-300" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase text-slate-400">
                    Phone
                  </div>
                  <div className="text-sm font-medium text-white group-hover:text-violet-300 transition-colors font-mono">
                    {DEVELOPER.phone}
                  </div>
                </div>
              </a>
            </Reveal>

            {/* GitHub Card */}
            <Reveal delayMs={120}>
              <a
                href={DEVELOPER.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-card rounded-2xl p-5 flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0">
                  <Github className="w-5 h-5 text-slate-200 group-hover:text-blue-300 transition-colors" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase text-slate-400">
                    GitHub
                  </div>
                  <div className="text-sm font-medium text-white group-hover:text-blue-300 transition-colors truncate">
                    github.com/{DEVELOPER.githubHandle}
                  </div>
                </div>
              </a>
            </Reveal>

            {/* LinkedIn Card */}
            <Reveal delayMs={180}>
              <a
                href={DEVELOPER.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-card rounded-2xl p-5 flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-400/25 flex items-center justify-center shrink-0">
                  <Linkedin className="w-5 h-5 text-blue-300" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase text-slate-400">
                    LinkedIn
                  </div>
                  <div className="text-sm font-medium text-white group-hover:text-blue-300 transition-colors truncate">
                    {DEVELOPER.linkedinHandle}
                  </div>
                </div>
              </a>
            </Reveal>
          </div>

          {/* Contact Form */}
          <Reveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono text-slate-300 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl bg-[#070910] border border-white/10 focus:border-blue-400 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono text-slate-300 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl bg-[#070910] border border-white/10 focus:border-blue-400 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono text-slate-300 mb-1.5"
                >
                  Subject (Optional)
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship, Collaboration, or Question"
                  className="w-full rounded-xl bg-[#070910] border border-white/10 focus:border-blue-400 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full rounded-xl bg-[#070910] border border-white/10 focus:border-blue-400 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors resize-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {/* Honest submission status feedback */}
              {submitState.kind === 'sent-backend' && (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 p-3.5 text-xs sm:text-sm text-emerald-200 flex items-center gap-2.5">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Your message was delivered successfully. Thank you for reaching out!</span>
                </div>
              )}

              {submitState.kind === 'mailto-handoff' && (
                <div className="rounded-xl bg-blue-500/10 border border-blue-400/30 p-3.5 text-xs sm:text-sm text-blue-200 flex items-start gap-2.5">
                  <Mail className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    No automated mail server is connected yet, so your default email app was opened with your message addressed to{' '}
                    <span className="font-mono underline">{DEVELOPER.email}</span>.
                  </span>
                </div>
              )}

              {submitState.kind === 'error' && (
                <div className="rounded-xl bg-rose-500/10 border border-rose-400/30 p-3.5 text-xs sm:text-sm text-rose-200 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Sending failed ({submitState.detail}). You can email me directly at{' '}
                    <a href={`mailto:${DEVELOPER.email}`} className="underline">
                      {DEVELOPER.email}
                    </a>
                    .
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitState.kind === 'submitting'}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 hover:from-blue-400 hover:to-violet-400 disabled:opacity-60 text-white text-sm font-semibold shadow-[0_0_24px_-8px_rgba(59,130,246,0.75)] transition-all cursor-pointer"
                >
                  <span>
                    {submitState.kind === 'submitting'
                      ? 'Sending...'
                      : EMAIL_ENDPOINT
                      ? 'Send Message'
                      : 'Compose in Email App'}
                  </span>
                  <Send className="w-4 h-4" />
                </button>

                {!EMAIL_ENDPOINT && (
                  <span className="text-[11px] font-mono text-slate-400">
                    Opens your mail client directly (set VITE_FORMSPREE_ENDPOINT to enable server delivery)
                  </span>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

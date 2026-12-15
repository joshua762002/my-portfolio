import { useState, type FormEvent } from 'react';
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
  | { kind: 'success'; emailed: boolean; notice: string }
  | { kind: 'error'; detail: string };

const CONTACT_API_URL =
  (import.meta.env.VITE_CONTACT_API_URL as string | undefined) || '/api/contact';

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

    setSubmitState({ kind: 'submitting' });
    try {
      const res = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        emailed?: boolean;
        notice?: string;
        error?: string;
        fieldErrors?: FormErrors;
      } | null;

      if (!res.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        throw new Error(data?.error || `Server responded with status ${res.status}`);
      }

      setSubmitState({
        kind: 'success',
        emailed: Boolean(data.emailed),
        notice:
          data.notice ||
          'Your inquiry was received by the API server.',
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      const detail =
        err instanceof Error ? err.message : 'Unable to reach the API server.';
      setSubmitState({ kind: 'error', detail });
    }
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
    <section
      id="contact"
      className="py-20 sm:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-red-600 dark:text-red-400">
              07 · Contact
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Let&apos;s Connect
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-slate-300 leading-relaxed">
              I&apos;m always open to opportunities, collaborations, and learning experiences. Feel free to reach out!
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {/* Email Card */}
            <Reveal>
              <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${DEVELOPER.email}`}
                  className="flex items-center gap-4 min-w-0 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-red-500/10 dark:bg-red-500/15 border border-red-500/20 dark:border-red-400/30 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-red-600 dark:text-red-300" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-slate-400">
                      Email
                    </div>
                    <div className="text-sm font-medium text-zinc-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-300 transition-colors truncate">
                      {DEVELOPER.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="p-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-slate-300 shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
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
                <div className="w-11 h-11 rounded-xl bg-rose-500/10 dark:bg-rose-500/15 border border-rose-500/20 dark:border-rose-400/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-rose-600 dark:text-rose-300" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-slate-400">
                    Phone
                  </div>
                  <div className="text-sm font-medium text-zinc-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-300 transition-colors font-mono">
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
                <div className="w-11 h-11 rounded-xl bg-zinc-900/[0.05] dark:bg-white/[0.05] border border-zinc-200 dark:border-white/10 flex items-center justify-center shrink-0">
                  <Github className="w-5 h-5 text-zinc-800 dark:text-slate-200 group-hover:text-red-600 dark:group-hover:text-red-300 transition-colors" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-slate-400">
                    GitHub
                  </div>
                  <div className="text-sm font-medium text-zinc-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-300 transition-colors truncate">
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
                <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 dark:border-red-400/25 flex items-center justify-center shrink-0">
                  <Linkedin className="w-5 h-5 text-red-600 dark:text-red-300" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-slate-400">
                    LinkedIn
                  </div>
                  <div className="text-sm font-medium text-zinc-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-300 transition-colors truncate">
                    {DEVELOPER.linkedinHandle}
                  </div>
                </div>
              </a>
            </Reveal>

            {/* My Location Card */}
            <Reveal delayMs={240}>
              <a
                href={DEVELOPER.mapLinkUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-rose-500/10 dark:bg-rose-500/15 border border-rose-500/20 dark:border-rose-400/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-rose-600 dark:text-rose-300" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono uppercase text-zinc-500 dark:text-slate-400">
                      My Location
                    </div>
                    <div className="text-sm font-medium text-zinc-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-300 transition-colors truncate">
                      Alae, Manolo Fortich, Bukidnon
                    </div>
                  </div>
                </div>
                <ExternalLink
                  className="w-4 h-4 text-zinc-400 dark:text-slate-500 group-hover:text-rose-500 dark:group-hover:text-rose-300 shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          </div>

          {/* Contact Form */}
          <Reveal className="lg:col-span-7 h-full">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-5 h-full flex flex-col justify-between"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono text-zinc-700 dark:text-slate-300 mb-1.5"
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
                    className="w-full rounded-xl bg-[#EFE9E6]/80 dark:bg-[#0A0608] border border-stone-300/80 dark:border-white/10 focus:border-red-700 dark:focus:border-red-400 px-4 py-2.5 text-sm text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-700 dark:text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono text-stone-700 dark:text-slate-300 mb-1.5"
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
                    className="w-full rounded-xl bg-[#EFE9E6]/80 dark:bg-[#0A0608] border border-stone-300/80 dark:border-white/10 focus:border-red-700 dark:focus:border-red-400 px-4 py-2.5 text-sm text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-700 dark:text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono text-stone-700 dark:text-slate-300 mb-1.5"
                >
                  Subject (Optional)
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship, Collaboration, or Question"
                  className="w-full rounded-xl bg-[#EFE9E6]/80 dark:bg-[#0A0608] border border-stone-300/80 dark:border-white/10 focus:border-red-700 dark:focus:border-red-400 px-4 py-2.5 text-sm text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono text-stone-700 dark:text-slate-300 mb-1.5"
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
                  className="w-full rounded-xl bg-[#EFE9E6]/80 dark:bg-[#0A0608] border border-stone-300/80 dark:border-white/10 focus:border-red-700 dark:focus:border-red-400 px-4 py-3 text-sm text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none transition-colors resize-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.message}</p>
                )}
              </div>

              {/* Honest submission status feedback */}
              {submitState.kind === 'success' && (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3.5 text-xs sm:text-sm text-emerald-700 dark:text-emerald-200 flex items-start gap-2.5">
                  <Check className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{submitState.notice}</span>
                </div>
              )}

              {submitState.kind === 'error' && (
                <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 p-3.5 text-xs sm:text-sm text-rose-700 dark:text-rose-200 space-y-2">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      Could not submit via API ({submitState.detail}).
                    </span>
                  </div>
                  <div className="pl-6">
                    <a
                      href={buildMailtoUrl()}
                      className="inline-flex items-center gap-1.5 font-mono text-xs underline hover:text-rose-500"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open in Email App instead</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitState.kind === 'submitting'}
                  className="btn-crimson-shine inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 disabled:opacity-60 text-white text-sm font-semibold shadow-[0_10px_24px_-8px_rgba(220,38,38,0.55)] dark:shadow-[0_0_24px_-8px_rgba(239,68,68,0.8)] transition-all cursor-pointer"
                >
                  <span>
                    {submitState.kind === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                  <Send className="w-4 h-4" />
                </button>

                <span className="text-[11px] font-mono text-zinc-500 dark:text-slate-400">
                  Connected to POST {CONTACT_API_URL}
                </span>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

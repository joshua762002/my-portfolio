import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const PROJECT_TYPES = [
  '0→1 Product Design',
  'Design System',
  'UX Audit & Redesign',
  'Full-Time / Advisory',
];

export default function ContactSection() {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[${selectedType}] Inquiry from ${name || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-3xl bg-gradient-to-b from-[#141419] to-[#0E0E12] border border-white/[0.08] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Info */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#E2C799]">
                  Start a Conversation
                </span>
                <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-[#F4F4F5] leading-[1.08]">
                  Let&apos;s craft something{' '}
                  <span className="font-serif italic font-normal text-[#E2C799]">
                    enduring
                  </span>
                  .
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#9898A3] leading-relaxed">
                  Have a product in motion, a design system bottleneck, or a role in mind? Drop a quick note and I&apos;ll reply within 24 hours.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#1A1A21] hover:bg-[#22222B] border border-white/10 text-xs sm:text-sm text-[#F4F4F5] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#E2C799]" />
                    ) : (
                      <Copy className="w-4 h-4 text-[#9898A3]" />
                    )}
                    <span>{copied ? 'Copied to clipboard' : PROFILE.email}</span>
                  </button>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs sm:text-sm text-[#D4D4DA] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#E2C799]" />
                    <span>Open Mail App</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-white/[0.07] flex flex-wrap gap-4">
                  {PROFILE.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-[#9898A3] hover:text-[#E2C799] transition-colors"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="h-full min-h-[320px] rounded-2xl bg-[#101014] border border-[#E2C799]/30 p-8 flex flex-col justify-center items-start space-y-4">
                  <span className="w-11 h-11 rounded-full bg-[#E2C799]/15 border border-[#E2C799]/35 flex items-center justify-center text-[#E2C799]">
                    <Check className="w-5 h-5" />
                  </span>
                  <h3 className="text-2xl font-medium text-[#F4F4F5]">
                    Brief prepared for {PROFILE.name}
                  </h3>
                  <p className="text-sm text-[#9898A3] max-w-md leading-relaxed">
                    Thanks, <span className="text-[#F4F4F5]">{name}</span>. Click below to send this directly through your email client, or reset to edit your note.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E2C799] hover:bg-[#ecd7b2] text-[#09090B] text-xs font-semibold transition-colors"
                    >
                      <span>Send via Email Client</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="px-5 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 text-xs font-medium text-[#F4F4F5] cursor-pointer"
                    >
                      Write Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl bg-[#0D0D11] border border-white/[0.07] p-6 sm:p-7 space-y-5"
                >
                  {/* Scope Pills */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#9898A3] mb-2.5">
                      Project Focus
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {PROJECT_TYPES.map((type) => {
                        const active = selectedType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setSelectedType(type)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                              active
                                ? 'bg-[#E2C799] border-[#E2C799] text-[#09090B] font-semibold'
                                : 'bg-white/[0.03] border-white/10 text-[#A8A8B3] hover:text-[#F4F4F5]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono text-[#9898A3] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="w-full rounded-xl bg-[#141419] border border-white/10 focus:border-[#E2C799]/60 px-4 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#5F5F69] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono text-[#9898A3] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full rounded-xl bg-[#141419] border border-white/10 focus:border-[#E2C799]/60 px-4 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#5F5F69] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono text-[#9898A3] mb-1.5"
                    >
                      Tell me about your product &amp; timeline
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="We're redesigning our core onboarding and need a lead product designer for Q2..."
                      className="w-full rounded-xl bg-[#141419] border border-white/10 focus:border-[#E2C799]/60 px-4 py-3 text-sm text-[#F4F4F5] placeholder:text-[#5F5F69] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#E2C799] hover:bg-[#ecd7b2] text-[#09090B] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Send Inquiry</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

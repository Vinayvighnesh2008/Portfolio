import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Check, Copy, Mail, Send, Sparkles } from 'lucide-react';
import { useExperience } from '../context/useExperience';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { RevealBlock, SplitTextReveal } from './RevealText';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export const ContactSection: React.FC = () => {
  const { prefersReducedMotion, triggerCompanion, resetCompanion, setCursor, resetCursor } =
    useExperience();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorText, setErrorText] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      triggerCompanion('excited', 'Email copied to clipboard!');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setErrorText('Please complete your name, email, and message before sending.');
      triggerCompanion('curious', 'A few fields need your input');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('error');
      setErrorText('Please enter a valid email address so I can reply.');
      triggerCompanion('curious', 'Check that email format');
      return;
    }

    setErrorText('');
    setStatus('submitting');
    triggerCompanion('focused', 'Transmitting message...');

    window.setTimeout(() => {
      setStatus('success');
      triggerCompanion('excited', 'Message received — thank you!');
    }, 850);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setStatus('idle');
    setErrorText('');
    resetCompanion();
  };

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5">
          <RevealBlock>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-violet-400">
              <Mail className="h-3.5 w-3.5" />
              06 // Start a Project
            </span>
          </RevealBlock>
          <SplitTextReveal
            text="Let's build something unforgettable together."
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          />

          <RevealBlock delay={0.1}>
            <p className="mt-5 text-base leading-relaxed text-slate-400">
              Whether you&apos;re launching an interactive product, leveling up a design system, or
              exploring AI-powered interfaces — I&apos;d love to hear what you&apos;re building.
            </p>
          </RevealBlock>

          {/* Direct Email Copy Card */}
          <RevealBlock delay={0.16}>
            <div className="glass-panel mt-8 rounded-2xl p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                Direct Channel
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  onMouseEnter={() => setCursor('button', 'Mail')}
                  onMouseLeave={resetCursor}
                  className="font-display text-sm font-semibold text-sky-200 transition-colors hover:text-sky-300 sm:text-base"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  onMouseEnter={() => setCursor('button', 'Copy')}
                  onMouseLeave={resetCursor}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </RevealBlock>
        </div>

        {/* Right Interactive Form Column */}
        <div className="lg:col-span-7">
          <RevealBlock delay={0.08}>
            <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl"
              />

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="contact-success"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center py-10 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                      className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 shadow-[0_0_32px_rgba(52,211,153,0.28)]"
                    >
                      <Check className="h-8 w-8" />
                    </motion.div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-white">
                      Transmission Received
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                      Thanks, <span className="text-sky-200">{name}</span>. Your note has been
                      staged cleanly — I&apos;ll get back to you at{' '}
                      <span className="text-sky-200">{email}</span> soon.
                    </p>
                    <MagneticButton
                      onClick={resetForm}
                      cursorLabel="Reset"
                      className="mt-7 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-xs font-semibold text-slate-200 hover:border-sky-400/50"
                    >
                      Send Another Message
                    </MagneticButton>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* Name Field */}
                      <div className="relative">
                        <label
                          htmlFor="contact-name"
                          className={`mb-2 block font-mono text-[11px] uppercase tracking-wider transition-colors ${
                            focusedField === 'name' ? 'text-sky-300' : 'text-slate-400'
                          }`}
                        >
                          Your Name
                        </label>
                        <div className="relative">
                          <input
                            id="contact-name"
                            type="text"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (status === 'error') setStatus('idle');
                            }}
                            onFocus={() => {
                              setFocusedField('name');
                              triggerCompanion('curious', 'Nice to meet you!');
                            }}
                            onBlur={() => setFocusedField(null)}
                            placeholder="Alex Mercer"
                            className="w-full rounded-2xl border border-slate-800 bg-[#040814]/85 px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-sky-400/70 focus:shadow-[0_0_24px_rgba(56,189,248,0.16)]"
                          />
                          {focusedField === 'name' && (
                            <motion.span
                              layoutId="contact-focus-beam"
                              className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-violet-400"
                            />
                          )}
                        </div>
                      </div>

                      {/* Email Field */}
                      <div className="relative">
                        <label
                          htmlFor="contact-email"
                          className={`mb-2 block font-mono text-[11px] uppercase tracking-wider transition-colors ${
                            focusedField === 'email' ? 'text-sky-300' : 'text-slate-400'
                          }`}
                        >
                          Email Address
                        </label>
                        <div className="relative">
                          <input
                            id="contact-email"
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (status === 'error') setStatus('idle');
                            }}
                            onFocus={() => {
                              setFocusedField('email');
                              triggerCompanion('focused', 'Listening for reply channel');
                            }}
                            onBlur={() => setFocusedField(null)}
                            placeholder="alex@studio.dev"
                            className="w-full rounded-2xl border border-slate-800 bg-[#040814]/85 px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-sky-400/70 focus:shadow-[0_0_24px_rgba(56,189,248,0.16)]"
                          />
                          {focusedField === 'email' && (
                            <motion.span
                              layoutId="contact-focus-beam"
                              className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-violet-400"
                            />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Message Field */}
                    <div className="relative">
                      <label
                        htmlFor="contact-message"
                        className={`mb-2 block font-mono text-[11px] uppercase tracking-wider transition-colors ${
                          focusedField === 'message' ? 'text-sky-300' : 'text-slate-400'
                        }`}
                      >
                        Project Details
                      </label>
                      <div className="relative">
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            if (status === 'error') setStatus('idle');
                          }}
                          onFocus={() => {
                            setFocusedField('message');
                            triggerCompanion('excited', 'Tell me about your vision!');
                          }}
                          onBlur={() => setFocusedField(null)}
                          placeholder="Tell me about your product goals, timeline, and interactive vision..."
                          className="w-full resize-none rounded-2xl border border-slate-800 bg-[#040814]/85 px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-sky-400/70 focus:shadow-[0_0_24px_rgba(56,189,248,0.16)]"
                        />
                        {focusedField === 'message' && (
                          <motion.span
                            layoutId="contact-focus-beam"
                            className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-violet-400"
                          />
                        )}
                      </div>
                    </div>

                    {/* Validation Error Banner */}
                    <AnimatePresence>
                      {status === 'error' && errorText && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          role="alert"
                          className="flex items-center gap-2.5 rounded-2xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
                        >
                          <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                          <span>{errorText}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Submit Row */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                        <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                        Typical response within 24 hours
                      </span>

                      <MagneticButton
                        type="submit"
                        disabled={status === 'submitting'}
                        cursorLabel="Send"
                        companionMood="excited"
                        companionLabel="Ready to dispatch!"
                        className="rounded-2xl bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_12px_32px_rgba(56,189,248,0.3)] disabled:opacity-70"
                      >
                        <span className="flex items-center gap-2">
                          {status === 'submitting' ? 'Sending...' : 'Send Message'}
                          <Send className="h-4 w-4" />
                        </span>
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};

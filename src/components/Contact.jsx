import {useState} from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import {PROFILE} from '../data/portfolioData.js';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errorMessage, setErrorMessage] = useState(null);
  const [submissionNotice, setSubmissionNotice] = useState(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMessage(null);
    setSubmissionNotice(null);

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setErrorMessage('Please complete all fields before submitting.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setSubmissionNotice(
      'This portfolio currently runs as a static frontend without an email backend or API service configured, so your message has not been sent automatically. Connect a service (such as Formspree, EmailJS, or a backend route) or configure your contact email in src/data/portfolioData.js to enable live delivery.'
    );
  };

  const handleCopyDraft = async () => {
    const formatted = [
      `Name: ${form.name.trim() || '-'}`,
      `Email: ${form.email.trim() || '-'}`,
      `Subject: ${form.subject.trim() || '-'}`,
      '',
      form.message.trim() || '-',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="bg-[#050811] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-cyan-400 uppercase">
                06. Get In Touch
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                {PROFILE.contactHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {PROFILE.contactDescription}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-800/85 bg-[#0A101F] p-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">Email</p>
                  {PROFILE.isEmailConfigured ? (
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block truncate text-sm font-medium text-white hover:text-cyan-300"
                    >
                      {PROFILE.email}
                    </a>
                  ) : (
                    <p className="mt-0.5 font-mono text-xs text-slate-300">
                      {PROFILE.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-800/85 bg-[#0A101F] p-4">
                <Linkedin className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">LinkedIn</p>
                  {PROFILE.isLinkedinConfigured ? (
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block truncate text-sm font-medium text-white hover:text-cyan-300"
                    >
                      {PROFILE.linkedinUrl}
                    </a>
                  ) : (
                    <p className="mt-0.5 font-mono text-xs text-slate-300">
                      {PROFILE.linkedinUrl}
                    </p>
                  )}
                </div>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 rounded-xl border border-slate-800/85 bg-[#0A101F] p-4 transition-colors hover:border-cyan-500/40"
              >
                <Github className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">GitHub</p>
                  <p className="mt-0.5 truncate text-sm font-medium text-white">
                    {PROFILE.githubUrl}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-800/85 bg-[#0A101F] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">Location</p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-800/85 bg-[#0A101F] p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-300 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, name: e.target.value}))
                    }
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-slate-800 bg-[#060B17] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, email: e.target.value}))
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-800 bg-[#060B17] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-300 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({...prev, subject: e.target.value}))
                  }
                  placeholder="Internship inquiry, collaboration, or project question"
                  className="w-full rounded-lg border border-slate-800 bg-[#060B17] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({...prev, message: e.target.value}))
                  }
                  placeholder="Share details about the opportunity, timeline, or project..."
                  className="w-full rounded-lg border border-slate-800 bg-[#060B17] px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 resize-y"
                />
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs leading-relaxed text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {submissionNotice && (
                <div
                  role="status"
                  className="space-y-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                      aria-hidden="true"
                    />
                    <p>{submissionNotice}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pl-6">
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-500/25 cursor-pointer"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Message Draft Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy Message Draft
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-400">
                  Direct submission requires an email backend or API integration.
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

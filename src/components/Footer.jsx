import {Github, Linkedin, Mail} from 'lucide-react';
import {PROFILE} from '../data/portfolioData.js';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#04070E] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            {PROFILE.footerSignature}
          </p>
          <p className="mt-1 text-xs text-slate-400">{PROFILE.copyright}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-300">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-300"
          >
            <Github className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <span aria-hidden="true" className="text-slate-700">
            ·
          </span>

          {PROFILE.isLinkedinConfigured ? (
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          ) : (
            <a
              href="#contact"
              title={PROFILE.linkedinUrl}
              className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-slate-200"
            >
              <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>LinkedIn (Add URL)</span>
            </a>
          )}

          <span aria-hidden="true" className="text-slate-700">
            ·
          </span>

          {PROFILE.isEmailConfigured ? (
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-300"
            >
              <Mail className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>Email</span>
            </a>
          ) : (
            <a
              href="#contact"
              title={PROFILE.email}
              className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-slate-200"
            >
              <Mail className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>Email (Add Address)</span>
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}

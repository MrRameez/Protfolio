import {BrainCircuit, Code2, Globe} from 'lucide-react';
import {CAREER_INTERESTS, PROFILE} from '../data/portfolioData.js';

const INTEREST_ICONS = {
  python: Code2,
  web: Globe,
  'ai-data': BrainCircuit,
};

const INTEREST_ACCENTS = {
  python: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
  web: 'text-blue-300 bg-blue-500/10 border-blue-500/25',
  'ai-data': 'text-violet-300 bg-violet-500/10 border-violet-500/25',
};

export function About() {
  return (
    <section id="about" className="border-b border-slate-800/70 bg-[#070B16] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-cyan-400 uppercase">
              01. Profile &amp; Focus
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              About Me
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {PROFILE.introQuote}
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-4 rounded-2xl border border-slate-800/80 bg-[#0B1120]/80 p-6 sm:p-8 backdrop-blur-sm">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base leading-relaxed text-slate-300">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CAREER_INTERESTS.map((interest) => {
            const Icon = INTEREST_ICONS[interest.id] ?? Code2;
            const iconStyle =
              INTEREST_ACCENTS[interest.id] ??
              'text-cyan-300 bg-cyan-500/10 border-cyan-500/25';

            return (
              <article
                key={interest.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800/85 bg-[#0A101F] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-slate-700"
              >
                <div>
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${iconStyle}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    {interest.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {interest.summary}
                  </p>
                </div>

                <p className="mt-6 border-t border-slate-800/80 pt-4 text-xs font-medium text-slate-400">
                  {interest.focus}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

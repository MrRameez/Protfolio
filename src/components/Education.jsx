import {Award, CheckCircle2, GraduationCap} from 'lucide-react';
import {CERTIFICATIONS, EDUCATION_TIMELINE} from '../data/portfolioData.js';

export function Education() {
  return (
    <section id="education" className="border-b border-slate-800/70 bg-[#050811] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-cyan-400 uppercase">
            04. Academic Background
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            Education &amp; Training
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Formal education alongside structured technical training in web development.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
              <GraduationCap className="h-5 w-5 text-cyan-400" aria-hidden="true" />
              <span>Education Timeline</span>
            </div>

            <div className="relative mt-6 space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-slate-800">
              {EDUCATION_TIMELINE.map((item) => (
                <div key={item.id} className="relative pl-9">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-5 flex h-6 w-6 items-center justify-center rounded-full border border-cyan-500/40 bg-[#0A101F]"
                  >
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  </span>

                  <article className="rounded-2xl border border-slate-800/85 bg-[#0A101F] p-6 transition-colors hover:border-slate-700">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {item.qualification}
                      </h3>
                      <span className="font-mono text-xs font-medium tabular-nums text-cyan-300">
                        {item.year}
                      </span>
                    </div>

                    <p className="mt-1 text-sm font-medium text-slate-300">
                      {item.institution}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {item.focus}
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
              <Award className="h-5 w-5 text-blue-400" aria-hidden="true" />
              <span>Certifications &amp; Training</span>
            </div>

            <div className="mt-6 space-y-6">
              {CERTIFICATIONS.map((cert) => (
                <article
                  key={cert.id}
                  className="rounded-2xl border border-blue-500/25 bg-[#0A1224] p-6"
                >
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-slate-400">{cert.provider}</span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-cyan-300">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {cert.status}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    {cert.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {cert.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

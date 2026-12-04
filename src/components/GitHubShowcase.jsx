import {ArrowUpRight, FolderGit2, Github} from 'lucide-react';
import {GITHUB_REPOSITORIES, PROFILE} from '../data/portfolioData.js';

export function GitHubShowcase() {
  return (
    <section id="github" className="border-b border-slate-800/70 bg-[#070B16] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-cyan-400 uppercase">
              05. Open Source &amp; Practice
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              GitHub Repositories
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Explore my verified GitHub profile, Python learning progression, and AI &amp; Data
              Science coursework repositories.
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
          >
            <Github className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            Follow @MrRameez
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {GITHUB_REPOSITORIES.map((repo) => (
            <a
              key={repo.id}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-slate-800/85 bg-[#0A101F] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-500/40"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-cyan-300 transition-colors group-hover:border-cyan-500/30">
                    {repo.id === 'profile' ? (
                      <Github className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors">
                  {repo.title}
                </h3>

                <p className="mt-1 font-mono text-xs text-slate-400 break-all">
                  {repo.handle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {repo.description}
                </p>
              </div>

              <p className="mt-6 border-t border-slate-800/80 pt-4 font-mono text-xs text-cyan-300/90">
                {repo.focusAreas.join(' · ')}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

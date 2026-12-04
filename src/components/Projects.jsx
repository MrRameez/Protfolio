import {useEffect, useState} from 'react';
import {ArrowUpRight, ExternalLink, FolderGit2, Github, Info, X} from 'lucide-react';
import {PROFILE, PROJECTS} from '../data/portfolioData.js';

const PROJECT_FILTERS = [
  {id: 'all', label: 'All Projects'},
  {id: 'python-ai', label: 'Python & AI'},
  {id: 'web', label: 'Web Applications'},
];

export function Projects() {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="border-b border-slate-800/70 bg-[#070B16] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-cyan-400 uppercase">
              03. Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Featured Projects
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Practical projects built across Python programming, data analysis, computer vision,
              and modern frontend development.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#0A101F] p-1"
          >
            {PROJECT_FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800/85 bg-[#0A101F] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-slate-700"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                  <span>{project.domainLabel}</span>
                  <span className="font-mono tabular-nums text-slate-500">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-white transition-colors group-hover:text-cyan-300">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <p className="mt-4 text-xs font-mono leading-relaxed text-cyan-300/90">
                  {project.technologies.join(' · ')}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 transition-colors hover:text-cyan-300 cursor-pointer whitespace-nowrap"
                >
                  Project Details
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Live Demo
                    </a>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-cyan-400/60 hover:text-cyan-300 whitespace-nowrap"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub
                    </a>
                  ) : (
                    !project.liveUrl && (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#060B17] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white cursor-pointer whitespace-nowrap"
                      >
                        <Github className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        Repo Link Pending
                      </button>
                    )
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-slate-700/90 bg-[#0A101F] p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs font-medium text-cyan-300">
                  {selectedProject.domainLabel}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-slate-700 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <p className="text-sm leading-relaxed text-slate-300">
                {selectedProject.description}
              </p>

              <div>
                <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Key Focus &amp; Implementation Notes
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.highlights.map((note, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Technologies Used
                </h4>
                <p className="mt-2 font-mono text-xs leading-relaxed text-cyan-300">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#060B17] p-4">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <div className="space-y-2 text-xs leading-relaxed text-slate-300">
                    {selectedProject.liveUrl || selectedProject.githubUrl ? (
                      <p>
                        {selectedProject.liveUrl && selectedProject.githubUrl
                          ? 'Live deployment and GitHub repository are available below.'
                          : selectedProject.liveUrl
                            ? 'Live project demo is available below. Add the dedicated GitHub repository URL in src/data/portfolioData.js when ready.'
                            : 'Repository source code is available directly on GitHub.'}
                      </p>
                    ) : (
                      <p>
                        Individual repository link placeholder is active. Add the verified GitHub
                        URL for <span className="font-semibold text-white">{selectedProject.title}</span>{' '}
                        in <code className="text-cyan-300">src/data/portfolioData.js</code> when ready.
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Open Live Demo
                        </a>
                      )}

                      {selectedProject.githubUrl ? (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                            selectedProject.liveUrl
                              ? 'border border-slate-700 bg-slate-900 text-slate-100 hover:border-cyan-400/50 hover:text-cyan-300'
                              : 'bg-blue-600 text-white hover:bg-blue-500'
                          }`}
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          Open Repository
                        </a>
                      ) : (
                        <a
                          href={PROFILE.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          Visit GitHub Profile
                        </a>
                      )}

                      {selectedProject.relatedRepoUrl &&
                        selectedProject.relatedRepoLabel &&
                        selectedProject.relatedRepoUrl !== selectedProject.githubUrl && (
                          <a
                            href={selectedProject.relatedRepoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                          >
                            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {selectedProject.relatedRepoLabel}
                          </a>
                        )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

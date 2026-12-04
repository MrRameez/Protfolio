import {useState} from 'react';
import {
  Cpu,
  Database,
  Layout,
  LineChart,
  Terminal,
  Wrench,
} from 'lucide-react';
import {SKILL_GROUPS} from '../data/portfolioData.js';

const FILTER_OPTIONS = [
  {id: 'all', label: 'All Capabilities'},
  {id: 'python', label: 'Python'},
  {id: 'web', label: 'Web & Databases'},
  {id: 'ai-data', label: 'AI & Data Science'},
  {id: 'tools', label: 'Tools'},
];

const GROUP_ICONS = {
  'python-dev': Terminal,
  languages: Terminal,
  frontend: Layout,
  'database-backend': Database,
  'data-science': LineChart,
  'ai-ml': Cpu,
  tools: Wrench,
};

export function Skills() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const visibleGroups =
    selectedFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.filterGroup === selectedFilter);

  return (
    <section id="skills" className="border-b border-slate-800/70 bg-[#050811] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-cyan-400 uppercase">
              02. Technical Stack
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Technical Skills
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Core programming foundations, frontend engineering, data analysis workflows, and
              modern AI tooling.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#0A101F] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedFilter(option.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group) => {
            const Icon = GROUP_ICONS[group.id] ?? Terminal;
            const isPythonHighlighted = group.id === 'python-dev';

            return (
              <article
                key={group.id}
                className={`flex flex-col rounded-2xl border p-6 transition-colors duration-200 ${
                  isPythonHighlighted
                    ? 'border-cyan-500/35 bg-[#0A1224] md:col-span-2 lg:col-span-2'
                    : 'border-slate-800/85 bg-[#0A101F] hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isPythonHighlighted
                          ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
                          : 'border-slate-800 bg-slate-900/90 text-blue-300'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {group.category}
                      </h3>
                      <p className="text-xs text-slate-400">{group.summary}</p>
                    </div>
                  </div>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-slate-800/90 bg-[#060B17] px-3.5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-700 hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

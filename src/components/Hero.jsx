import {useState} from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import {HERO_CODE_TABS, PROFILE} from '../data/portfolioData.js';

const TOKEN_COLORS = {
  keyword: 'text-violet-300',
  fn: 'text-cyan-300',
  string: 'text-emerald-300',
  comment: 'text-slate-500',
  type: 'text-blue-300',
  number: 'text-amber-300',
  plain: 'text-slate-200',
};

export function Hero() {
  const [activeTabId, setActiveTabId] = useState(HERO_CODE_TABS[0].id);
  const [copiedCode, setCopiedCode] = useState(false);
  const [linkedinHintOpen, setLinkedinHintOpen] = useState(false);

  const activeTab =
    HERO_CODE_TABS.find((tab) => tab.id === activeTabId) ?? HERO_CODE_TABS[0];

  const handleCopyCode = async () => {
    const rawCode = activeTab.lines
      .map((line) => line.tokens.map((t) => t.text).join(''))
      .join('\n');
    try {
      await navigator.clipboard.writeText(rawCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard unavailable in restricted browser context
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/70 bg-[#050811] bg-grid-pattern"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600/12 via-cyan-500/10 to-violet-600/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-display text-sm font-semibold tracking-[0.16em] text-cyan-300 uppercase">
                {PROFILE.name}
              </p>

              <p className="mt-2 text-sm font-medium text-slate-300 sm:text-base">
                {PROFILE.title}
              </p>

              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                {PROFILE.heroHeadline}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {PROFILE.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  View My Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-cyan-400/60 hover:bg-slate-800/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <Mail className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  Contact Me
                </a>
              </div>
            </div>

            <div className="mt-9 pt-6 border-t border-slate-800/80">
              <div className="flex flex-wrap items-center gap-6 text-sm">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-slate-200 transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                >
                  <Github className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span>GitHub</span>
                  <span className="text-slate-500 font-mono text-xs">/MrRameez</span>
                </a>

                <span aria-hidden="true" className="text-slate-700">
                  ·
                </span>

                {PROFILE.isLinkedinConfigured ? (
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-slate-200 transition-colors hover:text-cyan-300"
                  >
                    <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <div className="relative inline-flex items-center">
                    <button
                      type="button"
                      onClick={() => setLinkedinHintOpen((prev) => !prev)}
                      className="inline-flex items-center gap-2 font-medium text-slate-300 transition-colors hover:text-cyan-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                    >
                      <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <span>LinkedIn</span>
                      <span className="text-xs text-slate-500">(Add URL)</span>
                    </button>

                    {linkedinHintOpen && (
                      <div
                        role="status"
                        className="absolute left-0 bottom-full mb-2 z-20 w-72 rounded-lg border border-slate-700 bg-[#0B1120] p-3 text-xs leading-relaxed text-slate-300 shadow-xl"
                      >
                        LinkedIn URL placeholder is active. Update{' '}
                        <code className="text-cyan-300">linkedinUrl</code> in{' '}
                        <code className="text-cyan-300">src/data/portfolioData.js</code> to link
                        your profile.
                      </div>
                    )}
                  </div>
                )}

                <span aria-hidden="true" className="hidden sm:inline text-slate-700">
                  ·
                </span>

                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <MapPin className="h-4 w-4 text-violet-400" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0A101F]/90 backdrop-blur-md shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between gap-3 border-b border-slate-800/90 bg-[#080D1A] px-4 py-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Code2 className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
                  <span className="truncate font-mono text-xs font-medium text-slate-300">
                    {activeTab.filename}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label="Copy code snippet"
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div
                role="tablist"
                aria-label="Code samples"
                className="flex items-center gap-1 border-b border-slate-800/80 bg-[#070B16] px-3 py-2 overflow-x-auto"
              >
                {HERO_CODE_TABS.map((tab) => {
                  const selected = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        selected
                          ? 'bg-blue-600/20 text-cyan-300 border border-cyan-500/30'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex-1 overflow-x-auto p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-6">
                <table className="w-full border-collapse">
                  <tbody>
                    {activeTab.lines.map((line, lineIndex) => (
                      <tr key={lineIndex} className="align-top">
                        <td
                          aria-hidden="true"
                          className="select-none pr-4 text-right tabular-nums text-slate-600 w-7"
                        >
                          {lineIndex + 1}
                        </td>
                        <td className="whitespace-pre">
                          {line.tokens.length === 0 ? (
                            '\u00A0'
                          ) : (
                            line.tokens.map((token, tokenIndex) => (
                              <span
                                key={tokenIndex}
                                className={TOKEN_COLORS[token.tone] ?? 'text-slate-200'}
                              >
                                {token.text}
                              </span>
                            ))
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-slate-800/80 bg-[#080D1A] px-4 py-2.5 text-xs text-slate-400">
                <span>{activeTab.language}</span>
                <span aria-hidden="true" className="text-slate-700">
                  ·
                </span>
                <span className="truncate">Hands-on project architecture sample</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-800/80 bg-[#0A101F]/70 px-5 py-4">
            <p className="text-xs font-medium text-slate-400">Primary Focus</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              Python &amp; OOP
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/80 bg-[#0A101F]/70 px-5 py-4">
            <p className="text-xs font-medium text-slate-400">Web Stack</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              React.js &amp; Tailwind CSS
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/80 bg-[#0A101F]/70 px-5 py-4">
            <p className="text-xs font-medium text-slate-400">Data &amp; AI</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              EDA, Pandas &amp; YOLO
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/80 bg-[#0A101F]/70 px-5 py-4">
            <p className="text-xs font-medium text-slate-400">Based In</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              Karachi, Pakistan
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

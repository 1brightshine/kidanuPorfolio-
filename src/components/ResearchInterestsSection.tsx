import { RESEARCH_INTERESTS, ResearchInterest } from '../data/portfolioData';

function ResearchDiagram({ type }: { type: ResearchInterest['diagramType'] }) {
  switch (type) {
    case 'airfoil':
      return (
        <svg viewBox="0 0 120 48" fill="none" className="w-24 h-10" aria-hidden="true">
          <path
            d="M10 26 C35 10, 75 18, 110 26 C75 30, 35 32, 10 26 Z"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          <path d="M4 14 Q60 4 116 14" stroke="#94A3B8" strokeOpacity="0.5" strokeDasharray="3 3" />
          <path d="M4 36 Q60 40 116 36" stroke="#94A3B8" strokeOpacity="0.5" strokeDasharray="3 3" />
        </svg>
      );
    case 'cfd':
      return (
        <svg viewBox="0 0 120 48" fill="none" className="w-24 h-10" aria-hidden="true">
          <path d="M8 12 C40 12, 55 8, 112 12" stroke="#38BDF8" strokeWidth="1.3" />
          <path d="M8 24 C38 24, 58 14, 112 24" stroke="#38BDF8" strokeOpacity="0.7" strokeWidth="1.3" />
          <path d="M8 36 C42 36, 58 40, 112 36" stroke="#94A3B8" strokeOpacity="0.6" strokeWidth="1.3" />
          <circle cx="52" cy="24" r="6" stroke="#F8FAFC" strokeOpacity="0.6" strokeWidth="1.2" />
        </svg>
      );
    case 'sustainable':
      return (
        <svg viewBox="0 0 120 48" fill="none" className="w-24 h-10" aria-hidden="true">
          <path d="M12 32 L56 22 L108 12" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M36 27 L48 12" stroke="#94A3B8" strokeWidth="1.2" />
          <path d="M36 27 L52 38" stroke="#94A3B8" strokeWidth="1.2" />
          <circle cx="80" cy="18" r="10" stroke="#38BDF8" strokeOpacity="0.4" strokeDasharray="2 3" />
        </svg>
      );
    case 'vtol':
      return (
        <svg viewBox="0 0 120 48" fill="none" className="w-24 h-10" aria-hidden="true">
          <line x1="20" y1="28" x2="100" y2="28" stroke="#F8FAFC" strokeOpacity="0.8" strokeWidth="1.5" />
          <line x1="30" y1="28" x2="30" y2="12" stroke="#38BDF8" strokeWidth="1.4" />
          <line x1="90" y1="28" x2="90" y2="12" stroke="#38BDF8" strokeWidth="1.4" />
          <line x1="20" y1="12" x2="40" y2="12" stroke="#94A3B8" strokeWidth="1.4" />
          <line x1="80" y1="12" x2="100" y2="12" stroke="#94A3B8" strokeWidth="1.4" />
          <path d="M54 28 L66 28 L60 18 Z" stroke="#38BDF8" strokeWidth="1.3" />
        </svg>
      );
    case 'propulsion':
      return (
        <svg viewBox="0 0 120 48" fill="none" className="w-24 h-10" aria-hidden="true">
          <path d="M12 16 H48 L62 21 L82 12 V36 L62 27 L48 32 H12 Z" stroke="#94A3B8" strokeWidth="1.4" />
          <path d="M84 20 L108 16 M84 24 H114 M84 28 L108 32" stroke="#38BDF8" strokeWidth="1.4" />
        </svg>
      );
    case 'orbital':
      return (
        <svg viewBox="0 0 120 48" fill="none" className="w-24 h-10" aria-hidden="true">
          <circle cx="60" cy="24" r="9" stroke="#94A3B8" strokeWidth="1.3" />
          <ellipse
            cx="60"
            cy="24"
            rx="44"
            ry="14"
            transform="rotate(-14 60 24)"
            stroke="#38BDF8"
            strokeWidth="1.3"
          />
          <circle cx="96" cy="14" r="2.5" fill="#38BDF8" />
        </svg>
      );
    case 'mdo':
      return (
        <svg viewBox="0 0 120 48" fill="none" className="w-24 h-10" aria-hidden="true">
          <rect x="14" y="14" width="22" height="20" rx="2" stroke="#94A3B8" strokeWidth="1.3" />
          <rect x="49" y="14" width="22" height="20" rx="2" stroke="#38BDF8" strokeWidth="1.3" />
          <rect x="84" y="14" width="22" height="20" rx="2" stroke="#94A3B8" strokeWidth="1.3" />
          <path d="M36 24 H49 M71 24 H84" stroke="#38BDF8" strokeWidth="1.3" />
        </svg>
      );
  }
}

export function ResearchInterestsSection() {
  return (
    <section
      id="research"
      className="bg-[#07111F] text-[#F8FAFC] py-20 lg:py-24 border-b border-slate-800 blueprint-grid-dark"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono tracking-wider text-[#38BDF8] mb-3">
            08. Research Agenda &amp; Graduate Focus
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] text-balance mb-4">
            Aerospace Research Interests
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Core scientific inquiries guiding my final-year engineering study, graduate research preparation, and technical curiosity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESEARCH_INTERESTS.map((interest, idx) => (
            <article
              key={interest.id}
              className="border border-slate-800 bg-[#0B192C]/90 rounded-lg p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800/80">
                  <span className="text-xs font-mono text-slate-400">
                    0{idx + 1}
                  </span>
                  <ResearchDiagram type={interest.diagramType} />
                </div>

                <h3 className="font-display text-lg font-bold text-[#F8FAFC] mb-2.5">
                  {interest.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {interest.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

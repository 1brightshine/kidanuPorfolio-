import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { AEROSPACE_PROJECTS, AerospaceProject } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectDetailModalProps {
  project: AerospaceProject | null;
  onClose: () => void;
  onSelectProject: (project: AerospaceProject) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onSelectProject,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = AEROSPACE_PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    AEROSPACE_PROJECTS[
      (currentIdx - 1 + AEROSPACE_PROJECTS.length) % AEROSPACE_PROJECTS.length
    ];
  const nextProject =
    AEROSPACE_PROJECTS[(currentIdx + 1) % AEROSPACE_PROJECTS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-50 bg-[#07111F]/80 backdrop-blur-sm overflow-y-auto"
    >
      <div className="min-h-screen px-4 py-8 sm:px-6 lg:py-12 flex items-start justify-center">
        <div className="w-full max-w-[1040px] bg-white border border-slate-200 rounded-lg overflow-hidden shadow-2xl">
          {/* Top Dossier Bar */}
          <div className="px-6 sm:px-8 py-4 bg-[#07111F] text-[#F8FAFC] flex items-center justify-between gap-4 border-b border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </button>

            <span className="text-xs font-mono text-slate-400 hidden sm:inline">
              Project {project.index} · {project.category}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project detail view"
              className="w-9 h-9 rounded-md inline-flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Visual Banner */}
          <div className="relative aspect-[16/9] max-h-[440px] w-full bg-[#07111F] overflow-hidden">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              title={project.title}
              darkSurface
              className="w-full h-full object-cover"
            />
          </div>

          {/* Dossier Body */}
          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-500 mb-3">
              <span className="text-[#123B63] font-medium">
                Project {project.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.stage}</span>
              <span aria-hidden="true">·</span>
              <span>Tools: {project.tools.join(', ')}</span>
            </div>

            <h2
              id="project-detail-title"
              className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#07111F] text-balance mb-5"
            >
              {project.title}
            </h2>

            {project.liveUrl && (
              <div className="mb-6 p-4 bg-[#07111F] text-[#F8FAFC] rounded-lg border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#38BDF8]">
                    Live Internship Web Application
                  </p>
                  <p className="text-sm font-medium text-slate-200 mt-0.5 break-all">
                    {project.liveUrl}
                  </p>
                </div>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#07111F] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{project.liveLabel || 'Launch Web App'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-8">
              {project.engineeringOverview}
            </p>

            {/* Technical Breakdown Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-200">
              <div>
                <h3 className="font-display text-base font-bold text-[#07111F] mb-3">
                  Engineering Objectives
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                  {project.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#123B63] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-base font-bold text-[#07111F] mb-3">
                  Methodology &amp; Analysis Approach
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                  {project.methodology.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#123B63] mt-0.5 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 pt-8 border-t border-slate-200">
              <div>
                <h3 className="font-display text-base font-bold text-[#07111F] mb-3">
                  Core Technical Focus
                </h3>
                <p className="text-sm text-slate-700">
                  {project.focusAreas.join(' · ')}
                </p>
              </div>

              <div>
                <h3 className="font-display text-base font-bold text-[#07111F] mb-3">
                  Scope &amp; Deliverables
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  {project.deliverables.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Project Stepper Footer */}
            <div className="mt-10 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#07111F] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span className="truncate max-w-[160px] sm:max-w-xs">
                  {prevProject.shortTitle}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#123B63] hover:text-[#38BDF8] transition-colors cursor-pointer"
              >
                <span className="truncate max-w-[160px] sm:max-w-xs">
                  {nextProject.shortTitle}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

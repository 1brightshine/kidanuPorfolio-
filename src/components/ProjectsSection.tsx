import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  AEROSPACE_PROJECTS,
  AerospaceProject,
  ProjectCategory,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  onSelectProject: (project: AerospaceProject) => void;
}

const FILTER_TABS: ProjectCategory[] = [
  'All',
  'Aerodynamics & UAVs',
  'Space & Propulsion',
  'Structures & Modeling',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? AEROSPACE_PROJECTS
      : AEROSPACE_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="bg-white py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-[#123B63] mb-3">
              03. Selected Engineering Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#07111F] text-balance mb-4">
              Featured Aerospace Engineering Projects
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Academic designs, computational investigations, orbital mission simulations, and ongoing UAV concepts—distinguishing completed studies from active development.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start lg:self-auto"
          >
            {FILTER_TABS.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8] ${
                    isActive
                      ? 'bg-[#07111F] text-[#F8FAFC]'
                      : 'text-slate-600 hover:text-[#07111F] hover:bg-white/70'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group border border-slate-200 bg-white rounded-lg overflow-hidden flex flex-col transition-colors duration-150 hover:border-slate-300"
            >
              {/* 4:3 Visual Frame */}
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Inspect technical details for ${project.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#38BDF8]"
              >
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  title={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>

              {/* Card Body */}
              <div className="p-7 flex-1 flex flex-col">
                {/* Clean Unboxed Metadata Line */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-500 mb-3">
                  <span className="text-[#123B63] font-medium">
                    Project {project.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.stage}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.tools.join(' / ')}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#07111F] tracking-tight mb-3">
                  {project.title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-600 mb-5">
                  {project.summary}
                </p>

                {project.liveUrl && (
                  <div className="mb-5 p-3.5 bg-[#F8FAFC] border border-slate-200 rounded-md flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-[#123B63]">
                        Internship Project Web Application
                      </p>
                      <p className="text-xs font-mono text-slate-600 truncate">
                        {project.liveUrl}
                      </p>
                    </div>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#07111F] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{project.liveLabel || 'Open Live App'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}

                {/* Focus Areas as Clean Inline List */}
                <div className="mt-auto pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    <span className="font-medium text-slate-700">Focus: </span>
                    {project.focusAreas.join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123B63] hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] rounded"
                  >
                    <span>Technical Brief</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

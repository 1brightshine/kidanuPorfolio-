import { Cpu, Layers, Wind } from 'lucide-react';
import { EXPERTISE_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  aerospace: Wind,
  computational: Cpu,
  software: Layers,
} as const;

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="bg-[#F8FAFC] py-20 lg:py-24 border-b border-slate-200 blueprint-grid-light"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono tracking-wider text-[#123B63] mb-3">
            02. Technical Capabilities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#07111F] text-balance mb-4">
            Core Engineering &amp; Computational Competencies
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Foundational training across flight physics, numerical simulation, and industry-standard aerospace modeling environments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {EXPERTISE_CATEGORIES.map((category) => {
            const IconComponent =
              CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ?? Wind;

            return (
              <div
                key={category.id}
                className="bg-white border border-slate-200 rounded-lg p-7 flex flex-col"
              >
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
                  <div>
                    <p className="text-xs font-mono text-slate-400 mb-1">
                      {category.index}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#07111F]">
                      {category.title}
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-md bg-[#F8FAFC] border border-slate-200 flex items-center justify-center text-[#123B63] shrink-0">
                    <IconComponent className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mt-4 mb-6">
                  {category.subtitle}
                </p>

                <ul className="divide-y divide-slate-100 mt-auto">
                  {category.items.map((item) => (
                    <li key={item.name} className="py-3.5 first:pt-0 last:pb-0">
                      <p className="text-sm font-semibold text-[#07111F]">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

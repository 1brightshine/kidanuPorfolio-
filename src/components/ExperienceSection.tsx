import { Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-[#F8FAFC] py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono tracking-wider text-[#123B63] mb-3">
            05. Industry &amp; Institutional Placements
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#07111F] text-balance mb-4">
            Professional &amp; Research Experience
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Applied aerospace attachments across space science research, civil aviation oversight, flight service operations, and multidisciplinary UAV leadership.
          </p>
        </div>

        <div className="relative space-y-6">
          {/* Vertical hairline axis on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[13.5rem] top-4 bottom-4 w-px bg-slate-200"
          />

          {EXPERIENCE_TIMELINE.map((item) => (
            <article
              key={item.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              {/* Date & Location Column */}
              <div className="md:col-span-3 pt-1 md:pr-6 md:text-right">
                <p className="inline-flex md:justify-end items-center gap-1.5 text-xs font-mono font-medium text-[#123B63]">
                  <Calendar className="w-3.5 h-3.5 md:hidden" aria-hidden="true" />
                  <span>{item.period}</span>
                </p>
                <p className="flex md:justify-end items-center gap-1 text-xs text-slate-500 mt-1">
                  <MapPin className="w-3 h-3" aria-hidden="true" />
                  <span>{item.location}</span>
                </p>
              </div>

              {/* Card Content Column */}
              <div className="md:col-span-9 bg-white border border-slate-200 rounded-lg p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#07111F]">
                    {item.organization}
                  </h3>
                  <span className="text-xs font-mono text-slate-500">
                    {item.role}
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed mb-4">
                  {item.summary}
                </p>

                <ul className="space-y-1.5 text-sm text-slate-600 border-t border-slate-100 pt-4">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#123B63] mt-0.5 shrink-0">
                        —
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

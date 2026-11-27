import { BookOpen, Compass, Users } from 'lucide-react';
import { LEADERSHIP_ROLES } from '../data/portfolioData';

const ROLE_ICONS = [Compass, BookOpen, Users] as const;

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="bg-white py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono tracking-wider text-[#123B63] mb-3">
            06. Campus &amp; Technical Stewardship
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#07111F] text-balance mb-4">
            Leadership &amp; Extracurricular Activities
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Building student engineering culture, peer aerospace research communities, and technical communication initiatives at Bahir Dar University.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {LEADERSHIP_ROLES.map((item, idx) => {
            const IconComponent = ROLE_ICONS[idx % ROLE_ICONS.length];

            return (
              <article
                key={item.id}
                className="border border-slate-200 bg-[#F8FAFC] rounded-lg p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="text-xs font-mono text-[#123B63]">
                      0{idx + 1} · {item.scope}
                    </span>
                    <IconComponent
                      className="w-5 h-5 text-[#123B63] shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#07111F] mb-1.5">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-[#123B63] mb-4">
                    {item.organization}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

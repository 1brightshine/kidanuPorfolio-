import { Award, GraduationCap } from 'lucide-react';
import {
  ACHIEVEMENTS_AND_CREDENTIALS,
  PERSONAL_PROFILE,
} from '../data/portfolioData';

export function EducationAchievementsSection() {
  return (
    <section
      id="education"
      className="bg-[#F8FAFC] py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono tracking-wider text-[#123B63] mb-3">
            07. Academic Credentials &amp; Distinctions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#07111F] text-balance mb-4">
            Education &amp; Academic Achievements
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Formal aerospace engineering education paired with technical certificates, engineering competitions, and research involvement.
          </p>
        </div>

        {/* Academic Timeline Block */}
        <div className="bg-white border border-slate-200 rounded-lg p-7 sm:p-9 mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-md bg-[#07111F] text-[#38BDF8] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-mono text-slate-500">
                  Undergraduate Degree Program
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#07111F] mt-0.5">
                  Bahir Dar University — BSc Aerospace Engineering
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Bahir Dar, Ethiopia · Final-Year Aerospace Engineering Student
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-6 shrink-0">
              <div>
                <p className="text-xs font-mono text-slate-500">
                  Expected Graduation
                </p>
                <p className="text-base font-mono font-semibold text-[#07111F] mt-0.5">
                  {PERSONAL_PROFILE.expectedGraduation}
                </p>
              </div>
              <div className="pl-6 border-l border-slate-200">
                <p className="text-xs font-mono text-slate-500">Cumulative GPA</p>
                <p className="text-base font-mono font-semibold text-[#123B63] mt-0.5">
                  {PERSONAL_PROFILE.cgpa}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-600">
            <div>
              <p className="font-semibold text-[#07111F] mb-1">
                Core Aero-Propulsion &amp; Flow
              </p>
              <p>
                Aerodynamics, Fluid Dynamics, Compressible Flow, Propulsion Systems, and Wind Tunnel Experimentation.
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#07111F] mb-1">
                Structures &amp; Flight Vehicles
              </p>
              <p>
                Aerospace Structures, Thin-Walled Wing Box Mechanics, Aircraft Design, UAV Systems, and Flight Mechanics.
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#07111F] mb-1">
                Numerical &amp; Space Systems
              </p>
              <p>
                Computational Fluid Dynamics, Finite Element Analysis, Orbital Mechanics, and MATLAB Engineering Modeling.
              </p>
            </div>
          </div>
        </div>

        {/* Separate Credentials & Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS_AND_CREDENTIALS.map((group) => (
            <div
              key={group.id}
              className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col"
            >
              <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 mb-4">
                <Award
                  className="w-4 h-4 text-[#123B63] shrink-0"
                  aria-hidden="true"
                />
                <h3 className="font-display text-base font-bold text-[#07111F]">
                  {group.category}
                </h3>
              </div>

              <div className="space-y-4">
                {group.items.map((item, idx) => (
                  <div key={idx}>
                    <p className="text-sm font-semibold text-[#07111F] leading-snug">
                      {item.title}
                    </p>
                    <p className="text-xs font-mono text-[#123B63] mt-1">
                      {item.issuerOrContext}
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed mt-1">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

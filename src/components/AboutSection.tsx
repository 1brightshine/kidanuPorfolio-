import { GraduationCap, Target } from 'lucide-react';
import { PERSONAL_PROFILE } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-mono tracking-wider text-[#123B63] mb-3">
              01. Biography &amp; Engineering Perspective
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#07111F] text-balance mb-8">
              Transforming Aerospace Theory into Analytical &amp; Practical Systems
            </h2>

            <div className="space-y-5 text-base leading-[1.75] text-slate-700 max-w-[68ch]">
              {PERSONAL_PROFILE.aboutNarrative.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Academic & Objective Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-slate-200 bg-[#F8FAFC] rounded-lg p-7">
              <div className="flex items-center gap-2.5 text-[#123B63] mb-5">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-[#07111F]">
                  Academic Standing
                </h3>
              </div>

              <dl className="divide-y divide-slate-200 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Program</dt>
                  <dd className="font-medium text-[#07111F] text-right">
                    {PERSONAL_PROFILE.degree}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Institution</dt>
                  <dd className="font-medium text-[#07111F] text-right">
                    Bahir Dar University
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Location</dt>
                  <dd className="font-medium text-[#07111F] text-right">
                    Ethiopia
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Expected Graduation</dt>
                  <dd className="font-mono font-medium text-[#07111F] text-right">
                    {PERSONAL_PROFILE.expectedGraduation}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">CGPA</dt>
                  <dd className="font-mono font-semibold text-[#123B63] text-right">
                    {PERSONAL_PROFILE.cgpa}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border border-slate-200 bg-white rounded-lg p-7">
              <div className="flex items-center gap-2.5 text-[#123B63] mb-3">
                <Target className="w-5 h-5" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-[#07111F]">
                  Professional Objective
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                {PERSONAL_PROFILE.objective}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

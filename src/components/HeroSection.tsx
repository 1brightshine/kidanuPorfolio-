import { motion } from 'motion/react';
import { ArrowDownRight, Download, Mail, MapPin } from 'lucide-react';
import { PERSONAL_PROFILE } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { downloadCvPdf } from '../utils/downloadCv';

interface HeroSectionProps {
  onOpenCV: () => void;
}

export function HeroSection({ onOpenCV }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#07111F] text-[#F8FAFC] pt-24 pb-12 lg:pt-28 lg:pb-16 overflow-hidden blueprint-grid-dark"
    >
      {/* Subtle Architectural Orbital Arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
      >
        <ellipse
          cx="980"
          cy="380"
          rx="580"
          ry="240"
          transform="rotate(-14 980 380)"
          stroke="#38BDF8"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <ellipse
          cx="980"
          cy="380"
          rx="420"
          ry="165"
          transform="rotate(-14 980 380)"
          stroke="#94A3B8"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="620"
          x2="1440"
          y2="620"
          stroke="#38BDF8"
          strokeOpacity="0.08"
          strokeWidth="1"
        />
      </svg>

      <div className="relative max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Engineering Identity & Headline */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              {/* Unboxed Metadata Line */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono tracking-wide text-[#94A3B8] mb-6">
                <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{PERSONAL_PROFILE.location}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{PERSONAL_PROFILE.academicStatus}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-[#F8FAFC] text-balance mb-6">
                {PERSONAL_PROFILE.headline}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl mb-5">
                {PERSONAL_PROFILE.heroSupportingText}
              </p>

              <p className="text-xs sm:text-sm font-mono text-[#94A3B8] leading-relaxed max-w-xl mb-8">
                {PERSONAL_PROFILE.title}
              </p>
            </div>

            {/* Primary & Secondary Action Controls */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#07111F] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_PROFILE.cvFilePath}
                download="Kidanu_Awoke_CV.pdf"
                onClick={(e) => {
                  e.preventDefault();
                  void downloadCvPdf(
                    PERSONAL_PROFILE.cvFilePath,
                    'Kidanu_Awoke_CV.pdf'
                  );
                }}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F8FAFC] bg-[#123B63]/60 hover:bg-[#123B63] border border-slate-600/70 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <Download className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                <span>Download My CV</span>
              </a>

              <button
                type="button"
                onClick={onOpenCV}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-300 hover:text-[#F8FAFC] border border-slate-700/80 hover:border-slate-500 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <span>Preview CV</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-300 hover:text-[#F8FAFC] border border-slate-700/80 hover:border-slate-500 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
              >
                <Mail className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Balanced Dual Visual Showcase (Portrait + Aerodynamic CFD) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch"
          >
            {/* Personal Portrait Card */}
            <figure className="sm:col-span-5 flex flex-col border border-slate-700/70 bg-[#0B192C] rounded-lg overflow-hidden">
              <div className="relative aspect-[3/4] sm:flex-1 overflow-hidden">
                <ResilientImage
                  src={PERSONAL_PROFILE.portraitImage}
                  alt="Kidanu Awoke — Aerospace Engineering Student portrait placeholder"
                  title="Kidanu Awoke"
                  darkSurface
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07111F]/90 via-[#07111F]/40 to-transparent pointer-events-none" />
                <figcaption className="absolute inset-x-0 bottom-0 p-3.5">
                  <p className="text-sm font-semibold text-[#F8FAFC] leading-tight">
                    {PERSONAL_PROFILE.name}
                  </p>
                  <p className="text-[11px] font-mono text-slate-300 mt-0.5">
                    Portrait Placeholder · BDU
                  </p>
                </figcaption>
              </div>
            </figure>

            {/* Aerodynamic Visualization Frame */}
            <figure className="sm:col-span-7 flex flex-col border border-slate-700/70 bg-[#0B192C] rounded-lg overflow-hidden">
              <div className="relative aspect-[4/3] sm:flex-1 overflow-hidden">
                <ResilientImage
                  src={PERSONAL_PROFILE.heroAeroImage}
                  alt="Subsonic wind tunnel aerodynamic streamline visualization over sleek UAV airframe"
                  title="Aerodynamic Streamline Study"
                  darkSurface
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#07111F]/95 via-[#07111F]/45 to-transparent pointer-events-none" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-mono text-[#38BDF8]">
                      Aerodynamic &amp; Computational Focus
                    </p>
                    <p className="text-sm font-medium text-[#F8FAFC] mt-0.5">
                      Laminar Flow, UAV Systems &amp; Propulsion
                    </p>
                  </div>
                </figcaption>
              </div>
            </figure>
          </motion.div>
        </div>

        {/* Full-Width Academic & Engineering Baseline Strip */}
        <div className="mt-12 pt-8 border-t border-slate-800/90 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-mono text-[#94A3B8]">Institution</p>
            <p className="text-sm sm:text-base font-medium text-[#F8FAFC] mt-1">
              Bahir Dar University
            </p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#94A3B8]">Degree Program</p>
            <p className="text-sm sm:text-base font-medium text-[#F8FAFC] mt-1">
              BSc Aerospace Engineering
            </p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#94A3B8]">Expected Graduation</p>
            <p className="text-sm sm:text-base font-mono font-medium text-[#F8FAFC] mt-1">
              {PERSONAL_PROFILE.expectedGraduation}
            </p>
          </div>
          <div>
            <p className="text-xs font-mono text-[#94A3B8]">Cumulative GPA</p>
            <p className="text-sm sm:text-base font-mono font-medium text-[#38BDF8] mt-1">
              {PERSONAL_PROFILE.cgpa}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

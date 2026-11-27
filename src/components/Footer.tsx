import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PERSONAL_PROFILE } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Experience', href: '#experience' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Education', href: '#education' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#07111F] text-[#F8FAFC] border-t border-slate-800">
      <div className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-800/80">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-[#F8FAFC]">
              Kidanu Awoke | Aerospace Engineering
            </p>
            <p className="text-sm text-[#94A3B8] mt-1">
              Designed with curiosity. Engineered for flight.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PERSONAL_PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-[#38BDF8] transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={PERSONAL_PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-[#38BDF8] transition-colors"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${PERSONAL_PROFILE.links.email}`}
              aria-label="Send email to Kidanu Awoke"
              className="inline-flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-[#38BDF8] transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{PERSONAL_PROFILE.links.email}</span>
            </a>

            <a
              href={`tel:${PERSONAL_PROFILE.links.telephone}`}
              aria-label="Call Kidanu Awoke"
              className="inline-flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-[#38BDF8] transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{PERSONAL_PROFILE.links.telephone}</span>
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-slate-400 hover:text-[#F8FAFC] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-xs font-mono text-slate-500">
            © {new Date().getFullYear()} {PERSONAL_PROFILE.name} · Bahir Dar University, Ethiopia
          </p>
        </div>
      </div>
    </footer>
  );
}

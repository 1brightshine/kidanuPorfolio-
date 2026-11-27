import { useState, useEffect, type MouseEvent } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PERSONAL_PROFILE } from '../data/portfolioData';
import { downloadCvPdf } from '../utils/downloadCv';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Experience', href: '#experience' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const handleDownloadClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    void downloadCvPdf(PERSONAL_PROFILE.cvFilePath, 'Kidanu_Awoke_CV.pdf');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#07111F]/95 backdrop-blur-md border-slate-800/80 text-[#F8FAFC]'
          : 'bg-[#07111F]/80 backdrop-blur-sm border-white/10 text-[#F8FAFC]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-lg font-semibold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8] rounded"
        >
          {PERSONAL_PROFILE.name}
        </a>

        {/* Zone 2: Single-line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-300"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#38BDF8] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-150 after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PERSONAL_PROFILE.cvFilePath}
            download="Kidanu_Awoke_CV.pdf"
            onClick={handleDownloadClick}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-[#07111F] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-slate-200 hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#07111F] border-b border-slate-800 px-6 py-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-2.5 text-sm font-medium text-slate-200 hover:text-[#38BDF8] border-b border-slate-800/60 last:border-b-0 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PERSONAL_PROFILE.cvFilePath}
              download="Kidanu_Awoke_CV.pdf"
              onClick={handleDownloadClick}
              className="mt-4 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#07111F] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-md transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

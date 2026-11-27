import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Flight & Aviation',
  'Space Science',
  'Propulsion & Hardware',
  'Innovation & Camps',
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!lightboxItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = visibleItems.findIndex((item) => item.id === lightboxItem.id);
        if (idx !== -1) {
          setLightboxItem(visibleItems[(idx + 1) % visibleItems.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = visibleItems.findIndex((item) => item.id === lightboxItem.id);
        if (idx !== -1) {
          setLightboxItem(
            visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length]
          );
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxItem, visibleItems]);

  const activeLightboxIdx = lightboxItem
    ? visibleItems.findIndex((item) => item.id === lightboxItem.id)
    : -1;

  const showPrevious = () => {
    if (activeLightboxIdx === -1) return;
    setLightboxItem(
      visibleItems[
        (activeLightboxIdx - 1 + visibleItems.length) % visibleItems.length
      ]
    );
  };

  const showNext = () => {
    if (activeLightboxIdx === -1) return;
    setLightboxItem(visibleItems[(activeLightboxIdx + 1) % visibleItems.length]);
  };

  return (
    <section
      id="gallery"
      className="bg-[#07111F] text-[#F8FAFC] py-20 lg:py-24 border-b border-slate-800 blueprint-grid-dark"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-[#38BDF8] mb-3">
              04. Aerospace Career &amp; Life Moments
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] text-balance mb-4">
              Aerospace Life Gallery
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Real moments from flight line operations, cockpit inspections, jet propulsion exhibits, Yuri&apos;s Night Ethiopia 2026, and innovation cohorts.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter aerospace life gallery"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#0B192C] border border-slate-800 rounded-lg self-start lg:self-auto"
          >
            {GALLERY_FILTERS.map((category) => {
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
                      ? 'bg-[#38BDF8] text-[#07111F] font-semibold'
                      : 'text-slate-300 hover:text-[#F8FAFC] hover:bg-white/5'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Natural-Proportion Masonry Grid (preserves vertical & landscape framing without cropping faces) */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="break-inside-avoid group border border-slate-800 bg-[#0B192C] rounded-lg overflow-hidden transition-colors duration-150 hover:border-slate-600"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                aria-label={`Open full-screen view for ${item.title}`}
                className="relative w-full overflow-hidden bg-[#07111F] block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#38BDF8]"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  title={item.title}
                  darkSurface
                  className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
                />

                <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#07111F]/95 via-[#07111F]/55 to-transparent pointer-events-none" />

                <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-md bg-[#07111F]/75 border border-slate-700/80 text-slate-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-slate-300 mb-1.5">
                    <span className="text-[#38BDF8]">{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.context}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC] leading-snug">
                    {item.title}
                  </h3>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#07111F]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="max-w-[1280px] w-full mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs font-mono text-slate-300">
              <span className="text-[#38BDF8]">{lightboxItem.index}</span>
              <span aria-hidden="true">·</span>
              <span>{lightboxItem.category}</span>
              <span aria-hidden="true">·</span>
              <span className="hidden sm:inline">{lightboxItem.context}</span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close fullscreen gallery viewer"
              className="w-10 h-10 rounded-md border border-slate-700 bg-[#0B192C] text-slate-200 hover:text-white hover:border-slate-500 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="max-w-[1160px] w-full mx-auto my-4 flex-1 min-h-0 flex items-center justify-center relative">
            <div className="w-full h-full max-h-[72vh] rounded-lg overflow-hidden border border-slate-800 bg-[#0B192C] flex items-center justify-center">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[72vh] object-contain"
              />
            </div>
          </div>

          <div className="max-w-[1280px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-4 border-t border-slate-800/80">
            <div className="max-w-2xl">
              <h3
                id="lightbox-title"
                className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]"
              >
                {lightboxItem.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mt-1">
                {lightboxItem.caption}
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous gallery item"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 bg-[#0B192C] border border-slate-700 hover:border-slate-500 rounded-md transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next gallery item"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#07111F] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-md transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

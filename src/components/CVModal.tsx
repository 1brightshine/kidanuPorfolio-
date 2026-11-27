import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { AlertCircle, Check, Download, FileText, Loader2, X } from 'lucide-react';
import {
  ACHIEVEMENTS_AND_CREDENTIALS,
  EXPERIENCE_TIMELINE,
  LEADERSHIP_ROLES,
  PERSONAL_PROFILE,
} from '../data/portfolioData';
import { downloadCvPdf } from '../utils/downloadCv';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CVModal({ isOpen, onClose }: CVModalProps) {
  const pagesContainerRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [renderError, setRenderError] = useState(false);
  const [pageCount, setPageCount] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEsc);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;

    const renderPdfPages = async () => {
      setLoading(true);
      setRenderError(false);

      const container = pagesContainerRef.current;
      if (container) {
        container.innerHTML = '';
      }

      try {
        const res = await fetch(PERSONAL_PROFILE.cvFilePath);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.arrayBuffer();
        const loadingTask = pdfjsLib.getDocument({ data });
        const pdfDoc = await loadingTask.promise;

        if (cancelled) return;
        setPageCount(pdfDoc.numPages);

        const targetContainer = pagesContainerRef.current;
        if (!targetContainer) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
          if (cancelled) return;
          const page = await pdfDoc.getPage(pageNum);
          const baseViewport = page.getViewport({ scale: 1 });
          const desiredWidth = Math.min(840, Math.max(300, targetContainer.clientWidth - 32));
          const scale = desiredWidth / baseViewport.width;
          const viewport = page.getViewport({ scale });

          const pageWrapper = document.createElement('div');
          pageWrapper.className =
            'bg-white shadow-md border border-slate-200 rounded overflow-hidden mx-auto';
          pageWrapper.style.width = `${Math.floor(viewport.width)}px`;

          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d');
          canvas.width = Math.floor(viewport.width * dpr);
          canvas.height = Math.floor(viewport.height * dpr);
          canvas.style.width = `${Math.floor(viewport.width)}px`;
          canvas.style.height = `${Math.floor(viewport.height)}px`;

          if (context) {
            context.setTransform(dpr, 0, 0, dpr, 0, 0);
            await page.render({
              canvasContext: context,
              canvas,
              viewport,
            }).promise;
          }

          pageWrapper.appendChild(canvas);
          targetContainer.appendChild(pageWrapper);
        }
      } catch {
        if (!cancelled) {
          setRenderError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void renderPdfPages();

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const handleDownload = async () => {
    setDownloading(true);
    const ok = await downloadCvPdf(
      PERSONAL_PROFILE.cvFilePath,
      'Kidanu_Awoke_CV.pdf'
    );
    setDownloading(false);
    if (ok) {
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 bg-[#07111F]/80 backdrop-blur-sm overflow-y-auto"
    >
      <div className="min-h-screen px-4 py-6 sm:px-6 flex items-center justify-center">
        <div className="w-full max-w-[940px] bg-white border border-slate-200 rounded-lg overflow-hidden shadow-2xl flex flex-col">
          {/* Header Controls */}
          <div className="px-6 py-4 bg-[#07111F] text-[#F8FAFC] flex flex-wrap items-center justify-between gap-4 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
              <h2 id="cv-modal-title" className="font-display text-base font-semibold">
                Curriculum Vitae — {PERSONAL_PROFILE.name}
              </h2>
              {pageCount > 0 && (
                <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                  · {pageCount} {pageCount === 1 ? 'Page' : 'Pages'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleDownload}
                disabled={downloading}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#07111F] bg-[#38BDF8] hover:bg-[#7DD3FC] disabled:opacity-70 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                {downloaded ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{downloading ? 'Preparing...' : 'Download PDF'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV preview"
                className="w-9 h-9 rounded-md inline-flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Canvas-Based PDF Viewer (Bypasses Chrome iframe PDF blocking) */}
          <div className="bg-slate-100 max-h-[80vh] overflow-y-auto p-4 sm:p-6">
            {loading && (
              <div className="py-16 flex flex-col items-center justify-center text-slate-600 gap-3">
                <Loader2 className="w-6 h-6 animate-spin text-[#123B63]" aria-hidden="true" />
                <p className="text-sm font-medium">Rendering CV document...</p>
              </div>
            )}

            <div
              ref={pagesContainerRef}
              className={`space-y-6 ${loading || renderError ? 'hidden' : 'block'}`}
            />

            {renderError && (
              <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 max-w-[780px] mx-auto space-y-6 text-[#07111F]">
                <div className="flex items-start gap-2.5 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-md p-3">
                  <AlertCircle className="w-4 h-4 text-[#123B63] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Showing structured CV summary below. Click <strong>Download PDF</strong> above to save the original PDF file directly.
                  </span>
                </div>

                <header className="border-b border-slate-200 pb-4">
                  <h3 className="font-display text-2xl font-bold">{PERSONAL_PROFILE.name}</h3>
                  <p className="text-sm text-[#123B63] font-medium mt-1">
                    {PERSONAL_PROFILE.title}
                  </p>
                  <p className="text-xs font-mono text-slate-500 mt-2">
                    Bahir Dar, Ethiopia · {PERSONAL_PROFILE.links.email} · {PERSONAL_PROFILE.links.telephone}
                  </p>
                </header>

                <section>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-2">
                    Experience
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-700">
                    {EXPERIENCE_TIMELINE.map((exp) => (
                      <li key={exp.id}>
                        <strong>{exp.organization}</strong> — {exp.role} ({exp.period})
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-2">
                    Leadership &amp; Credentials
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {LEADERSHIP_ROLES.map((r) => (
                      <li key={r.id}>
                        <strong>{r.role}</strong>, {r.organization} ({r.scope})
                      </li>
                    ))}
                    {ACHIEVEMENTS_AND_CREDENTIALS[0]?.items.map((c, idx) => (
                      <li key={idx}>
                        <strong>{c.title}</strong> — {c.issuerOrContext}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect } from "react";

export default function LightboxModal({
  space,
  currentIndex,
  totalCount,
  onClose,
  onNavigate,
  onBookTour,
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate(-1);
      if (e.key === "ArrowRight") onNavigate(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, onNavigate]);

  if (!space) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[rgba(11,31,58,0.96)] backdrop-blur-md flex flex-col justify-between overflow-y-auto no-scrollbar">
      {/* Header Bar */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between text-white border-b border-white/10 shrink-0">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-brand-teal/20 text-brand-teal border border-brand-teal/30">
            {space.campusName}
          </span>
          <span className="text-xs font-mono text-slate-400">
            {(currentIndex + 1).toString().padStart(2, "0")} / {totalCount.toString().padStart(2, "0")}
          </span>
        </div>

        <button
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          aria-label="Close Lightbox"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Main Stage */}
      <div className="relative flex-1 flex items-center justify-center p-4 sm:p-8 max-w-7xl mx-auto w-full">
        <button
          onClick={() => onNavigate(-1)}
          className="absolute left-2 sm:left-6 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 active:scale-90 text-white flex items-center justify-center transition-all"
          aria-label="Previous image"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div className="relative max-w-4xl w-full max-h-[60vh] sm:max-h-[65vh] flex items-center justify-center overflow-hidden rounded-xl shadow-2xl bg-black/40">
          <img
            src={space.image}
            alt={space.title}
            className="max-w-full max-h-[60vh] sm:max-h-[65vh] object-contain"
          />
        </div>

        <button
          onClick={() => onNavigate(1)}
          className="absolute right-2 sm:right-6 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 active:scale-90 text-white flex items-center justify-center transition-all"
          aria-label="Next image"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Footer Specs Drawer */}
      <div className="w-full bg-brand-navyDeep/95 border-t border-white/10 px-4 sm:px-6 py-5 shrink-0">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-5 text-white">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-brand-azure text-white font-semibold">
                {space.category}
              </span>
              <h3 className="text-base sm:text-xl font-bold tracking-tight text-white">
                {space.title}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              {space.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {space.specs.map((spec, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-mono bg-white/10 text-slate-200 border border-white/15"
                >
                  <svg className="w-3 h-3 text-brand-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{spec}</span>
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={() => onBookTour(space.campus)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-teal hover:bg-brand-tealDark active:scale-95 text-white text-xs font-bold transition-all shadow-tealGlow"
          >
            <span>Book Tour at This Campus</span>
          </button>
        </div>
      </div>
    </div>
  );
}

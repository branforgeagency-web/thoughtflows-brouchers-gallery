import React from "react";

export default function Navbar({ onScheduleVisit, branchParam }) {
  const directionsHref = branchParam ? `directions.html?branch=${encodeURIComponent(branchParam)}` : "directions.html";

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-hairline transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group focus:outline-none">
          <div className="w-9 h-9 rounded-xl bg-brand-navy flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105">
            <svg className="w-5 h-5 text-brand-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-[17px] font-bold tracking-tight text-brand-navy leading-none font-sans">ThoughtFlows</span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-brand-tealLight text-brand-tealDark border border-brand-teal/20">
                CAMPUS TOUR
              </span>
            </div>
            <span className="text-[11px] font-medium tracking-wide text-brand-slateMuted leading-tight mt-0.5">Medical Coding Academy</span>
          </div>
        </a>

        <div className="flex items-center gap-2 sm:gap-4">
          <a href={directionsHref} className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy hover:text-brand-azure px-3 py-2 rounded-lg transition-colors">
            <span>How to Reach</span>
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>

          <button onClick={onScheduleVisit} className="inline-flex items-center gap-2 text-xs font-bold text-white bg-brand-navy hover:bg-brand-navyLight active:scale-95 px-4 py-2.5 rounded-full transition-all shadow-subtle hover:shadow-card">
            <svg className="w-3.5 h-3.5 text-brand-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>Schedule Visit</span>
          </button>
        </div>
      </div>
    </header>
  );
}

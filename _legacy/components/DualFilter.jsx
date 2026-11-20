import React from "react";
import { CAMPUS_PILLS, SPACE_TABS } from "../data/campusData";

export default function DualFilter({
  selectedCampus,
  onSelectCampus,
  selectedSpace,
  onSelectSpace,
  resultCount,
}) {
  return (
    <section id="gallerySection" className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-hairline py-3 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2.5">
        {/* Row 1 — Campus Selector */}
        <div className="relative">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth py-1 -mx-1 px-1">
            <span className="text-[11px] font-mono font-semibold text-brand-slateMuted uppercase tracking-wider shrink-0 mr-1.5 hidden sm:inline">
              CAMPUS:
            </span>
            {CAMPUS_PILLS.map((pill) => (
              <button
                key={pill.id}
                onClick={() => onSelectCampus(pill.id)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs transition-all ${
                  selectedCampus === pill.id
                    ? "font-semibold bg-brand-navy text-white shadow-sm"
                    : "font-medium text-brand-navy bg-brand-bgLight hover:bg-slate-200/70 border border-hairline"
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent sm:hidden" />
        </div>

        {/* Row 2 — Space & Activity Filter */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1 border-t border-hairline/70">
          <span className="text-[11px] font-mono font-semibold text-brand-slateMuted uppercase tracking-wider shrink-0 mr-1 hidden sm:inline">
            FACILITY:
          </span>
          <div className="flex items-center space-x-1 sm:space-x-4 text-xs font-medium shrink-0">
            {SPACE_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onSelectSpace(tab.id)}
                className={`px-2 py-1 border-b-2 whitespace-nowrap transition-colors ${
                  selectedSpace === tab.id
                    ? "text-brand-teal font-semibold border-brand-teal"
                    : "text-brand-slate hover:text-brand-navy border-transparent"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="ml-auto shrink-0 hidden md:flex items-center gap-2 text-xs font-mono text-brand-slateMuted">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Showing {resultCount} campus space{resultCount === 1 ? "" : "s"}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

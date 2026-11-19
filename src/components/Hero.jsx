import React from "react";

export default function Hero({ onOpenDirections }) {
  return (
    <section className="relative bg-white pt-8 pb-10 sm:pt-14 sm:pb-16 border-b border-hairline overflow-hidden bg-grid-pattern">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-tealLight/50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-brand-azureLight/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-brand-bgLight text-brand-navy border border-hairline shadow-subtle">
            <span className="w-2 h-2 rounded-full bg-brand-teal" />
            <span>CAMPUS INFRASTRUCTURE &amp; LEARNING ENVIRONMENTS</span>
          </div>
        </div>

        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy tracking-tight leading-[1.15]">
            Designed for Focused <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-navy via-brand-azure to-brand-teal">
              Clinical Mastery
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-brand-slate leading-relaxed font-normal">
            Explore our ergonomic coding studios, live ICD-10 &amp; CPT simulation labs, and placement-ready campuses across South India.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href="#gallerySection" className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-lg bg-brand-bgLight text-brand-navy border border-hairline hover:border-brand-teal/40 transition-colors">
            <svg className="w-3.5 h-3.5 text-brand-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <span>Browse 12+ Facilities</span>
          </a>

          <a href="#interactiveStackSection" className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-lg bg-brand-navy text-white hover:bg-brand-navyLight transition-colors">
            <svg className="w-3.5 h-3.5 text-brand-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
            <span>Interactive 3D Stack Deck</span>
          </a>

          <a href="#videoReelSection" className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-lg bg-brand-bgLight text-brand-navy border border-hairline hover:border-brand-azure/40 transition-colors">
            <svg className="w-3.5 h-3.5 text-brand-azure" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            <span>Watch Campus Walkthrough (01:15)</span>
          </a>
        </div>

        {/* 4-Column Architectural Metrics Bar */}
        <div className="mt-10 pt-8 border-t border-hairline grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div className="relative pl-0 sm:pl-2">
            <div className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight font-sans">14</div>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
              <span className="text-xs font-medium text-brand-slate uppercase tracking-wider font-mono">Active Campuses</span>
            </div>
            <p className="text-[11px] text-brand-slateMuted mt-0.5">Tamil Nadu, Kerala &amp; Telangana</p>
          </div>

          <div className="relative pl-4 border-l border-hairline">
            <div className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight font-sans">
              35,000<span className="text-brand-teal">+</span>
            </div>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-azure" />
              <span className="text-xs font-medium text-brand-slate uppercase tracking-wider font-mono">Certified Alumni</span>
            </div>
            <p className="text-[11px] text-brand-slateMuted mt-0.5">AAPC CPC &amp; AHIMA credentialed</p>
          </div>

          <div className="relative pl-0 sm:pl-4 sm:border-l border-hairline">
            <div className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight font-sans">
              30,000<span className="text-brand-azure">+</span>
            </div>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-medium text-brand-slate uppercase tracking-wider font-mono">Placements</span>
            </div>
            <p className="text-[11px] text-brand-slateMuted mt-0.5">Tier-1 US RCM Healthcare MNCs</p>
          </div>

          <div className="relative pl-4 border-l border-hairline">
            <div className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight font-sans">AAPC / AHIMA</div>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
              <span className="text-xs font-medium text-brand-slate uppercase tracking-wider font-mono">Aligned Labs</span>
            </div>
            <p className="text-[11px] text-brand-slateMuted mt-0.5">Dual-monitor clinical bays</p>
          </div>
        </div>
      </div>
    </section>
  );
}

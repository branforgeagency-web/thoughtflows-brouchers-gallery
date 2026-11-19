import React from "react";

export default function TransitGuide() {
  return (
    <section id="transitGuide" className="py-12 sm:py-16 bg-brand-bgLight border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-brand-teal uppercase tracking-widest mb-1.5">
            <span className="w-2 h-2 rounded-full bg-brand-teal" />
            <span>TRANSIT &amp; VISITATION GUIDE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight">
            How to Reach Our Campuses
          </h2>
          <p className="text-xs sm:text-sm text-brand-slate mt-1.5">
            All ThoughtFlows facilities are strategically located near major bus terminuses, railway hubs, and metro lines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-xl p-5 border border-hairline shadow-subtle">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-brand-navy">Saravanampatti HQ</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-tealLight text-brand-tealDark font-semibold">
                COIMBATORE
              </span>
            </div>
            <p className="text-xs text-brand-slate mb-3">Opposite to SNS Spine Road, Near CHIL SEZ IT Park, Sathy Main Road.</p>
            <a href="directions.html?branch=saravanampatti" className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-azure hover:text-brand-navy">
              <span>View Route &amp; Transit Details &rarr;</span>
            </a>
          </div>

          <div className="bg-white rounded-xl p-5 border border-hairline shadow-subtle">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-brand-navy">Gandhipuram Campus</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-tealLight text-brand-tealDark font-semibold">
                COIMBATORE
              </span>
            </div>
            <p className="text-xs text-brand-slate mb-3">Cross Cut Road, 3rd Street, 3 minutes walk from Central Bus Stand.</p>
            <a href="directions.html?branch=gandhipuram" className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-azure hover:text-brand-navy">
              <span>View Route &amp; Transit Details &rarr;</span>
            </a>
          </div>

          <div className="bg-white rounded-xl p-5 border border-hairline shadow-subtle">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-brand-navy">Hopes Campus (Peelamedu)</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-tealLight text-brand-tealDark font-semibold">
                COIMBATORE
              </span>
            </div>
            <p className="text-xs text-brand-slate mb-3">Avinashi Road, Adjacent to Peelamedu Post Office, Near PSG Hospitals.</p>
            <a href="directions.html?branch=hopes" className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-azure hover:text-brand-navy">
              <span>View Route &amp; Transit Details &rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

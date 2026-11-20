import React, { useState } from "react";
import { TOUR_REELS } from "../data/campusData";

export default function VideoReel({ onPlayVideo }) {
  const [activeTab, setActiveTab] = useState(0);
  const currentReel = TOUR_REELS[activeTab];

  return (
    <section id="videoReelSection" className="py-10 sm:py-14 bg-white border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-medium text-brand-teal uppercase tracking-widest mb-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-teal" />
              <span>CINEMATIC IMMERSION</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight">
              Featured Campus Tour Reel
            </h2>
          </div>
          <p className="text-xs text-brand-slateMuted max-w-sm">
            Experience our acoustic coding pods, simulated hospital charting desks, and interactive faculty review sessions.
          </p>
        </div>

        {/* Video Player Card Container */}
        <div className="relative w-full rounded-2xl overflow-hidden bg-brand-navy shadow-elevated border border-hairline group">
          <div className="relative aspect-4-3 sm:aspect-video w-full overflow-hidden bg-brand-navyDeep">
            <img
              src={currentReel.poster}
              alt={currentReel.title}
              className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-102"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navyDeep via-brand-navy/30 to-black/20 pointer-events-none" />

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-mono font-medium border border-white/10">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span>{currentReel.location}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-mono font-medium border border-white/10">
                <svg className="w-3.5 h-3.5 text-brand-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>{currentReel.duration}</span>
              </div>
            </div>

            {/* Center Play Button */}
            <button
              onClick={() => onPlayVideo(currentReel)}
              aria-label="Play Campus Tour Video"
              className="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 text-brand-navy flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-brand-teal hover:text-white group-hover:ring-8 group-hover:ring-white/20 active:scale-95 focus:outline-none"
            >
              <svg className="w-7 h-7 sm:w-8 sm:h-8 ml-1 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </button>

            {/* Bottom Content Bar */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white pointer-events-none">
              <div>
                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-brand-teal/90 text-white font-semibold mb-1">
                  HD 4K ARCHITECTURAL TOUR
                </span>
                <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-white drop-shadow-sm">
                  {currentReel.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl line-clamp-2 mt-0.5">
                  {currentReel.desc}
                </p>
              </div>

              <div className="pointer-events-auto">
                <button
                  onClick={() => onPlayVideo(currentReel)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur-md text-xs font-semibold text-white transition-all"
                >
                  <svg className="w-4 h-4 text-brand-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                  <span>Watch Reel</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3-Tab Selector */}
          <div className="grid grid-cols-3 divide-x divide-hairline bg-slate-50 border-t border-hairline">
            {TOUR_REELS.map((reel, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`flex flex-col items-start px-3 py-3 sm:px-5 sm:py-3.5 text-left transition-colors border-b-2 ${
                  activeTab === idx
                    ? "bg-white border-brand-teal"
                    : "hover:bg-white border-transparent"
                }`}
              >
                <span className={`text-[10px] font-mono font-semibold uppercase ${activeTab === idx ? "text-brand-teal" : "text-brand-slateMuted"}`}>
                  REEL 0{idx + 1}
                </span>
                <span className="text-xs sm:text-sm font-bold text-brand-navy truncate w-full">
                  {idx === 0 ? "Campus Walkthrough" : idx === 1 ? "Live CPC Lab Session" : "Placement Highlights"}
                </span>
                <span className="hidden sm:inline text-[11px] text-brand-slateMuted truncate">
                  {reel.location} &bull; {reel.duration}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

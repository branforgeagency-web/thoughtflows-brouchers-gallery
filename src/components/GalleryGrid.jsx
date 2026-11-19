import React from "react";

export default function GalleryGrid({ spaces, onSelectSpaceCard, onResetFilters }) {
  if (spaces.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-white rounded-2xl border border-hairline my-6">
        <div className="w-12 h-12 rounded-full bg-brand-bgLight text-brand-slateMuted flex items-center justify-center mx-auto mb-3">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
        <h4 className="text-base font-bold text-brand-navy">No spaces match the selected filter</h4>
        <p className="text-xs text-brand-slateMuted mt-1">Try selecting another campus or space category.</p>
        <button
          onClick={onResetFilters}
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-navy text-white text-xs font-semibold"
        >
          <span>Show All Facilities</span>
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 transition-all duration-300">
      {spaces.map((item, idx) => (
        <div
          key={item.id}
          onClick={() => onSelectSpaceCard(item, idx)}
          className="gallery-card group relative bg-white rounded-xl overflow-hidden border border-hairline shadow-subtle hover:shadow-card transition-all duration-300 hover:-translate-y-1 cursor-pointer"
        >
          <div className="relative aspect-4-3 sm:aspect-16-10 overflow-hidden bg-slate-100">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navyDeep/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
            
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-white/90 backdrop-blur-sm text-brand-navy shadow-sm">
                {item.campusName}
              </span>
            </div>
            
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-brand-teal text-white">
                {item.category.toUpperCase()}
              </span>
            </div>

            <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/80 group-hover:bg-brand-teal group-hover:text-white text-brand-navy flex items-center justify-center backdrop-blur-sm transition-all transform group-hover:scale-110 shadow-sm">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 3 21 3 21 9" />
                <polyline points="9 21 3 21 3 15" />
                <line x1="21" y1="3" x2="14" y2="10" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
            </div>
          </div>

          <div className="p-4 bg-white">
            <h3 className="text-sm sm:text-base font-bold text-brand-navy tracking-tight group-hover:text-brand-azure transition-colors mb-1">
              {item.title}
            </h3>
            <p className="text-xs text-brand-slate line-clamp-1">{item.description}</p>
            <div className="mt-3 pt-2.5 border-t border-hairline flex items-center justify-between text-[11px] font-mono text-brand-slateMuted">
              <span>{item.specs[0]}</span>
              <span className="text-brand-teal font-semibold">View Specs &rarr;</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

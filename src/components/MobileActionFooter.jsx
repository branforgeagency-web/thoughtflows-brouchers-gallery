import React from "react";

export default function MobileActionFooter({ onBookDemo }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-t border-hairline p-3 sm:px-6 shadow-elevated">
      <div className="max-w-xl mx-auto flex items-center gap-3">
        <button
          onClick={onBookDemo}
          className="w-[70%] sm:flex-1 bg-brand-navy hover:bg-brand-navyLight active:scale-[0.98] text-white text-xs sm:text-sm font-bold py-3.5 px-4 rounded-xl shadow-card transition-all flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4 text-brand-teal shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span className="truncate">Book Demo &amp; Campus Tour</span>
        </button>

        <a
          href="https://wa.me/919384576852?text=Hi%20ThoughtFlows,%20I%20scanned%20the%20Campus%20Gallery%20QR%20code%20from%20your%20brochure%20and%20would%20like%20to%20schedule%20a%20campus%20visit."
          target="_blank"
          rel="noopener noreferrer"
          className="w-[30%] sm:w-auto sm:px-6 bg-white hover:bg-slate-50 border border-hairline hover:border-emerald-500 text-brand-navy text-xs sm:text-sm font-bold py-3.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-subtle active:scale-[0.98]"
        >
          <svg className="w-4 h-4 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.668-.699c.969.54 1.776.84 2.79.84h.002c3.18 0 5.766-2.586 5.768-5.766 0-3.18-2.586-5.766-5.768-5.766zm9.969 5.828c0 5.485-4.453 9.938-9.969 9.938-1.748 0-3.385-.452-4.819-1.246l-5.212 1.366 1.393-5.086c-.886-1.488-1.393-3.232-1.393-5.092 0-5.485 4.453-9.938 9.969-9.938 5.516 0 9.969 4.453 9.969 9.938z" />
          </svg>
          <span className="truncate">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}

import React, { useState } from "react";

export default function BookingModal({ isOpen, initialCampus, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    campus: initialCampus || "Saravanampatti HQ, Coimbatore",
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-brand-navy/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-elevated border border-hairline relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-brand-slate flex items-center justify-center transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {!submitted ? (
          <>
            <div className="mb-5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-mono font-medium bg-brand-tealLight text-brand-tealDark border border-brand-teal/20 mb-2">
                FREE 1-ON-1 COUNSELING
              </div>
              <h3 className="text-xl font-bold text-brand-navy tracking-tight">
                Schedule Your Campus Visit
              </h3>
              <p className="text-xs text-brand-slate mt-1">
                Tour our coding studios, view actual ICD-10 manuals, and sit for a demo lecture.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1" htmlFor="studentName">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="studentName"
                  required
                  placeholder="e.g. Senthil Kumar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-hairline bg-slate-50 focus:bg-white text-xs text-brand-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1" htmlFor="studentPhone">
                  Mobile / WhatsApp Number *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-xs font-mono text-brand-slateMuted">+91</span>
                  <input
                    type="tel"
                    id="studentPhone"
                    required
                    pattern="[0-9]{10}"
                    placeholder="98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-11 pr-3.5 py-2.5 rounded-xl border border-hairline bg-slate-50 focus:bg-white text-xs text-brand-navy font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-navy mb-1" htmlFor="preferredCampus">
                  Preferred Campus *
                </label>
                <select
                  id="preferredCampus"
                  required
                  value={formData.campus}
                  onChange={(e) => setFormData({ ...formData, campus: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-hairline bg-slate-50 text-xs text-brand-navy"
                >
                  <option value="Saravanampatti HQ, Coimbatore">Saravanampatti (HQ) &bull; Coimbatore</option>
                  <option value="Gandhipuram, Coimbatore">Gandhipuram &bull; Coimbatore</option>
                  <option value="Hopes Peelamedu, Coimbatore">Hopes (Peelamedu) &bull; Coimbatore</option>
                  <option value="Salem Central">Salem &bull; Fairlands</option>
                  <option value="Trichy Campus">Trichy &bull; Thillai Nagar</option>
                  <option value="Kochi Campus">Kochi &bull; Marine Drive</option>
                  <option value="Hyderabad Campus">Hyderabad &bull; Madhapur</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-navy hover:bg-brand-navyLight text-white text-xs font-bold py-3.5 px-4 rounded-xl shadow-card transition-all mt-2"
              >
                Confirm Tour Reservation &rarr;
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h4 className="text-lg font-bold text-brand-navy">Tour Slot Reserved!</h4>
            <p className="text-xs text-brand-slate mt-1 max-w-xs mx-auto">
              Our academic coordinator will WhatsApp you the campus location pin and counselor contact details.
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-4 py-2 rounded-lg bg-brand-bgLight text-brand-navy font-semibold text-xs border border-hairline hover:bg-slate-100"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

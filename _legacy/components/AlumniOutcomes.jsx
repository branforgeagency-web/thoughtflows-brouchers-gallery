import React from "react";

export default function AlumniOutcomes() {
  return (
    <section className="py-12 sm:py-16 bg-white border-t border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-brand-azure uppercase tracking-widest mb-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-azure" />
              <span>VERIFIED LEARNING OUTCOMES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy tracking-tight">
              Alumni Outcomes &amp; Campus Experience
            </h2>
          </div>
          <p className="text-xs text-brand-slateMuted max-w-md">
            Hear how our dedicated coding labs, live proctored mock drills, and placement cell directly translated into career appointments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-brand-bgLight rounded-2xl p-6 sm:p-7 border border-hairline relative flex flex-col justify-between shadow-subtle hover:border-brand-teal/40 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&q=80"
                    alt="Priyanka Sundaram"
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-brand-navy">Priyanka Sundaram</h3>
                    <p className="text-xs text-brand-slate">
                      Senior Medical Coder &bull; <strong className="text-brand-navy font-semibold">Omega Healthcare</strong>
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  CPC Certified &bull; 94%
                </span>
              </div>
              <p className="text-xs sm:text-sm text-brand-slate leading-relaxed italic">
                &ldquo;Practicing in the Saravanampatti simulation lab with dual monitors and actual hospital patient charts made the transition into Omega seamless. When the US client audited my initial batch of surgery charts, my accuracy stood at 98.7%—exactly what ThoughtFlows prepared us for.&rdquo;
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-hairline/80 flex items-center justify-between text-[11px] font-mono text-brand-slateMuted">
              <span>Campus: Saravanampatti HQ</span>
              <span className="text-brand-teal font-medium">Batch of 2024 &bull; CPC-A cleared</span>
            </div>
          </div>

          <div className="bg-brand-bgLight rounded-2xl p-6 sm:p-7 border border-hairline relative flex flex-col justify-between shadow-subtle hover:border-brand-azure/40 transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80"
                    alt="Kavitha Rajesh"
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-brand-navy">Kavitha Rajesh</h3>
                    <p className="text-xs text-brand-slate">
                      IP-DRG Lead Specialist &bull; <strong className="text-brand-navy font-semibold">Access Healthcare</strong>
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-blue-50 text-brand-azure border border-blue-200">
                  CIC Certified
                </span>
              </div>
              <p className="text-xs sm:text-sm text-brand-slate leading-relaxed italic">
                &ldquo;The Wisteria pods at Gandhipuram eliminated all acoustic distractions during my 4-hour mock CPC exam simulations. The faculty sit right beside your workstation to break down complex surgical op-reports and cardiology guideline traps. Outstanding infrastructure.&rdquo;
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-hairline/80 flex items-center justify-between text-[11px] font-mono text-brand-slateMuted">
              <span>Campus: Gandhipuram</span>
              <span className="text-brand-azure font-medium">Batch of 2023 &bull; Placed at 5.4 LPA</span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-hairline text-center">
          <p className="text-[11px] font-mono font-semibold text-brand-slateMuted uppercase tracking-wider mb-5">
            WHERE OUR GRADUATES WORK ACROSS US HEALTHCARE RCM
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 opacity-80 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="text-base sm:text-lg font-bold text-brand-navy font-sans tracking-tight">Omega Healthcare</span>
            <span className="text-base sm:text-lg font-bold text-brand-navy font-sans tracking-tight">Access Healthcare</span>
            <span className="text-base sm:text-lg font-bold text-brand-navy font-sans tracking-tight">AGS Health</span>
            <span className="text-base sm:text-lg font-bold text-brand-navy font-sans tracking-tight">Optum Global</span>
            <span className="text-base sm:text-lg font-bold text-brand-navy font-sans tracking-tight">CorroHealth</span>
            <span className="text-base sm:text-lg font-bold text-brand-navy font-sans tracking-tight">GeBBS Healthcare</span>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState, useEffect, useMemo } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StackDeckSection from "./components/StackDeckSection";
import VideoReel from "./components/VideoReel";
import DualFilter from "./components/DualFilter";
import GalleryGrid from "./components/GalleryGrid";
import LightboxModal from "./components/LightboxModal";
import AlumniOutcomes from "./components/AlumniOutcomes";
import TransitGuide from "./components/TransitGuide";
import MobileActionFooter from "./components/MobileActionFooter";
import BookingModal from "./components/BookingModal";
import { CAMPUS_SPACES } from "./data/campusData";

export default function App() {
  const [selectedCampus, setSelectedCampus] = useState("all");
  const [selectedSpace, setSelectedSpace] = useState("all");
  const [activeBranchNotice, setActiveBranchNotice] = useState(null);
  const [lightboxSpace, setLightboxSpace] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preferredCampusKey, setPreferredCampusKey] = useState("");
  const [videoModalReel, setVideoModalReel] = useState(null);

  // Read smart URL query parameters
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const branch = params.get("branch");
    const valid = {
      hopes: "Hopes (Peelamedu)",
      gandhipuram: "Gandhipuram",
      saravanampatti: "Saravanampatti (HQ)",
      salem: "Salem",
      trichy: "Trichy",
      kochi: "Kochi",
      hyderabad: "Hyderabad",
    };

    if (branch && valid[branch.toLowerCase()]) {
      const key = branch.toLowerCase();
      setSelectedCampus(key);
      setActiveBranchNotice(valid[key]);
    }
  }, []);

  // Filtered spaces
  const filteredSpaces = useMemo(() => {
    return CAMPUS_SPACES.filter((item) => {
      const campusMatch = selectedCampus === "all" || item.campus === selectedCampus;
      const spaceMatch = selectedSpace === "all" || item.space === selectedSpace;
      return campusMatch && spaceMatch;
    });
  }, [selectedCampus, selectedSpace]);

  const handleOpenLightbox = (space, index) => {
    setLightboxSpace(space);
    setLightboxIndex(index);
  };

  const handleNavigateLightbox = (direction) => {
    const newIdx = (lightboxIndex + direction + filteredSpaces.length) % filteredSpaces.length;
    setLightboxIndex(newIdx);
    setLightboxSpace(filteredSpaces[newIdx]);
  };

  const handleBookTourFromSpace = (campusKey) => {
    setLightboxSpace(null);
    setPreferredCampusKey(campusKey);
    setIsBookingOpen(true);
  };

  const handleResetFilters = () => {
    setSelectedCampus("all");
    setSelectedSpace("all");
    setActiveBranchNotice(null);
    const url = new URL(window.location);
    url.searchParams.delete("branch");
    window.history.replaceState({}, "", url);
  };

  return (
    <div className="bg-brand-bgLight text-brand-slate font-sans antialiased selection:bg-brand-teal selection:text-white pb-28 md:pb-12 min-h-screen">
      <Navbar
        onScheduleVisit={() => setIsBookingOpen(true)}
        branchParam={selectedCampus !== "all" ? selectedCampus : ""}
      />

      {/* Branch Notice Banner */}
      {activeBranchNotice && (
        <div className="bg-brand-navy text-white text-xs px-4 py-2.5 border-b border-brand-teal/20 transition-all">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-teal animate-pulse" />
              <span>Brochure QR Verified: Showing facilities for <strong className="text-brand-teal font-semibold">{activeBranchNotice}</strong></span>
            </div>
            <button onClick={handleResetFilters} className="text-[11px] underline text-slate-300 hover:text-white font-mono">
              View All Campuses
            </button>
          </div>
        </div>
      )}

      <main>
        <Hero onOpenDirections={() => {}} />

        {/* 3D Stack Deck Section */}
        <StackDeckSection />

        <VideoReel onPlayVideo={(reel) => setVideoModalReel(reel)} />

        <DualFilter
          selectedCampus={selectedCampus}
          onSelectCampus={setSelectedCampus}
          selectedSpace={selectedSpace}
          onSelectSpace={setSelectedSpace}
          resultCount={filteredSpaces.length}
        />

        <section className="py-8 sm:py-12 bg-brand-bgLight">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex md:hidden items-center justify-between text-xs text-brand-slateMuted mb-4 pb-2 border-b border-hairline font-mono">
              <span>Showing {filteredSpaces.length} space{filteredSpaces.length === 1 ? "" : "s"}</span>
              <button onClick={handleResetFilters} className="text-brand-azure hover:underline">Reset Filters</button>
            </div>

            <GalleryGrid
              spaces={filteredSpaces}
              onSelectSpaceCard={handleOpenLightbox}
              onResetFilters={handleResetFilters}
            />
          </div>
        </section>

        <AlumniOutcomes />

        <TransitGuide />

        <footer className="py-8 bg-white border-t border-hairline text-center text-xs text-brand-slateMuted">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="font-bold text-brand-navy font-sans">ThoughtFlows Medical Coding Academy</span>
                <span className="text-brand-slate">&bull;</span>
                <a href="https://thoughtflows.in" target="_blank" rel="noopener noreferrer" className="text-brand-teal hover:underline font-mono">
                  thoughtflows.in
                </a>
              </div>
              <div className="text-[11px] font-mono text-brand-slate">
                AAPC Authorized Education Partner &bull; ISO 9001:2015 Certified
              </div>
            </div>
            <p className="mt-4 text-[11px] text-slate-400">
              Official Printed Brochure Companion Page &bull; Scanned via Campus Infrastructure QR Code
            </p>
          </div>
        </footer>
      </main>

      {/* Floating / Sticky Mobile Action Footer */}
      <MobileActionFooter onBookDemo={() => setIsBookingOpen(true)} />

      {/* Lightbox Modal */}
      {lightboxSpace && (
        <LightboxModal
          space={lightboxSpace}
          currentIndex={lightboxIndex}
          totalCount={filteredSpaces.length}
          onClose={() => setLightboxSpace(null)}
          onNavigate={handleNavigateLightbox}
          onBookTour={handleBookTourFromSpace}
        />
      )}

      {/* Booking Form Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        initialCampus={preferredCampusKey}
        onClose={() => { setIsBookingOpen(false); setPreferredCampusKey(""); }}
      />

      {/* Video Simulation Modal */}
      {videoModalReel && (
        <div className="fixed inset-0 z-50 bg-brand-navyDeep/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <div className="flex items-center justify-between p-3.5 bg-brand-navy/90 text-white border-b border-white/10">
              <span className="text-xs font-bold font-sans">{videoModalReel.title}</span>
              <button onClick={() => setVideoModalReel(null)} className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
            <div className="relative aspect-video w-full bg-black flex items-center justify-center">
              <img src={videoModalReel.poster} alt={videoModalReel.title} className="w-full h-full object-cover opacity-85" />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-white p-4 text-center">
                <div className="w-16 h-16 rounded-full bg-brand-teal/90 text-white flex items-center justify-center shadow-tealGlow mb-3">
                  <svg className="w-8 h-8 ml-1" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                </div>
                <span className="text-sm font-bold tracking-tight">Interactive 4K Architectural Walkthrough</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

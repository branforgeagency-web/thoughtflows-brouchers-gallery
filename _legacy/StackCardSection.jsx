// src/StackCardSection.jsx - Modern React Web Component for ThoughtFlows 14 Campuses (Key Shape)
import React, { useState, useRef, useEffect, useCallback } from "react";

export const THOUGHTFLOWS_BRANCHES = [
  {
    id: "01",
    name: "Saravanampatti",
    isMain: true,
    region: "Tamil Nadu • Coimbatore",
    phone: "+91 93845 76852",
    tel: "+919384576852",
    image: "branches/branch-01.png"
  },
  {
    id: "02",
    name: "Gandhipuram",
    isMain: false,
    region: "Tamil Nadu • Coimbatore",
    phone: "+91 93845 76852",
    tel: "+919384576852",
    image: "branches/branch-02.png"
  },
  {
    id: "03",
    name: "Hopes",
    isMain: false,
    region: "Tamil Nadu • Coimbatore",
    phone: "+91 93845 76852",
    tel: "+919384576852",
    image: "branches/branch-03.png"
  },
  {
    id: "04",
    name: "Salem",
    isMain: false,
    region: "Tamil Nadu • Salem",
    phone: "+91 81487 32017",
    tel: "+918148732017",
    image: "branches/branch-04.png"
  },
  {
    id: "05",
    name: "Trichy",
    isMain: false,
    region: "Tamil Nadu • Tiruchirappalli",
    phone: "+91 93845 76852",
    tel: "+919384576852",
    image: "branches/branch-05.png"
  },
  {
    id: "06",
    name: "Theni",
    isMain: false,
    region: "Tamil Nadu • Theni",
    phone: "+91 75388 43236 & +91 93845 76852",
    tel: "+917538843236",
    image: "branches/branch-06.png"
  },
  {
    id: "07",
    name: "Kochi",
    isMain: false,
    region: "Kerala • Ernakulam",
    phone: "+91 90480 23242",
    tel: "+919048023242",
    image: "branches/branch-07.png"
  },
  {
    id: "08",
    name: "Trivandrum",
    isMain: false,
    region: "Kerala • Thiruvananthapuram",
    phone: "+91 90480 23242",
    tel: "+919048023242",
    image: "branches/branch-08.png"
  },
  {
    id: "09",
    name: "Ameerpet",
    isMain: false,
    region: "Telangana • Hyderabad",
    phone: "+91 87907 51742",
    tel: "+918790751742",
    image: "branches/branch-09.png"
  },
  {
    id: "10",
    name: "Dilsukhnagar",
    isMain: false,
    region: "Telangana • Hyderabad",
    phone: "+91 90305 08844",
    tel: "+919030508844",
    image: "branches/branch-10.png"
  },
  {
    id: "11",
    name: "Tirupati",
    isMain: false,
    region: "Andhra Pradesh • Tirupati",
    phone: "+91 87904 24835",
    tel: "+918790424835",
    image: "branches/branch-11.png"
  },
  {
    id: "12",
    name: "Vizag",
    isMain: false,
    region: "Andhra Pradesh • Visakhapatnam",
    phone: "+91 89775 07230",
    tel: "+918977507230",
    image: "branches/branch-12.png"
  },
  {
    id: "13",
    name: "Pune",
    isMain: false,
    region: "Maharashtra • Pune",
    phone: "+91 81213 45955 / +91 72195 57734",
    tel: "+918121345955",
    image: "branches/branch-13.png"
  },
  {
    id: "14",
    name: "Kolhapur",
    isMain: false,
    region: "Maharashtra • Kolhapur",
    phone: "+91 83904 52121 / +91 72195 57734",
    tel: "+918390452121",
    image: "branches/branch-14.png"
  }
];

const SCALE_BY_DISTANCE = [1, 0.92, 0.84, 0.76, 0.70, 0.65, 0.61, 0.57, 0.54, 0.51, 0.49, 0.47, 0.45, 0.43];
const OPACITY_BY_DISTANCE = [1, 0.96, 0.85, 0.42, 0.22, 0.13, 0.08, 0.05, 0.03, 0.02, 0.01, 0, 0, 0];

function getInterpolated(array, distance) {
  const d = Math.max(0, Math.min(distance, array.length - 1));
  const floor = Math.floor(d);
  const ceil = Math.min(floor + 1, array.length - 1);
  const frac = d - floor;
  return array[floor] + frac * (array[ceil] - array[floor]);
}

export function StackCardSection({ branches = THOUGHTFLOWS_BRANCHES, background = "#F8FAFC" }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selection, setSelection] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);
  const dragStartY = useRef(0);
  const dragStartSelection = useRef(0);
  const animFrame = useRef(null);
  const velocity = useRef(0);
  const targetSelection = useRef(0);

  // Key Shape Geometry (Matching User's Hand Sketch with prominently enlarged image)
  const cardWidth = 640;
  const circleSize = 126;
  const innerImageSize = 110;
  const rectHeight = 80;
  const rectRadius = 22;
  const overlap = 28;

  const cardHeight = circleSize;
  const nearStep = Math.max(84, Math.round(cardHeight * 0.78));
  const farStep = Math.max(62, Math.round(cardHeight * 0.58));
  const stageHeight = 600;
  const centerTop = stageHeight / 2 - cardHeight / 2;

  // Spring physics loop
  const animateTo = useCallback((target, initialVelocity = 0) => {
    targetSelection.current = Math.max(0, Math.min(branches.length - 1, target));
    setSelectedIndex(targetSelection.current);
    velocity.current = initialVelocity;

    cancelAnimationFrame(animFrame.current);
    const stiffness = 260;
    const damping = 25;
    const mass = 0.72;
    let lastTime = performance.now();

    const loop = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;

      setSelection((prev) => {
        const force = -stiffness * (prev - targetSelection.current);
        const dampingForce = -damping * velocity.current;
        const accel = (force + dampingForce) / mass;
        velocity.current += accel * dt;
        const next = prev + velocity.current * dt;

        if (Math.abs(next - targetSelection.current) < 0.001 && Math.abs(velocity.current) < 0.001) {
          velocity.current = 0;
          return targetSelection.current;
        }
        animFrame.current = requestAnimationFrame(loop);
        return next;
      });
    };
    animFrame.current = requestAnimationFrame(loop);
  }, [branches.length]);

  const handlePointerDown = (e) => {
    setIsDragging(true);
    cancelAnimationFrame(animFrame.current);
    dragStartY.current = e.clientY;
    dragStartSelection.current = selection;
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dy = e.clientY - dragStartY.current;
    const dragDistance = Math.max(nearStep, 58);
    const nextVal = Math.max(0, Math.min(branches.length - 1, dragStartSelection.current - dy / dragDistance));
    setSelection(nextVal);
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    setIsDragging(false);
    const nearest = Math.round(selection);
    animateTo(nearest);
  };

  // Wheel listener
  const handleWheel = (e) => {
    e.preventDefault();
    cancelAnimationFrame(animFrame.current);
    const dragDistance = Math.max(nearStep, 58);
    const step = (e.deltaY / dragDistance) * 0.42;
    const next = Math.max(0, Math.min(branches.length - 1, selection + step));
    setSelection(next);
    animateTo(Math.round(next));
  };

  return (
    <div 
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      className="relative w-full flex flex-col items-center justify-center select-none cursor-grab active:cursor-grabbing overflow-hidden"
      style={{ 
        backgroundColor: background, 
        backgroundImage: `
          radial-gradient(circle at 50% 0%, rgba(0, 168, 150, 0.08) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(2, 132, 199, 0.06) 0%, transparent 45%),
          radial-gradient(rgba(148, 163, 184, 0.25) 1.2px, transparent 1.2px)
        `,
        backgroundSize: "100% 100%, 100% 100%, 28px 28px",
        minHeight: "100dvh" 
      }}
    >
      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[680px] h-[380px] sm:h-[680px] bg-teal-400/15 rounded-full blur-[110px] sm:blur-[160px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-sky-400/12 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Top Section Header with Bottom-to-Top Linear Gradient & Heavy Blur Scrim */}
      <div 
        className="w-full pt-2 sm:pt-3 pb-5 sm:pb-7 px-3 sm:px-4 z-30 pointer-events-auto flex flex-col items-center text-center shrink-0 -mb-4 sm:-mb-6"
        style={{
          background: "linear-gradient(to top, rgba(248, 250, 252, 0) 0%, rgba(248, 250, 252, 0.45) 15%, rgba(248, 250, 252, 0.78) 45%, rgba(248, 250, 252, 0.94) 75%, rgba(248, 250, 252, 0.98) 100%)",
          backdropFilter: "blur(58px) saturate(220%)",
          WebkitBackdropFilter: "blur(58px) saturate(220%)",
        }}
      >
        <div 
          className="max-w-xl mx-auto flex flex-col items-center px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-2xl sm:rounded-3xl"
          style={{
            background: "rgba(255, 255, 255, 0.65)",
            backdropFilter: "blur(38px) saturate(190%)",
            WebkitBackdropFilter: "blur(38px) saturate(190%)",
            border: "1px solid rgba(255, 255, 255, 0.85)",
            boxShadow: "0 4px 24px -2px rgba(11, 31, 58, 0.06)"
          }}
        >
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#0B2538] tracking-tight leading-tight">
            Choose a Branch to Explore Campus Tours & Photos
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-normal mt-1 max-w-md mx-auto">
            Select any campus below to view simulation labs, walkthrough videos, and transit directions.
          </p>
        </div>
      </div>

      {/* Cards Container */}
      <div className="relative w-full flex items-center justify-center" style={{ height: `${stageHeight}px`, maxWidth: `${cardWidth}px` }}>
        {branches.map((b, index) => {
          const relative = index - selection;
          let offset = 0;
          if (relative !== 0) {
            const distance = Math.abs(relative);
            offset = (nearStep + Math.max(0, distance - 1) * farStep) * (relative < 0 ? -1 : 1);
          }
          const dist = Math.abs(index - selection);
          const scale = getInterpolated(SCALE_BY_DISTANCE, dist);
          const opacity = getInterpolated(OPACITY_BY_DISTANCE, dist);
          const isSelected = index === selectedIndex;
          const zIndex = 100 - Math.abs(index - selectedIndex);

          return (
            <div
              key={b.id}
              onClick={() => {
                if (isSelected) {
                  window.location.href = `branch-tour.html?branch=${encodeURIComponent(b.name.toLowerCase())}`;
                } else {
                  animateTo(index);
                }
              }}
              className="absolute left-0 right-0 mx-auto cursor-pointer flex items-center"
              style={{
                top: `${centerTop}px`,
                width: "92%",
                maxWidth: `${cardWidth}px`,
                height: `${cardHeight}px`,
                transform: `translate3d(0, ${offset}px, 0) scale(${scale})`,
                opacity,
                zIndex,
              }}
            >
              {/* Key Circular Head (Big Double Ring Circle on Left with Image) */}
              <div 
                className="relative shrink-0 flex items-center justify-center rounded-full z-10 transition-all duration-200"
                style={{
                  width: `${circleSize}px`,
                  height: `${circleSize}px`,
                  marginRight: `-${overlap}px`,
                  backgroundColor: isSelected ? "#F0FAF8" : "#FFFFFF",
                  border: isSelected ? "3.5px solid #FFFFFF" : "3px solid #FFFFFF",
                  outline: isSelected ? "2.5px solid #008577" : "1.5px solid #E2E8F0",
                  boxShadow: isSelected 
                    ? "0 16px 36px -6px rgba(0, 133, 119, 0.38), 0 4px 12px rgba(0, 0, 0, 0.06)" 
                    : "0 8px 22px -4px rgba(11, 31, 58, 0.1), 0 2px 6px rgba(0, 0, 0, 0.04)",
                  transform: isSelected ? "scale(1.03)" : "scale(1)",
                }}
              >
                {/* Inner Ring with Image (Double Ring from sketch) */}
                <div 
                  className="rounded-full overflow-hidden flex items-center justify-center transition-all"
                  style={{
                    width: `${innerImageSize}px`,
                    height: `${innerImageSize}px`,
                    border: isSelected ? "2px solid #008577" : "2px solid #E2E8F0",
                  }}
                >
                  <img src={b.image} alt={b.name} className="w-full h-full object-cover object-center rounded-full pointer-events-none" />
                </div>

                {/* Branch Number Badge */}
                <span className={`absolute top-0 right-0 z-30 px-1.5 py-0.5 rounded-full font-mono font-bold text-[9px] sm:text-[10px] ring-2 ring-white shadow-xs ${
                  isSelected ? "bg-[#008577] text-white" : "bg-brand-navy text-white"
                }`}>
                  {b.id}
                </span>
              </div>

              {/* Key Stem / Blade (Rectangle in Right with Name & Location) */}
              <div 
                className="flex-1 flex items-center justify-between z-0 min-w-0 transition-all duration-200"
                style={{
                  height: `${rectHeight}px`,
                  paddingLeft: `${overlap + 14}px`,
                  paddingRight: "18px",
                  borderRadius: `0 ${rectRadius}px ${rectRadius}px 0`,
                  background: isSelected ? "linear-gradient(90deg, #F0FAF8 0%, #FFFFFF 100%)" : "#FFFFFF",
                  border: isSelected ? "1.5px solid rgba(0, 133, 119, 0.45)" : "1.5px solid #E2E8F0",
                  borderLeft: "none",
                  boxShadow: isSelected 
                    ? "0 14px 32px -6px rgba(0, 133, 119, 0.22), 0 4px 12px -2px rgba(11, 31, 58, 0.06)" 
                    : "0 8px 20px -4px rgba(11, 31, 58, 0.07), 0 2px 6px -1px rgba(11, 31, 58, 0.04)",
                }}
              >
                {/* Text Details (Name & Location as in Sketch) */}
                <div className="flex flex-col min-w-0 pr-2 overflow-hidden justify-center">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-serif font-bold text-[#0B2538] text-base sm:text-lg tracking-tight truncate">
                      {b.name}
                    </span>
                    {b.isMain && (
                      <span className="px-1.5 py-0.5 rounded text-[8.5px] font-mono font-bold bg-[#E6F7F5] text-[#008577] border border-[#008577]/30 shrink-0">
                        MAIN
                      </span>
                    )}
                  </div>
                  <span className="text-[#008577] font-semibold text-xs tracking-tight truncate mt-0.5">
                    {b.region}
                  </span>
                </div>

                {/* Right Arrow Button */}
                <div className="shrink-0 ml-1">
                  <a 
                    href={`branch-tour.html?branch=${encodeURIComponent(b.name.toLowerCase())}`}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`View ${b.name} campus photos and videos`}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all ${
                      isSelected 
                        ? "bg-[#008577] text-white shadow-md shadow-teal-700/25 hover:scale-105 active:scale-95" 
                        : "border border-slate-200 text-slate-400 bg-white hover:border-[#008577] hover:text-[#008577]"
                    }`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dot Indicators */}
      <div className="flex items-center gap-1.5 mt-3 z-20">
        {branches.map((_, i) => (
          <button
            key={i}
            onClick={() => animateTo(i)}
            aria-label={`Branch ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === selectedIndex ? "w-6 bg-[#008577] shadow-xs" : "w-2 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

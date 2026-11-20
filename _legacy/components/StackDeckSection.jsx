import React, { useState, useRef, useEffect, useCallback } from "react";
import { VERIFICATION_STACK_STEPS, CLINICAL_PATHWAY_STEPS } from "../data/campusData";

const SCALE_BY_DISTANCE = [1, 0.91, 0.83, 0.75, 0.69, 0.64, 0.6];
const OPACITY_BY_DISTANCE = [1, 0.96, 0.84, 0.4, 0.22, 0.13, 0.08];

function interp(arr, d) {
  const clamped = Math.max(0, Math.min(d, arr.length - 1));
  const floor = Math.floor(clamped);
  const ceil = Math.min(floor + 1, arr.length - 1);
  const frac = clamped - floor;
  return arr[floor] + frac * (arr[ceil] - arr[floor]);
}

function GlyphSvg({ type, size = 46 }) {
  const white = "#FFFFFF";
  if (type === "bank") {
    return (
      <svg width={size} height={size} viewBox="0 0 58 58" fill="none">
        <polygon points="29,12 17,21 41,21" fill={white} />
        <rect x="15" y="22" width="28" height="3.5" rx="1.7" fill={white} />
        <rect x="19" y="25" width="3" height="15" rx="1.5" fill={white} />
        <rect x="25.5" y="25" width="3" height="15" rx="1.5" fill={white} />
        <rect x="32" y="25" width="3" height="15" rx="1.5" fill={white} />
        <rect x="38.5" y="25" width="3" height="15" rx="1.5" fill={white} />
        <rect x="14" y="40.5" width="30" height="3.8" rx="1.9" fill={white} />
        <rect x="12" y="45" width="34" height="3.2" rx="1.6" fill={white} />
      </svg>
    );
  }
  if (type === "ownership") {
    return (
      <svg width={size} height={size} viewBox="0 0 58 58" fill="none">
        <polygon points="29,14 16,25 42,25" fill={white} />
        <rect x="16.5" y="23" width="25" height="20" rx="3" fill={white} />
        <circle cx="29" cy="29" r="3.5" fill="#79A9D7" />
        <path d="M22.5 40 C22.5 35, 35.5 35, 35.5 40 Z" fill="#79A9D7" />
      </svg>
    );
  }
  if (type === "funds") {
    return (
      <svg width={size} height={size} viewBox="0 0 58 58" fill="none">
        <circle cx="21" cy="17" r="4.2" fill={white} />
        <circle cx="31" cy="20" r="3.8" fill={white} />
        <g transform="rotate(8 24 33)"><rect x="14" y="30" width="20" height="6.5" rx="3" fill={white} /></g>
        <g transform="rotate(-18 32 30)"><rect x="25" y="27" width="16" height="6" rx="3" fill={white} /></g>
        <g transform="rotate(6 25 38)"><rect x="13.5" y="35" width="25" height="6.5" rx="3" fill={white} /></g>
        <g transform="rotate(7 15 42)"><rect x="11.5" y="37" width="7" height="11" rx="2" fill={white} /></g>
      </svg>
    );
  }
  if (type === "scanner") {
    return (
      <svg width={size} height={size} viewBox="0 0 58 58" fill="none">
        <path d="M15 22 V15 H22" stroke={white} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M43 22 V15 H36" stroke={white} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 36 V43 H22" stroke={white} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M43 36 V43 H36" stroke={white} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="20" y1="29" x2="38" y2="29" stroke={white} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "people") {
    return (
      <svg width={size} height={size} viewBox="0 0 58 58" fill="none">
        <circle cx="29" cy="18" r="4.5" fill={white} />
        <path d="M20 37 C20 28, 38 28, 38 37 Z" fill={white} />
        <circle cx="15.5" cy="22" r="3.5" fill={white} />
        <path d="M8.5 37 C8.5 30, 22.5 30, 22.5 37 Z" fill={white} />
        <circle cx="42.5" cy="22" r="3.5" fill={white} />
        <path d="M35.5 37 C35.5 30, 49.5 30, 49.5 37 Z" fill={white} />
      </svg>
    );
  }
  if (type === "loading") {
    return (
      <div className="w-7 h-7 rounded-full border-2 border-white/95 border-t-white/20 border-r-white/60 animate-spin" />
    );
  }
  return null;
}

export default function StackDeckSection() {
  const [mode, setMode] = useState("verification"); // 'verification' | 'clinical'
  const steps = mode === "verification" ? VERIFICATION_STACK_STEPS : CLINICAL_PATHWAY_STEPS;

  const [selection, setSelection] = useState(3.0);
  const [selectedIndex, setSelectedIndex] = useState(3);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef(null);
  const dragStartY = useRef(0);
  const dragStartSelection = useRef(3.0);
  const lastDragY = useRef(0);
  const lastDragTime = useRef(0);
  const dragVelocityY = useRef(0);
  const animFrameId = useRef(null);
  const springVel = useRef(0);

  // Dimensions
  const cardWidth = 560;
  const cardHeight = 112;
  const iconSize = 48;
  const fontSize = 28;
  const nearStep = cardHeight * 0.81;
  const farStep = cardHeight * 0.66;
  const dragDistancePerCard = Math.max(nearStep, 62);
  const stageHeight = 440;
  const centerTop = stageHeight / 2 - cardHeight / 2;

  const animateTo = useCallback((targetIndex, initialVelocity = 0) => {
    const clampedTarget = Math.max(0, Math.min(steps.length - 1, targetIndex));
    setSelectedIndex(clampedTarget);
    springVel.current = initialVelocity;

    if (animFrameId.current) cancelAnimationFrame(animFrameId.current);

    const stiffness = 260;
    const damping = 25;
    const mass = 0.72;
    let lastTime = performance.now();

    function step(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;

      setSelection((prev) => {
        const force = -stiffness * (prev - clampedTarget);
        const dampingForce = -damping * springVel.current;
        const accel = (force + dampingForce) / mass;
        springVel.current += accel * dt;
        const next = prev + springVel.current * dt;

        if (Math.abs(next - clampedTarget) < 0.001 && Math.abs(springVel.current) < 0.001) {
          springVel.current = 0;
          return clampedTarget;
        }
        animFrameId.current = requestAnimationFrame(step);
        return next;
      });
    }
    animFrameId.current = requestAnimationFrame(step);
  }, [steps.length]);

  const handlePointerDown = (e) => {
    setIsDragging(true);
    if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    const clientY = e.clientY ?? (e.touches && e.touches[0].clientY) ?? 0;
    dragStartY.current = clientY;
    dragStartSelection.current = selection;
    lastDragY.current = clientY;
    lastDragTime.current = performance.now();
    dragVelocityY.current = 0;
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const clientY = e.clientY ?? (e.touches && e.touches[0].clientY) ?? 0;
    const dy = clientY - dragStartY.current;
    const now = performance.now();
    const dt = now - lastDragTime.current;
    if (dt > 0) {
      dragVelocityY.current = (clientY - lastDragY.current) / dt;
      lastDragY.current = clientY;
      lastDragTime.current = now;
    }
    const nextVal = Math.max(0, Math.min(steps.length - 1, dragStartSelection.current - dy / dragDistancePerCard));
    setSelection(nextVal);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const velocityProjection = dragVelocityY.current * 240 * 0.24;
    let projected = selection - velocityProjection / dragDistancePerCard;
    let target = Math.round(projected);

    if (Math.abs(dragVelocityY.current) > 0.65) {
      target = dragVelocityY.current < 0 ? Math.ceil(selection) : Math.floor(selection);
    }
    target = Math.max(0, Math.min(steps.length - 1, target));
    animateTo(target, -dragVelocityY.current * 5);
  };

  return (
    <section id="interactiveStackSection" className="relative py-12 sm:py-20 bg-black text-white border-b border-hairline overflow-hidden select-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-teal/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-0 right-10 w-72 h-72 bg-brand-azure/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-white/10 text-brand-teal border border-white/15 mb-3 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-brand-teal animate-ping" />
            <span>TACTILE 3D STACKED DECK INTERACTION</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Interactive Verification &amp; Milestone Stack
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2">
            Drag vertically or tap any card to cycle through the stack. Built with dynamic spring physics, continuous distance scaling, and smooth gestures.
          </p>

          <div className="mt-5 inline-flex items-center p-1 rounded-xl bg-white/10 backdrop-blur-md border border-white/10">
            <button
              onClick={() => { setMode("verification"); setSelection(3); animateTo(3); }}
              className={`px-3.5 py-1.5 rounded-lg text-xs transition-all ${
                mode === "verification"
                  ? "font-semibold bg-white text-brand-navy shadow-sm"
                  : "font-medium text-slate-300 hover:text-white"
              }`}
            >
              Onboarding &amp; Verification
            </button>
            <button
              onClick={() => { setMode("clinical"); setSelection(3); animateTo(3); }}
              className={`px-3.5 py-1.5 rounded-lg text-xs transition-all ${
                mode === "clinical"
                  ? "font-semibold bg-white text-brand-navy shadow-sm"
                  : "font-medium text-slate-300 hover:text-white"
              }`}
            >
              Clinical Coding Pathway
            </button>
          </div>
        </div>

        {/* STAGE CONTAINER */}
        <div className="flex justify-center items-center py-4">
          <div
            ref={stageRef}
            onMouseDown={handlePointerDown}
            onMouseMove={handlePointerMove}
            onMouseUp={handlePointerUp}
            onTouchStart={handlePointerDown}
            onTouchMove={handlePointerMove}
            onTouchEnd={handlePointerUp}
            style={{ width: "100%", maxWidth: cardWidth, height: stageHeight }}
            className={`relative touch-none ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
          >
            {steps.map((item, index) => {
              const relative = index - selection;
              const distance = Math.abs(relative);
              let offset = 0;
              if (distance > 0) {
                offset = nearStep + Math.max(0, distance - 1) * farStep;
              }
              const translateY = relative < 0 ? -offset : offset;
              const scale = interp(SCALE_BY_DISTANCE, distance);
              const opacity = interp(OPACITY_BY_DISTANCE, distance);
              const zIndex = Math.round(100 - distance * 10);
              const isSelected = Math.round(selection) === index;

              return (
                <div
                  key={item.label}
                  onClick={() => animateTo(index)}
                  style={{
                    position: "absolute",
                    top: centerTop,
                    left: 0,
                    right: 0,
                    margin: "0 auto",
                    width: "100%",
                    height: cardHeight,
                    transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                    opacity,
                    zIndex,
                    borderRadius: cardHeight * 0.245,
                    boxShadow: isSelected
                      ? "0 20px 35px -4px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.15)"
                      : "0 6px 16px -2px rgba(0,0,0,0.2)",
                  }}
                  className="bg-white flex items-center px-6 sm:px-8 cursor-pointer select-none transition-shadow"
                >
                  <div
                    style={{
                      width: iconSize,
                      height: iconSize,
                      borderRadius: iconSize * 0.22,
                      backgroundColor: item.color,
                    }}
                    className="shrink-0 flex items-center justify-center overflow-hidden shadow-sm mr-5"
                  >
                    <GlyphSvg type={item.icon} size={iconSize} />
                  </div>
                  <span
                    style={{
                      fontSize,
                      letterSpacing: `-${fontSize * 0.018}px`,
                      color: "#171717",
                    }}
                    className="truncate font-sans font-medium"
                  >
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Gesture Hint & Indicator Dots */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-brand-teal animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
            <span>Swipe or drag vertically to navigate cards</span>
          </div>
          <span className="hidden sm:inline text-slate-600">&bull;</span>
          <div className="flex items-center gap-1.5">
            {steps.map((_, i) => (
              <button
                key={i}
                onClick={() => animateTo(i)}
                aria-label={`Go to card ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === Math.round(selection) ? "w-6 bg-brand-teal" : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

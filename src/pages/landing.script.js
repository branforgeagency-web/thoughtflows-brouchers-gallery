
    // ---------------------------------------------------------------------------
    // The 14 Authentic ThoughtFlows Branches from User's Screenshots
    // ---------------------------------------------------------------------------
    var BRANCHES = [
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

    var SCALE_BY_DISTANCE = [1, 0.92, 0.84, 0.76, 0.70, 0.65, 0.61, 0.57, 0.54, 0.51, 0.49, 0.47, 0.45, 0.43];
    var OPACITY_BY_DISTANCE = [1, 0.96, 0.85, 0.42, 0.22, 0.13, 0.08, 0.05, 0.03, 0.02, 0.01, 0, 0, 0];

    var clamp = (val, min, max) => Math.min(max, Math.max(min, val));

    function distanceValue(array, distance) {
      return array[Math.min(distance, array.length - 1)];
    }

    // ---------------------------------------------------------------------------
    // Responsive Geometry: Key Shape (Circle Left, Rectangle Right)
    // ---------------------------------------------------------------------------
    var geometry = {};

    function updateGeometry() {
      const width = window.innerWidth;

      // Card width scales between 330px (mobile) and 640px (desktop)
      const cardWidth = Math.min(640, Math.max(330, width - 20));

      // Key Shape Geometry (Matching User's Hand Sketch with prominently enlarged image)
      // Left: Big double-ring circle for image
      // Right: Rectangular stem/blade for Name & Location
      let circleSize = 140;
      let innerImageSize = 136;
      let rectHeight = 80;
      let rectRadius = 22;
      let overlap = 28;
      let titleFontSize = 19.5;
      let subFontSize = 13.5;

      if (width < 420) {
        circleSize = 114;
        innerImageSize = 110;
        rectHeight = 68;
        rectRadius = 18;
        overlap = 22;
        titleFontSize = 16;
        subFontSize = 12;
      } else if (width < 640) {
        circleSize = 128;
        innerImageSize = 124;
        rectHeight = 74;
        rectRadius = 20;
        overlap = 24;
        titleFontSize = 17.5;
        subFontSize = 12.5;
      }

      const cardHeight = circleSize;
      const isMobile = width < 640;
      const nearStep = isMobile ? 74 : 86;
      const farStep = isMobile ? 52 : 62;

      const visibleCardsCount = isMobile ? 3 : 4;
      const visualHalfHeight = nearStep + (visibleCardsCount - 1) * farStep + (cardHeight * 0.45);
      const stageHeight = Math.round(visualHalfHeight * 2);

      geometry = {
        cardWidth,
        cardHeight,
        circleSize,
        innerImageSize,
        rectHeight,
        rectRadius,
        overlap,
        titleFontSize,
        subFontSize,
        nearStep,
        farStep,
        stageHeight,
        centerTop: stageHeight / 2 - cardHeight / 2
      };

      const canvas = document.getElementById("stackCanvas");
      if (canvas) {
        canvas.style.height = `${stageHeight}px`;
        canvas.style.maxWidth = `${cardWidth}px`;
      }
    }

    // ---------------------------------------------------------------------------
    // Piecewise Interpolation
    // ---------------------------------------------------------------------------
    function positionForSelection(index, focusIndex) {
      const relative = index - focusIndex;
      if (relative === 0) return 0;
      const distance = Math.abs(relative);
      const offset = geometry.nearStep + Math.max(0, distance - 1) * geometry.farStep;
      return relative < 0 ? -offset : offset;
    }

    function scaleForSelection(index, focusIndex) {
      return distanceValue(SCALE_BY_DISTANCE, Math.abs(index - focusIndex));
    }

    function opacityForSelection(index, focusIndex) {
      return distanceValue(OPACITY_BY_DISTANCE, Math.abs(index - focusIndex));
    }

    function interpolateValue(val, getter) {
      const clamped = clamp(val, 0, BRANCHES.length - 1);
      const floorIndex = Math.floor(clamped);
      const ceilIndex = Math.min(floorIndex + 1, BRANCHES.length - 1);
      const frac = clamped - floorIndex;
      const v0 = getter(floorIndex);
      const v1 = getter(ceilIndex);
      return v0 + (v1 - v0) * frac;
    }

    // ---------------------------------------------------------------------------
    // Render Cards DOM (Key Shape: Big Circle Left, Rectangle Right)
    // ---------------------------------------------------------------------------
    var currentSelection = 0.0;
    var selectedIndex = 0;
    var isDragging = false;
    var dragStartIndex = 0;
    var dragStartY = 0;
    var lastDragY = 0;
    var lastDragTime = 0;
    var dragVelocityY = 0;
    var suppressPressUntil = 0;
    var animFrameId = null;
    var springVelocity = 0;
    var wheelTimeout = null;

    function renderDOM() {
      const canvas = document.getElementById("stackCanvas");
      if (!canvas) return;

      updateGeometry();

      canvas.innerHTML = BRANCHES.map((b, index) => `
        <div id="branch-card-${index}"
             class="card-element flex items-center"
             style="
               top: ${geometry.centerTop}px;
               width: ${geometry.cardWidth}px;
               height: ${geometry.cardHeight}px;
             "
             onclick="selectCard(${index})">
          
          <!-- Key Circular Head (Big Double Ring Circle on Left with Image) -->
          <div id="key-head-${index}"
               class="key-head key-head-inactive relative shrink-0 flex items-center justify-center z-10 cursor-pointer"
               style="
                 width: ${geometry.circleSize}px;
                 height: ${geometry.circleSize}px;
                 margin-right: -${geometry.overlap}px;
               ">
            <!-- Inner Ring with Image (Double Ring from sketch) -->
            <div id="key-inner-${index}"
                 class="key-inner-ring key-inner-ring-inactive relative flex items-center justify-center"
                 style="
                   width: ${geometry.innerImageSize}px;
                   height: ${geometry.innerImageSize}px;
                 ">
              <img src="${b.image}" 
                   alt="${b.name} Campus" 
                   class="w-full h-full object-cover object-center rounded-full pointer-events-none" 
                   onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
              <div class="hidden w-full h-full items-center justify-center bg-brand-navy text-white text-sm font-bold rounded-full">
                ${b.name.substring(0,2).toUpperCase()}
              </div>
            </div>

            <!-- Number Badge on Circle -->
            <span id="key-badge-${index}"
                  class="absolute top-0 right-0 z-20 px-1.5 py-0.5 rounded-full font-mono font-bold text-[9px] sm:text-[10px] bg-brand-navy text-white ring-2 ring-white shadow-xs">
              ${b.id}
            </span>
          </div>

          <!-- Key Stem / Blade (Rectangle on Right with Name & Location) -->
          <div id="key-blade-${index}"
               class="key-blade key-blade-inactive flex-1 flex items-center justify-between z-0 min-w-0"
               style="
                 height: ${geometry.rectHeight}px;
                 padding-left: ${geometry.overlap + 14}px;
                 padding-right: 14px;
                 border-radius: 0 ${geometry.rectRadius}px ${geometry.rectRadius}px 0;
               ">
            <!-- Text Details: "Name" & "location" as in hand sketch -->
            <div class="flex flex-col min-w-0 pr-2 overflow-hidden justify-center">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-serif font-bold text-[#0B2538] tracking-tight truncate"
                      style="font-size: ${geometry.titleFontSize}px; line-height: 1.2;">
                  ${b.name}
                </span>
                ${b.isMain ? `
                  <span class="inline-flex items-center px-1.5 py-0.5 rounded text-[8.5px] font-mono font-bold bg-[#E6F7F5] text-[#008577] border border-[#008577]/30 shrink-0">
                    MAIN
                  </span>
                ` : ''}
              </div>

              <!-- Location (city • state) -->
              <span class="text-[#008577] font-semibold tracking-tight truncate mt-0.5"
                    style="font-size: ${geometry.subFontSize}px;">
                ${b.region}
              </span>
            </div>

            <!-- Right Action Arrow Button -->
            <div class="action-btn-circle shrink-0 ml-1">
              <a href="#/branch-tour?branch=${encodeURIComponent(b.name.toLowerCase())}"
                 onclick="event.stopPropagation();"
                 id="arrow-btn-${index}" 
                 aria-label="View ${b.name} campus photos and videos"
                 class="w-8 h-8 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-200">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
            </div>
          </div>

        </div>
      `).join('');

      // Dots Indicator (Light Theme)
      const dotContainer = document.getElementById("dotIndicators");
      if (dotContainer) {
        dotContainer.innerHTML = BRANCHES.map((_, i) => `
          <button onclick="selectCard(${i})" aria-label="Branch ${i+1}"
                  class="dot-pill h-1.5 sm:h-2 rounded-full transition-all duration-300 ${i === selectedIndex ? 'w-5 sm:w-6 bg-[#008577]' : 'w-1.5 sm:w-2 bg-slate-300 hover:bg-slate-400'}">
          </button>
        `).join('');
      }

      applyTransforms();
    }

    function applyTransforms() {
      BRANCHES.forEach((_, index) => {
        const card = document.getElementById(`branch-card-${index}`);
        const head = document.getElementById(`key-head-${index}`);
        const inner = document.getElementById(`key-inner-${index}`);
        const blade = document.getElementById(`key-blade-${index}`);
        const badge = document.getElementById(`key-badge-${index}`);
        const arrowBtn = document.getElementById(`arrow-btn-${index}`);
        if (!card) return;

        const translateY = interpolateValue(currentSelection, (focusIdx) => positionForSelection(index, focusIdx));
        const scale = interpolateValue(currentSelection, (focusIdx) => scaleForSelection(index, focusIdx));
        const opacity = interpolateValue(currentSelection, (focusIdx) => opacityForSelection(index, focusIdx));

        const targetDistance = Math.abs(index - selectedIndex);
        const isSelected = index === selectedIndex;
        const zIndex = 100 - targetDistance;

        card.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
        card.style.opacity = opacity;
        card.style.zIndex = zIndex;

        if (isSelected) {
          if (head) head.className = "key-head key-head-active relative shrink-0 flex items-center justify-center z-10 cursor-pointer";
          if (inner) inner.className = "key-inner-ring key-inner-ring-active relative flex items-center justify-center";
          if (blade) blade.className = "key-blade key-blade-active flex-1 flex items-center justify-between z-0 min-w-0";
          if (badge) badge.className = "absolute top-0 right-0 z-20 px-1.5 py-0.5 rounded-full font-mono font-bold text-[9px] sm:text-[10px] bg-[#008577] text-white ring-2 ring-white shadow-sm";
          if (arrowBtn) {
            arrowBtn.className = "w-8 h-8 sm:w-8 sm:h-8 rounded-full bg-[#008577] text-white flex items-center justify-center shadow-md shadow-teal-700/25 hover:scale-105 active:scale-95";
          }
        } else {
          if (head) head.className = "key-head key-head-inactive relative shrink-0 flex items-center justify-center z-10 cursor-pointer";
          if (inner) inner.className = "key-inner-ring key-inner-ring-inactive relative flex items-center justify-center";
          if (blade) blade.className = "key-blade key-blade-inactive flex-1 flex items-center justify-between z-0 min-w-0";
          if (badge) badge.className = "absolute top-0 right-0 z-20 px-1.5 py-0.5 rounded-full font-mono font-bold text-[9px] sm:text-[10px] bg-brand-navy text-white ring-2 ring-white shadow-xs";
          if (arrowBtn) {
            arrowBtn.className = "w-8 h-8 sm:w-8 sm:h-8 rounded-full border border-slate-200 text-slate-400 bg-white hover:text-[#008577] hover:border-[#008577] flex items-center justify-center transition-all";
          }
        }
      });

      // Update active dot in Light Theme
      const nearest = clamp(Math.round(currentSelection), 0, BRANCHES.length - 1);
      document.querySelectorAll(".dot-pill").forEach((dot, i) => {
        if (i === nearest) {
          dot.className = "dot-pill w-5 sm:w-6 h-1.5 sm:h-2 rounded-full bg-[#008577] transition-all duration-300 shadow-xs";
        } else {
          dot.className = "dot-pill w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-slate-300 hover:bg-slate-400 transition-all duration-300";
        }
      });
    }

    // ---------------------------------------------------------------------------
    // Damped Harmonic Spring Physics (stiffness: 260, damping: 25, mass: 0.72)
    // ---------------------------------------------------------------------------
    function animateToIndex(targetIndex, initialVelocity = 0) {
      const target = clamp(targetIndex, 0, BRANCHES.length - 1);
      selectedIndex = target;
      springVelocity = initialVelocity;

      if (animFrameId) cancelAnimationFrame(animFrameId);

      const stiffness = 260;
      const damping = 25;
      const mass = 0.72;
      let lastTime = performance.now();

      function step(now) {
        const dt = Math.min((now - lastTime) / 1000, 0.032);
        lastTime = now;

        const force = -stiffness * (currentSelection - target);
        const dampingForce = -damping * springVelocity;
        const accel = (force + dampingForce) / mass;
        springVelocity += accel * dt;
        currentSelection += springVelocity * dt;

        applyTransforms();

        if (Math.abs(currentSelection - target) < 0.001 && Math.abs(springVelocity) < 0.001) {
          currentSelection = target;
          applyTransforms();
          animFrameId = null;
          return;
        }

        animFrameId = requestAnimationFrame(step);
      }

      animFrameId = requestAnimationFrame(step);
    }

    function selectCard(index) {
      if (Date.now() < suppressPressUntil) return;
      if (index === selectedIndex) {
        // Tapping active card opens its dedicated Photo & Video Tour page
        const branch = BRANCHES[index];
        window.location.href = `#/branch-tour?branch=${encodeURIComponent(branch.name.toLowerCase())}`;
        return;
      }

      if (animFrameId) cancelAnimationFrame(animFrameId);
      animateToIndex(index);
    }

    // ---------------------------------------------------------------------------
    // Smooth Wheel & Trackpad
    // ---------------------------------------------------------------------------
    window.addEventListener("wheel", (e) => {
      e.preventDefault();
      if (animFrameId) cancelAnimationFrame(animFrameId);

      const dragDistancePerCard = Math.max(geometry.nearStep, 58);
      const dy = e.deltaY;
      const normalizedStep = (dy / dragDistancePerCard) * 0.42;

      currentSelection = clamp(currentSelection + normalizedStep, 0, BRANCHES.length - 1);
      selectedIndex = clamp(Math.round(currentSelection), 0, BRANCHES.length - 1);
      applyTransforms();

      clearTimeout(wheelTimeout);
      wheelTimeout = setTimeout(() => {
        let target = Math.round(currentSelection);
        if (Math.abs(dy) > 40) {
          target = dy > 0 ? Math.ceil(currentSelection) : Math.floor(currentSelection);
        }
        animateToIndex(clamp(target, 0, BRANCHES.length - 1));
      }, 75);
    }, { passive: false });

    // ---------------------------------------------------------------------------
    // Keyboard Navigation
    // ---------------------------------------------------------------------------
    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        animateToIndex(selectedIndex + 1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        animateToIndex(selectedIndex - 1);
      }
    });

    // ---------------------------------------------------------------------------
    // Gesture Engine (Touch & Mouse Drag)
    // ---------------------------------------------------------------------------
    window.addEventListener("DOMContentLoaded", () => {
      renderDOM();

      const onStart = (clientY) => {
        isDragging = true;
        if (animFrameId) cancelAnimationFrame(animFrameId);

        dragStartIndex = currentSelection;
        dragStartY = clientY;
        lastDragY = clientY;
        lastDragTime = performance.now();
        dragVelocityY = 0;
      };

      const onMove = (clientY) => {
        if (!isDragging) return;

        const dy = clientY - dragStartY;
        const now = performance.now();
        const dt = now - lastDragTime;
        if (dt > 0) {
          dragVelocityY = (clientY - lastDragY) / dt;
          lastDragY = clientY;
          lastDragTime = now;
        }

        const dragDistancePerCard = Math.max(geometry.nearStep, 58);
        const nextValue = dragStartIndex - dy / dragDistancePerCard;
        currentSelection = clamp(nextValue, 0, BRANCHES.length - 1);
        selectedIndex = clamp(Math.round(currentSelection), 0, BRANCHES.length - 1);
        applyTransforms();
      };

      const onRelease = () => {
        if (!isDragging) return;
        isDragging = false;

        suppressPressUntil = Date.now() + 180;
        const dragDistancePerCard = Math.max(geometry.nearStep, 58);

        // Velocity projection
        const vy = dragVelocityY;
        const velocityProjection = vy * 230 * 0.24;
        const projectedValue = currentSelection - velocityProjection / dragDistancePerCard;

        let target = Math.round(projectedValue);

        if (Math.abs(vy) > 0.6) {
          target = vy < 0 ? Math.ceil(currentSelection) : Math.floor(currentSelection);
        }

        target = clamp(target, 0, BRANCHES.length - 1);
        animateToIndex(target, -vy / dragDistancePerCard);
      };

      // Mouse Listeners
      window.addEventListener("mousedown", (e) => {
        if (e.target.closest("header") || e.target.closest("#dotIndicators") || e.target.closest("a")) return;
        onStart(e.clientY);
      });
      window.addEventListener("mousemove", (e) => {
        onMove(e.clientY);
      });
      window.addEventListener("mouseup", () => {
        onRelease();
      });

      // Touch Listeners (Mobile Swipe)
      window.addEventListener("touchstart", (e) => {
        if (e.target.closest("header") || e.target.closest("#dotIndicators") || e.target.closest("a")) return;
        if (e.touches && e.touches[0]) {
          onStart(e.touches[0].clientY);
        }
      }, { passive: true });

      window.addEventListener("touchmove", (e) => {
        if (e.touches && e.touches[0]) {
          onMove(e.touches[0].clientY);
        }
      }, { passive: true });

      window.addEventListener("touchend", () => {
        onRelease();
      });

      // Resize Listener
      window.addEventListener("resize", () => {
        renderDOM();
      });
    });
  

    (function () {
      var ov = document.getElementById("introOverlay");
      var v = document.getElementById("introVideo");
      if (!ov || !v) { return; }
      var RATE = 0.65;
      document.documentElement.style.overflow = "hidden";
      function applyRate() { try { v.playbackRate = RATE; } catch (e) {} }
      var closed = false;
      function endIntro() {
        if (closed) return; closed = true;
        // Fade the video AND the whole layer together, revealing the site behind it.
        ov.classList.add("intro-fading");
        ov.classList.add("intro-hide");
        document.documentElement.style.overflow = "";
        setTimeout(function () {
          try { v.pause(); } catch (e) {}
          if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
        }, 1000);
      }
      // Begin the dissolve ~1s (media time, so unaffected by 0.8x) before the clip ends.
      v.addEventListener("timeupdate", function () {
        if (isFinite(v.duration) && v.duration > 0 && (v.duration - v.currentTime) <= 1.0) endIntro();
      });
      v.addEventListener("ended", endIntro);
      v.addEventListener("error", endIntro);
      // Play at 0.8x; muted autoplay (allowed without a gesture). Keep trying on a transient reject.
      // Set the slow rate only AFTER playback starts (setting it before play() can block mobile autoplay).
      v.addEventListener("playing", function () { started = true; applyRate(); });
      try { v.muted = true; v.defaultMuted = true; v.setAttribute("muted", ""); } catch (e) {}
      var pr = v.play && v.play();
      if (pr && pr.catch) {
        pr.catch(function () {
          // Retry once; if autoplay is still blocked (e.g. iOS Low Power Mode), skip the
          // intro and show the site immediately -- no play button, no frozen frame.
          var p2 = v.play && v.play();
          if (p2 && p2.catch) { p2.catch(function () { endIntro(); }); }
        });
      }
      // Absolute cap (accounts for 0.8x slowdown) in case 'ended' never fires.
      v.addEventListener("loadedmetadata", function () {
        if (isFinite(v.duration) && v.duration > 0) setTimeout(endIntro, (v.duration / RATE + 2.5) * 1000);
      });
      // Safety: if the video never starts (autoplay blocked / fails), reveal the site.
      var started = false;
      setTimeout(function () { if (!started && (!v.currentTime || v.currentTime === 0)) endIntro(); }, 2500);
    })();
  
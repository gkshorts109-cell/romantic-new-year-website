/* ==========================================================================
   NEW YEAR LOVE STORY 2027 — INTERACTIVE SCRAPBOOK SCRIPT
   Pure Vanilla JavaScript (ES6) | Works locally on VS Code Live Server
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. PHOTO CONFIGURATION (SUPER EASY TO EDIT!)
   --------------------------------------------------------------------------
   To add, remove, or reorder photos, just edit the arrays below.
   Currently connected directly to the photos already inside your folders:
     - "only her/"   -> Page 2 (Just Her Album)
     - "both/"       -> Page 3 (Our Memories Album)
     - "special/"    -> Page 4 (One Special Photo)

   Tip: If you later move photos into assets/her-photos/, assets/our-photos/,
   or assets/special-photo/, simply update the relative paths below.
   -------------------------------------------------------------------------- */

const herPhotos = [
  "only her/IMG_20260228_220754.jpg",
  "only her/IMG_20260301_234911_1.jpg",
  "only her/Screenshot_20260301_103931.jpg"
  // Example if you add more later:
  // "assets/her-photos/photo1.jpg"
];

// Optional cute captions matching each photo index in herPhotos (edit freely!)
const herCaptions = [
  "That smile that makes my whole day brighter ✨",
  "Honestly, how can someone look this effortlessly lovely? 💕",
  "My favourite person, every single day 🌸"
];

const ourPhotos = [
  "both/IMG_20260228_221017 - Copy.jpg",
  "both/IMG_20260509_193824.jpg",
  "both/IMG_20260816_202024.jpg",
  "both/IMG_20261105_202829.jpg",
  "both/IMG_20261105_204818.jpg",
  "both/IMG_20261105_204948.jpg",
  "both/IMG_20261105_215948.jpg",
  "both/IMG_20261105_220952.jpg",
  "both/IMG_20261206_212216.jpg"
  // Example if you add more later:
  // "assets/our-photos/photo1.jpg"
];

// Optional cute captions matching each photo index in ourPhotos (edit freely!)
const ourCaptions = [
  "One of those moments I never want to forget 💗",
  "Still laughing whenever I look at us here 😂❤️",
  "My favourite place will always be right next to you 💕",
  "Little memories that mean the entire world ✨",
  "Every photo with you feels like pure magic 🌸",
  "Collecting smiles, one frame at a time 📸",
  "Us being effortlessly us — my favourite duo 🫶",
  "I'd relive this memory a hundred times over 💖",
  "Ending the year with the person I love most 🥂❤️"
];

// Page 4: ONE Special Photo
// Note: Two photos were found inside "special/".
// Swap the comment below if you prefer the other special photo!
const specialPhoto = "special/IMG_20261105_220146.jpg";
// const specialPhoto = "special/IMG_20251014_214931 - Copy.jpg";
// const specialPhoto = "assets/special-photo/special.jpg";

/* --------------------------------------------------------------------------
   2. SMALL HELPERS
   -------------------------------------------------------------------------- */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Safely encode relative paths containing spaces (e.g. "only her/...") */
function safeSrc(path) {
  return encodeURI(path);
}

/** Extract a gentle display date if a filename contains YYYYMMDD */
function extractDateLabel(path) {
  const match = path.match(/(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])/);
  if (!match) return "";
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  const year = match[1];
  const month = months[parseInt(match[2], 10) - 1];
  const day = parseInt(match[3], 10);
  return `${month} ${day}, ${year}`;
}

/** Preload an image silently so clicking Next feels instant */
function preloadPhoto(src) {
  if (!src) return;
  const img = new Image();
  img.src = safeSrc(src);
}

/** Trigger a joyful burst of floating hearts & sparkles from (x, y) */
function spawnBurst(originX, originY, count = 24, symbols = ["❤️", "💗", "💕", "✨", "🌸"]) {
  const layer = document.getElementById("burstLayer");
  if (!layer || prefersReducedMotion) return;

  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "burst-particle";
    el.textContent = symbols[i % symbols.length];

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const distance = 90 + Math.random() * 190;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 40;
    const rot = (Math.random() - 0.5) * 320;
    const dur = 0.95 + Math.random() * 0.65;

    el.style.left = `${originX}px`;
    el.style.top = `${originY}px`;
    el.style.fontSize = `${1.05 + Math.random() * 0.95}rem`;
    el.style.setProperty("--tx", `${tx.toFixed(1)}px`);
    el.style.setProperty("--ty", `${ty.toFixed(1)}px`);
    el.style.setProperty("--rot", `${rot.toFixed(0)}deg`);
    el.style.setProperty("--dur", `${dur.toFixed(2)}s`);

    layer.appendChild(el);
    window.setTimeout(() => el.remove(), dur * 1000 + 80);
  }
}

/* --------------------------------------------------------------------------
   3. PAGE NAVIGATION (EXACTLY 5 PAGES, SMOOTH TRANSITIONS)
   -------------------------------------------------------------------------- */

const TOTAL_PAGES = 5;
let currentPage = 1;
const visitedPages = new Set([1]);
let isTransitioning = false;

function updateChapterIndicators(pageNum) {
  const badgeText = document.getElementById("chapterBadgeText");
  if (badgeText) {
    badgeText.textContent = `Page ${pageNum} of ${TOTAL_PAGES}`;
  }

  document.querySelectorAll(".chapter-dot").forEach((dot) => {
    const target = Number(dot.dataset.goPage);
    dot.classList.toggle("active", target === pageNum);
    dot.classList.toggle("visited", visitedPages.has(target));
    dot.setAttribute("aria-current", target === pageNum ? "page" : "false");
  });
}

function goToPage(pageNum) {
  const targetNum = Math.max(1, Math.min(TOTAL_PAGES, Number(pageNum)));
  if (targetNum === currentPage || isTransitioning) return;

  const currentEl = document.getElementById(`page-${currentPage}`);
  const nextEl = document.getElementById(`page-${targetNum}`);
  if (!currentEl || !nextEl) return;

  isTransitioning = true;
  visitedPages.add(targetNum);

  // Close prank modal if open when leaving Page 4
  const prankModal = document.getElementById("prankModal");
  if (prankModal && !prankModal.hidden) {
    prankModal.hidden = true;
  }

  currentEl.classList.remove("active");
  currentEl.classList.add("leaving");

  window.setTimeout(() => {
    currentEl.classList.remove("leaving");
    currentEl.style.display = "";

    currentPage = targetNum;
    nextEl.classList.add("active");
    updateChapterIndicators(currentPage);

    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });

    // Trigger subtle ambient celebratory fireworks on Page 1 & gentle sparkle burst on Page 5
    if (currentPage === 1) {
      fireworksController.setAmbient(true);
    } else {
      fireworksController.setAmbient(false);
    }

    if (currentPage === 4) {
      // Make sure the special photo is loaded freshly
      loadSpecialPhoto();
    }

    isTransitioning = false;
  }, 300);
}

/* --------------------------------------------------------------------------
   4. REUSABLE INTERACTIVE PHOTO ALBUM ENGINE (PAGES 2 & 3)
   -------------------------------------------------------------------------- */

function createAlbumController(config) {
  const {
    photos,
    captions,
    imgEl,
    placeholderEl,
    placeholderPathEl,
    captionEl,
    dateEl,
    counterEl,
    counterPillEl,
    pillPrefix,
    prevBtn,
    nextBtn,
    thumbsEl,
    timelineEl,
    windowEl,
    transitionStyle // "slide" (Page 2) or "collage" (Page 3)
  } = config;

  let index = 0;
  let loadToken = 0;

  // Build thumbnail buttons dynamically for EVERY photo in the array
  function buildThumbnails() {
    if (!thumbsEl) return;
    thumbsEl.innerHTML = "";

    // Use flex-start scrolling if there are many thumbnails
    thumbsEl.classList.toggle("scrollable", photos.length > 6);

    photos.forEach((path, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-btn";
      btn.setAttribute("role", "listitem");
      btn.setAttribute("aria-label", `View photo ${idx + 1} of ${photos.length}`);

      const thumbImg = document.createElement("img");
      thumbImg.alt = `Thumbnail ${idx + 1}`;
      thumbImg.loading = "lazy";
      thumbImg.decoding = "async";
      thumbImg.src = safeSrc(path);

      thumbImg.onerror = () => {
        btn.innerHTML = `<span class="thumb-fallback">${idx + 1}</span>`;
      };

      btn.appendChild(thumbImg);
      btn.addEventListener("click", () => showPhoto(idx));
      thumbsEl.appendChild(btn);
    });
  }

  // Build decorative timeline milestone nodes (used on Page 3)
  function buildTimeline() {
    if (!timelineEl) return;
    timelineEl.innerHTML = "";

    photos.forEach((_, idx) => {
      const node = document.createElement("button");
      node.type = "button";
      node.className = "timeline-node";
      node.textContent = "♥";
      node.title = `Memory ${idx + 1}`;
      node.setAttribute("aria-label", `Jump to memory ${idx + 1}`);
      node.addEventListener("click", () => showPhoto(idx));
      timelineEl.appendChild(node);
    });
  }

  function updateControls() {
    const total = photos.length;
    const displayNum = total > 0 ? index + 1 : 0;

    if (counterEl) {
      counterEl.textContent = `${displayNum} / ${total}`;
    }
    if (counterPillEl) {
      counterPillEl.textContent = `${pillPrefix} ${displayNum} of ${total}`;
    }

    if (prevBtn) prevBtn.disabled = index <= 0 || total <= 1;
    if (nextBtn) nextBtn.disabled = index >= total - 1 || total <= 1;

    // Highlight active thumbnail and gently scroll it into view
    if (thumbsEl) {
      const thumbButtons = thumbsEl.querySelectorAll(".thumb-btn");
      thumbButtons.forEach((btn, idx) => {
        const isActive = idx === index;
        btn.classList.toggle("active", isActive);
        if (isActive && typeof btn.scrollIntoView === "function") {
          btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      });
    }

    // Highlight active timeline node (Page 3)
    if (timelineEl) {
      const nodes = timelineEl.querySelectorAll(".timeline-node");
      nodes.forEach((node, idx) => {
        node.classList.toggle("active", idx === index);
      });
    }
  }

  function displayPlaceholder(path) {
    if (imgEl) {
      imgEl.hidden = true;
      imgEl.removeAttribute("src");
    }
    if (placeholderEl) {
      placeholderEl.hidden = false;
    }
    if (placeholderPathEl) {
      placeholderPathEl.textContent = path || "No photo path set";
    }
  }

  function showPhoto(newIndex, skipTransition = false) {
    if (photos.length === 0) {
      displayPlaceholder("Add photo paths in script.js");
      updateControls();
      return;
    }

    const clamped = Math.max(0, Math.min(photos.length - 1, newIndex));
    const direction = clamped >= index ? "next" : "prev";
    index = clamped;
    const path = photos[index];
    const token = ++loadToken;

    updateControls();

    // Update caption & date label
    if (captionEl) {
      const fallbackCaption = captions && captions[index]
        ? captions[index]
        : `Sweet moment #${index + 1} 💕`;
      captionEl.textContent = fallbackCaption;
    }
    if (dateEl) {
      dateEl.textContent = extractDateLabel(path);
    }

    const applyImage = () => {
      if (token !== loadToken) return;

      const testImg = new Image();
      testImg.decoding = "async";
      testImg.onload = () => {
        if (token !== loadToken) return;
        if (placeholderEl) placeholderEl.hidden = true;
        imgEl.hidden = false;
        imgEl.src = testImg.src;
        imgEl.alt = `${pillPrefix} ${index + 1}`;
        imgEl.classList.remove("slide-out-left", "slide-out-right", "collage-out", "slide-in", "collage-in");

        // Force reflow so enter animation replays smoothly
        void imgEl.offsetWidth;
        imgEl.classList.add(transitionStyle === "collage" ? "collage-in" : "slide-in");

        // Preload immediate neighbors for silky navigation
        preloadPhoto(photos[index + 1]);
        preloadPhoto(photos[index - 1]);
      };
      testImg.onerror = () => {
        if (token !== loadToken) return;
        displayPlaceholder(path);
      };
      testImg.src = safeSrc(path);
    };

    if (skipTransition || prefersReducedMotion || imgEl.hidden) {
      applyImage();
      return;
    }

    // Play exit animation before swapping
    imgEl.classList.remove("slide-in", "collage-in");
    if (transitionStyle === "collage") {
      imgEl.classList.add("collage-out");
    } else {
      imgEl.classList.add(direction === "next" ? "slide-out-left" : "slide-out-right");
    }
    window.setTimeout(applyImage, 220);
  }

  // Bind Prev / Next buttons
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (index > 0) showPhoto(index - 1);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (index < photos.length - 1) showPhoto(index + 1);
    });
  }

  // Mobile touch swipe support
  if (windowEl) {
    let touchStartX = 0;
    let touchStartY = 0;

    windowEl.addEventListener(
      "touchstart",
      (e) => {
        if (!e.changedTouches.length) return;
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
      },
      { passive: true }
    );

    windowEl.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0 && index < photos.length - 1) showPhoto(index + 1);
          if (dx > 0 && index > 0) showPhoto(index - 1);
        }
      },
      { passive: true }
    );
  }

  // Initialize album
  buildThumbnails();
  buildTimeline();
  showPhoto(0, true);

  return {
    next: () => {
      if (index < photos.length - 1) showPhoto(index + 1);
    },
    prev: () => {
      if (index > 0) showPhoto(index - 1);
    }
  };
}

/* --------------------------------------------------------------------------
   5. PAGE 4: SPECIAL PHOTO + FUNNY YES/NO INTERACTION (ONLY ON PAGE 4)
   -------------------------------------------------------------------------- */

function loadSpecialPhoto() {
  const imgEl = document.getElementById("specialImg");
  const placeholderEl = document.getElementById("specialPlaceholder");
  const placeholderPathEl = document.getElementById("specialPlaceholderPath");
  if (!imgEl || !placeholderEl) return;

  if (!specialPhoto) {
    imgEl.hidden = true;
    placeholderEl.hidden = false;
    if (placeholderPathEl) placeholderPathEl.textContent = "assets/special-photo/special.jpg";
    return;
  }

  const probe = new Image();
  probe.decoding = "async";
  probe.onload = () => {
    placeholderEl.hidden = true;
    imgEl.hidden = false;
    imgEl.src = probe.src;
  };
  probe.onerror = () => {
    imgEl.hidden = true;
    placeholderEl.hidden = false;
    if (placeholderPathEl) placeholderPathEl.textContent = specialPhoto;
  };
  probe.src = safeSrc(specialPhoto);
}

function setupPromiseInteraction() {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const noReactionMsg = document.getElementById("noReactionMsg");
  const prankModal = document.getElementById("prankModal");
  const prankCloseBtn = document.getElementById("prankCloseBtn");
  const prankBackdrop = document.getElementById("prankBackdrop");
  const yesCelebration = document.getElementById("yesCelebration");
  const promiseButtons = document.getElementById("promiseButtons");

  if (!yesBtn || !noBtn || !prankModal || !yesCelebration) return;

  let yesClickCount = 0;
  let noDodgeCount = 0;

  const noMessages = [
    "Nice try! That button is on vacation! 😜",
    "Oops! Error 404: 'NO' not found! 😂💕",
    "Too slow! I think you meant the pink button 👉",
    "The universe kindly disagrees with NO ✨",
    "Even this button knows you love making memories with me! 🤭"
  ];

  // Close helper for first YES prank popup
  function closePrankModal() {
    prankModal.hidden = true;
    yesBtn.focus();
  }

  if (prankCloseBtn) prankCloseBtn.addEventListener("click", closePrankModal);
  if (prankBackdrop) prankBackdrop.addEventListener("click", closePrankModal);

  // YES button funny two-click surprise
  yesBtn.addEventListener("click", () => {
    yesClickCount += 1;

    if (yesClickCount === 1) {
      // First YES click -> Cute playful prank popup
      prankModal.hidden = false;
      if (noReactionMsg) noReactionMsg.textContent = "";
    } else if (yesClickCount >= 2) {
      // Second YES click -> Celebration + reveal Page 5 button
      const rect = yesBtn.getBoundingClientRect();
      spawnBurst(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        34,
        ["❤️", "💗", "💖", "🎉", "✨", "💕"]
      );
      fireworksController.launchBurstCluster(4);

      if (promiseButtons) promiseButtons.hidden = true;
      if (noReactionMsg) noReactionMsg.textContent = "";
      yesCelebration.hidden = false;

      yesCelebration.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  // Harmless funny dodge/reaction for NO button
  function teaseNoButton() {
    const msg = noMessages[noDodgeCount % noMessages.length];
    noDodgeCount += 1;

    if (noReactionMsg) {
      noReactionMsg.textContent = msg;
    }

    // Gentle bounded hop so it NEVER flies off-screen on mobile or desktop
    const maxShiftX = window.innerWidth < 520 ? 36 : 82;
    const maxShiftY = window.innerWidth < 520 ? 18 : 26;
    const shiftX = (Math.random() - 0.5) * 2 * maxShiftX;
    const shiftY = (Math.random() - 0.5) * 2 * maxShiftY;
    const scale = Math.max(0.76, 1 - noDodgeCount * 0.04);

    noBtn.style.transform = `translate(${shiftX.toFixed(0)}px, ${shiftY.toFixed(0)}px) scale(${scale.toFixed(2)})`;
    noBtn.classList.remove("wiggle");
    void noBtn.offsetWidth;
    noBtn.classList.add("wiggle");
  }

  noBtn.addEventListener("click", teaseNoButton);
  noBtn.addEventListener("pointerenter", (e) => {
    // Only dodge on mouse hover so touch users can tap it and see the funny reaction
    if (e.pointerType === "mouse") {
      teaseNoButton();
    }
  });
}

/* --------------------------------------------------------------------------
   6. PAGE 5: 3D ENVELOPE OPENING, PETALS & FINAL SECRET BUTTON
   -------------------------------------------------------------------------- */

function setupLetterPage() {
  const openBtn = document.getElementById("openLetterBtn");
  const envelopeWrapper = document.getElementById("envelopeWrapper");
  const envelope3d = document.getElementById("envelope3d");
  const envelopeStage = document.getElementById("envelopeStage");
  const letterPaper = document.getElementById("letterPaper");
  const secretBtn = document.getElementById("secretBtn");
  const secretResponse = document.getElementById("secretResponse");
  const countdownTimer = document.getElementById("countdownTimer");
  const petalLayer = document.getElementById("petalLayer");

  let opened = false;
  let timerInterval = null;

  // Populate drifting rose petals on Page 5
  if (petalLayer && !prefersReducedMotion) {
    const petalCount = window.innerWidth < 600 ? 12 : 20;
    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement("span");
      petal.className = "rose-petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty("--size", `${12 + Math.random() * 12}px`);
      petal.style.setProperty("--dur", `${9 + Math.random() * 8}s`);
      petal.style.setProperty("--delay", `${-Math.random() * 12}s`);
      petal.style.setProperty("--sway", `${(Math.random() > 0.5 ? 1 : -1) * (24 + Math.random() * 44)}px`);
      petalLayer.appendChild(petal);
    }
  }

  function openEnvelope() {
    if (opened || !envelope3d || !envelopeStage || !letterPaper) return;
    opened = true;

    const rect = envelope3d.getBoundingClientRect();
    envelope3d.classList.add("opening");
    if (openBtn) openBtn.disabled = true;

    // Gentle golden sparkle burst from the wax seal
    spawnBurst(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      26,
      ["💌", "✨", "❤️", "🌸", "💕"]
    );

    window.setTimeout(() => {
      envelopeStage.hidden = true;
      letterPaper.hidden = false;
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }, 1150);
  }

  if (openBtn) openBtn.addEventListener("click", openEnvelope);
  if (envelopeWrapper) {
    envelopeWrapper.addEventListener("click", openEnvelope);
    envelopeWrapper.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEnvelope();
      }
    });
  }

  // Final funny sweet button: "That's a secret! 🙈"
  if (secretBtn && secretResponse) {
    secretBtn.addEventListener("click", () => {
      const rect = secretBtn.getBoundingClientRect();
      secretResponse.hidden = false;
      secretBtn.disabled = true;
      secretBtn.style.opacity = "0.75";
      secretBtn.textContent = "Secret noted! 🙈❤️";

      spawnBurst(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        36,
        ["💍", "❤️", "💗", "✨", "😂", "🌸"]
      );
      fireworksController.launchBurstCluster(5);

      // Start cute playful live "countdown running" timer (00:00:01, 00:00:02...)
      if (!timerInterval && countdownTimer) {
        const startedAt = Date.now();
        timerInterval = window.setInterval(() => {
          const elapsed = Math.floor((Date.now() - startedAt) / 1000);
          const hrs = String(Math.floor(elapsed / 3600)).padStart(2, "0");
          const mins = String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0");
          const secs = String(elapsed % 60).padStart(2, "0");
          countdownTimer.textContent = `${hrs}:${mins}:${secs}`;
        }, 1000);
      }

      secretResponse.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
}

/* --------------------------------------------------------------------------
   7. GLOBAL FLOATING HEARTS, STARS & FLOWERS
   -------------------------------------------------------------------------- */

function initStarfieldLayer() {
  const layer = document.getElementById("starfieldLayer");
  if (!layer || prefersReducedMotion) return;

  const starCount = window.innerWidth < 600 ? 22 : 42;
  for (let i = 0; i < starCount; i++) {
    const dot = document.createElement("span");
    dot.className = "twinkle-star";
    const size = 2.5 + Math.random() * 4;
    dot.style.width = `${size.toFixed(1)}px`;
    dot.style.height = `${size.toFixed(1)}px`;
    dot.style.left = `${(Math.random() * 98).toFixed(1)}%`;
    dot.style.top = `${(Math.random() * 96).toFixed(1)}%`;
    dot.style.setProperty("--dur", `${(2.8 + Math.random() * 4.2).toFixed(2)}s`);
    dot.style.setProperty("--delay", `${(-Math.random() * 6).toFixed(2)}s`);
    layer.appendChild(dot);
  }

  const sparkleCount = window.innerWidth < 600 ? 9 : 16;
  const sparkleGlyphs = ["✦", "✧", "⋆"];
  for (let i = 0; i < sparkleCount; i++) {
    const sp = document.createElement("span");
    sp.className = "twinkle-sparkle";
    sp.textContent = sparkleGlyphs[i % sparkleGlyphs.length];
    sp.style.left = `${(4 + Math.random() * 92).toFixed(1)}%`;
    sp.style.top = `${(4 + Math.random() * 90).toFixed(1)}%`;
    sp.style.setProperty("--size", `${(0.7 + Math.random() * 0.75).toFixed(2)}rem`);
    sp.style.setProperty("--dur", `${(3.8 + Math.random() * 4.5).toFixed(2)}s`);
    sp.style.setProperty("--delay", `${(-Math.random() * 8).toFixed(2)}s`);
    layer.appendChild(sp);
  }
}

function initAmbientFloatingLayer() {
  const layer = document.getElementById("floatingLayer");
  if (!layer || prefersReducedMotion) return;

  const symbols = ["♡", "♥", "✦", "⋆", "❀", "♡"];
  const colors = ["#ffffff", "#f28cb8", "#8ec5ff", "#c4a3f7", "#ffe69a", "#ffb8d8"];
  const count = window.innerWidth < 600 ? 15 : 24;

  for (let i = 0; i < count; i++) {
    const span = document.createElement("span");
    span.className = "ambient-item";
    span.textContent = symbols[i % symbols.length];
    span.style.left = `${Math.random() * 100}%`;
    span.style.fontSize = `${0.9 + Math.random() * 1.1}rem`;
    span.style.color = colors[i % colors.length];
    span.style.setProperty("--dur", `${11 + Math.random() * 10}s`);
    span.style.setProperty("--delay", `${-Math.random() * 18}s`);
    span.style.setProperty("--drift", `${(Math.random() > 0.5 ? 1 : -1) * (16 + Math.random() * 34)}px`);
    span.style.setProperty("--alpha", `${0.32 + Math.random() * 0.42}`);
    layer.appendChild(span);
  }
}

/* --------------------------------------------------------------------------
   8. LIGHTWEIGHT PASTEL NEW YEAR FIREWORKS CANVAS
   -------------------------------------------------------------------------- */

const fireworksController = (() => {
  const canvas = document.getElementById("fireworksCanvas");
  if (!canvas || prefersReducedMotion) {
    return { setAmbient() {}, launchBurstCluster() {} };
  }

  const ctx = canvas.getContext("2d");
  const particles = [];
  const palette = ["#8ec5ff", "#d4b8ff", "#ffffff", "#ffb6d9", "#ffe69a", "#a7d4ff"];
  let width = 0;
  let height = 0;
  let ambientOn = true;
  let lastAutoLaunch = 0;
  let rafId = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createFirework(x, y, count = 28) {
    const color = palette[Math.floor(Math.random() * palette.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 1.2 + Math.random() * 2.8;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.012,
        size: 1.8 + Math.random() * 2.4,
        color: i % 4 === 0 ? "#ffeaa8" : color
      });
    }
  }

  function launchBurstCluster(bursts = 3) {
    for (let i = 0; i < bursts; i++) {
      window.setTimeout(() => {
        const x = width * (0.18 + Math.random() * 0.64);
        const y = height * (0.14 + Math.random() * 0.36);
        createFirework(x, y, 30);
      }, i * 240);
    }
    ensureLoop();
  }

  function frame(timestamp) {
    ctx.clearRect(0, 0, width, height);

    if (ambientOn && timestamp - lastAutoLaunch > 2200) {
      lastAutoLaunch = timestamp;
      const x = width * (0.12 + Math.random() * 0.76);
      const y = height * (0.12 + Math.random() * 0.38);
      createFirework(x, y, width < 600 ? 18 : 26);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.032; // soft gravity
      p.vx *= 0.985;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (ambientOn || particles.length > 0) {
      rafId = window.requestAnimationFrame(frame);
    } else {
      rafId = null;
    }
  }

  function ensureLoop() {
    if (!rafId) {
      rafId = window.requestAnimationFrame(frame);
    }
  }

  resize();
  window.addEventListener("resize", resize);

  // Welcome burst on Page 1
  window.setTimeout(() => launchBurstCluster(2), 350);
  ensureLoop();

  return {
    setAmbient(state) {
      ambientOn = Boolean(state);
      if (ambientOn) ensureLoop();
    },
    launchBurstCluster
  };
})();

/* --------------------------------------------------------------------------
   9. INITIALIZE EVERYTHING ON DOM READY
   -------------------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  initStarfieldLayer();
  initAmbientFloatingLayer();
  updateChapterIndicators(1);

  // Wire up all buttons with [data-go-page]
  document.querySelectorAll("[data-go-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      goToPage(btn.dataset.goPage);
    });
  });

  // Page 2: Just Her Photo Album
  const herAlbum = createAlbumController({
    photos: herPhotos,
    captions: herCaptions,
    imgEl: document.getElementById("herMainImg"),
    placeholderEl: document.getElementById("herPlaceholder"),
    placeholderPathEl: document.getElementById("herPlaceholderPath"),
    captionEl: document.getElementById("herCaption"),
    dateEl: document.getElementById("herDateTag"),
    counterEl: document.getElementById("herCounter"),
    counterPillEl: document.getElementById("herCounterPill"),
    pillPrefix: "Photo",
    prevBtn: document.getElementById("herPrevBtn"),
    nextBtn: document.getElementById("herNextBtn"),
    thumbsEl: document.getElementById("herThumbs"),
    timelineEl: null,
    windowEl: document.getElementById("herPhotoWindow"),
    transitionStyle: "slide"
  });

  // Page 3: Our Memories Photo Album
  const ourAlbum = createAlbumController({
    photos: ourPhotos,
    captions: ourCaptions,
    imgEl: document.getElementById("ourMainImg"),
    placeholderEl: document.getElementById("ourPlaceholder"),
    placeholderPathEl: document.getElementById("ourPlaceholderPath"),
    captionEl: document.getElementById("ourCaption"),
    dateEl: document.getElementById("ourDateTag"),
    counterEl: document.getElementById("ourCounter"),
    counterPillEl: document.getElementById("ourCounterPill"),
    pillPrefix: "Memory",
    prevBtn: document.getElementById("ourPrevBtn"),
    nextBtn: document.getElementById("ourNextBtn"),
    thumbsEl: document.getElementById("ourThumbs"),
    timelineEl: document.getElementById("ourTimeline"),
    windowEl: document.getElementById("ourPhotoWindow"),
    transitionStyle: "collage"
  });

  // Keyboard arrow navigation for whichever album page is active
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const prankModal = document.getElementById("prankModal");
      if (prankModal && !prankModal.hidden) prankModal.hidden = true;
      return;
    }

    if (currentPage === 2) {
      if (e.key === "ArrowRight") herAlbum.next();
      if (e.key === "ArrowLeft") herAlbum.prev();
    } else if (currentPage === 3) {
      if (e.key === "ArrowRight") ourAlbum.next();
      if (e.key === "ArrowLeft") ourAlbum.prev();
    }
  });

  // Page 4: Special Photo & YES/NO Prank Interaction
  loadSpecialPhoto();
  setupPromiseInteraction();

  // Page 5: Envelope, Letter & Final Question
  setupLetterPage();
});

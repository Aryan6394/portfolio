/* ==========================================================
   ARYAN SINGH PORTFOLIO — INTERACTIVE HUD CONTROLLER
   ========================================================== */

(function () {
  "use strict";

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---------- Mobile nav toggle ----------
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navPills = Array.from(document.querySelectorAll(".nav-pill"));

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- Scroll-spy active nav tab + flanking cyan rail thumbs ----------
  const sectionIds = navPills.map((p) => p.dataset.section).filter(Boolean);
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const railLeft = document.getElementById("railThumbLeft");
  const railRight = document.getElementById("railThumbRight");

  function setActiveNav(id) {
    navPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.section === id);
    });
  }

  function updateScrollHUD() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));

    // Move cyan rail thumb smoothly along 180px track (36px thumb => 144px travel)
    const offset = `${Math.round(ratio * 144)}px`;
    if (railLeft) railLeft.style.top = offset;
    if (railRight) railRight.style.top = offset;

    // Active section detection
    const probeY = window.scrollY + window.innerHeight * 0.34;
    let current = sectionIds[0] || "about";
    for (const sec of sections) {
      if (sec.offsetTop <= probeY) {
        current = sec.id;
      }
    }
    if (window.innerHeight + window.scrollY >= doc.scrollHeight - 8) {
      current = sectionIds[sectionIds.length - 1];
    }
    setActiveNav(current);
  }

  window.addEventListener("scroll", updateScrollHUD, { passive: true });
  window.addEventListener("resize", updateScrollHUD, { passive: true });
  updateScrollHUD();

  // ---------- Technical Skills filter ----------
  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
  const skillCards = Array.from(document.querySelectorAll(".skill-card"));

  filterPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterPills.forEach((b) => b.classList.toggle("active", b === btn));
      skillCards.forEach((card) => {
        const match = target === "all" || card.dataset.category === target;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // ---------- Contact form handler (static GitHub Pages safe) ----------
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = (document.getElementById("senderName").value || "").trim();
      const email = (document.getElementById("senderEmail").value || "").trim();
      const message = (document.getElementById("senderMessage").value || "").trim();

      if (!name || !email || !message) {
        formStatus.classList.add("error");
        formStatus.textContent = "> ERROR: Please fill in NAME, EMAIL, and MESSAGE.";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.classList.add("error");
        formStatus.textContent = "> ERROR: Please enter a valid email address.";
        return;
      }

      formStatus.classList.remove("error");

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const bodyText = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const body = encodeURIComponent(bodyText);

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(bodyText);
        }
      } catch (_) {
        // Clipboard permission optional
      }

      formStatus.textContent = "> DISPATCHING MAIL CLIENT TO aryansingh@outlook.com ...";
      window.location.href = `mailto:aryansingh@outlook.com?subject=${subject}&body=${body}`;
    });
  }

  // ---------- Hard-glitch background engine (toggleable + respects reduced motion) ----------
  const glitchBg = document.getElementById("glitchBg");
  const glitchToggleBtn = document.getElementById("glitchToggleBtn");
  const tearEls = [
    document.getElementById("bgTear1"),
    document.getElementById("bgTear2"),
    document.getElementById("bgTear3"),
  ].filter(Boolean);

  const GLITCH_KEY = "aryan-portfolio-glitch";
  const reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let glitchEnabled = !reducedMotion;
  let glitchBurstTimer = null;
  let glitchTimeouts = [];

  try {
    const savedGlitch = localStorage.getItem(GLITCH_KEY);
    if (savedGlitch === "0") glitchEnabled = false;
    else if (savedGlitch === "1" && !reducedMotion) glitchEnabled = true;
  } catch (_) {
    // Ignore
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function clearTears() {
    glitchTimeouts.forEach((id) => clearTimeout(id));
    glitchTimeouts = [];
    if (!glitchBg) return;
    glitchBg.classList.remove("glitch-hard", "glitch-flash");
    tearEls.forEach((el) => {
      el.style.opacity = "0";
      el.style.clipPath = "inset(100% 0 0 0)";
      el.style.transform = "translate3d(0, 0, 0)";
      el.style.filter = "none";
    });
  }

  function paintTearFrame(intense) {
    tearEls.forEach((el) => {
      if (Math.random() < 0.25 && !intense) {
        el.style.opacity = "0";
        return;
      }
      const top = rand(0, 86);
      const height = rand(2, intense ? 18 : 11);
      const bottom = Math.max(0, 100 - top - height);
      const shiftX = (Math.random() < 0.5 ? -1 : 1) * rand(18, intense ? 86 : 52);
      const skew = rand(-9, 9);
      const mode = Math.random();
      const isLight = document.documentElement.dataset.theme === "light";
      let filter;
      if (isLight) {
        if (mode < 0.45) {
          filter = "contrast(2.1) saturate(3.2) brightness(0.92)";
        } else if (mode < 0.8) {
          filter = "grayscale(1) contrast(2.6) brightness(0.84)";
        } else {
          filter = "invert(0.9) contrast(2.1)";
        }
      } else {
        filter = "brightness(3.2) contrast(2.2) saturate(2.8)";
        if (mode < 0.34) {
          filter = "hue-rotate(155deg) brightness(3.4) contrast(2.4) saturate(3.8)";
        } else if (mode < 0.6) {
          filter = "invert(0.88) contrast(2.3) brightness(1.6)";
        }
      }
      el.style.opacity = String(rand(0.55, 0.96).toFixed(2));
      el.style.clipPath = `inset(${top.toFixed(1)}% 0 ${bottom.toFixed(1)}% 0)`;
      el.style.transform = `translate3d(${shiftX.toFixed(0)}px, ${rand(-4, 4).toFixed(0)}px, 0) skewX(${skew.toFixed(1)}deg)`;
      el.style.filter = filter;
    });
  }

  function triggerHardGlitch(durationMs) {
    if (!glitchBg || !glitchEnabled || reducedMotion) return;
    glitchBg.classList.add("glitch-hard");
    if (Math.random() < 0.6) glitchBg.classList.add("glitch-flash");

    const frames = Math.floor(rand(3, 6));
    const step = Math.max(38, Math.floor(durationMs / frames));
    for (let i = 0; i < frames; i++) {
      const tid = setTimeout(() => {
        if (!glitchEnabled) return;
        if (Math.random() < 0.5) {
          glitchBg.classList.toggle("glitch-flash");
        }
        paintTearFrame(true);
      }, i * step);
      glitchTimeouts.push(tid);
    }
    glitchTimeouts.push(setTimeout(clearTears, frames * step + 25));
  }

  function scheduleNextGlitch() {
    if (glitchBurstTimer) {
      clearTimeout(glitchBurstTimer);
      glitchBurstTimer = null;
    }
    if (!glitchEnabled || reducedMotion) return;
    glitchBurstTimer = setTimeout(() => {
      if (glitchEnabled) triggerHardGlitch(rand(160, 380));
      scheduleNextGlitch();
    }, rand(950, 2600));
  }

  function applyGlitchState(enabled) {
    glitchEnabled = Boolean(enabled && !reducedMotion);
    document.documentElement.classList.toggle("glitch-off", !glitchEnabled);
    if (glitchToggleBtn) {
      glitchToggleBtn.classList.toggle("on", glitchEnabled);
      glitchToggleBtn.setAttribute("aria-pressed", String(glitchEnabled));
      glitchToggleBtn.textContent = glitchEnabled ? "GLITCH" : "GLITCH OFF";
    }
    if (!glitchEnabled) {
      if (glitchBurstTimer) {
        clearTimeout(glitchBurstTimer);
        glitchBurstTimer = null;
      }
      clearTears();
    } else {
      triggerHardGlitch(220);
      scheduleNextGlitch();
    }
    try {
      localStorage.setItem(GLITCH_KEY, glitchEnabled ? "1" : "0");
    } catch (_) {
      // Ignore
    }
  }

  if (glitchToggleBtn) {
    glitchToggleBtn.addEventListener("click", () => {
      applyGlitchState(!glitchEnabled);
    });
  }

  // Brief sharp glitch pulse on nav clicks & skill filter switches
  navPills.forEach((p) => p.addEventListener("click", () => triggerHardGlitch(160)));
  filterPills.forEach((b) => b.addEventListener("click", () => triggerHardGlitch(140)));

  // Initialize glitch state
  document.documentElement.classList.toggle("glitch-off", !glitchEnabled);
  if (glitchToggleBtn) {
    glitchToggleBtn.classList.toggle("on", glitchEnabled);
    glitchToggleBtn.setAttribute("aria-pressed", String(glitchEnabled));
    glitchToggleBtn.textContent = glitchEnabled ? "GLITCH" : "GLITCH OFF";
  }
  if (glitchBg && tearEls.length && glitchEnabled) {
    scheduleNextGlitch();
    setTimeout(() => triggerHardGlitch(300), 350);
  }

  // ---------- 4-Theme Switcher + Auto-Cycle (syncs bg + palette + glitch) ----------
  const THEMES = ["cyan", "red", "yellow", "light"];
  const THEME_META_COLOR = {
    cyan: "#030710",
    red: "#070405",
    yellow: "#080807",
    light: "#f3f3f1",
  };
  const STORAGE_KEY = "aryan-portfolio-theme-v2";
  const AUTO_KEY = "aryan-portfolio-theme-auto";

  const rootEl = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const swatchBtns = Array.from(document.querySelectorAll(".theme-swatch"));
  const autoBtn = document.getElementById("themeAutoBtn");

  let autoTimer = null;

  function applyTheme(themeName, withGlitch = true) {
    const valid = THEMES.includes(themeName) ? themeName : "yellow";
    if (withGlitch && typeof triggerHardGlitch === "function") {
      triggerHardGlitch(280);
    }
    rootEl.dataset.theme = valid;
    if (metaTheme) metaTheme.setAttribute("content", THEME_META_COLOR[valid]);
    swatchBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themeBtn === valid);
    });
    try {
      localStorage.setItem(STORAGE_KEY, valid);
    } catch (_) {
      // Storage unavailable
    }
  }

  function cycleTheme() {
    const current = rootEl.dataset.theme || "yellow";
    const idx = THEMES.indexOf(current);
    const next = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next, true);
  }

  function setAutoCycle(enabled) {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
    if (autoBtn) {
      autoBtn.classList.toggle("on", enabled);
      autoBtn.setAttribute("aria-pressed", String(enabled));
    }
    if (enabled) {
      autoTimer = setInterval(cycleTheme, 9000);
    }
    try {
      localStorage.setItem(AUTO_KEY, enabled ? "1" : "0");
    } catch (_) {
      // Storage unavailable
    }
  }

  // Restore saved preferences (defaults to yellow)
  let initialTheme = "yellow";
  let initialAuto = false;
  try {
    initialTheme = localStorage.getItem(STORAGE_KEY) || "yellow";
    initialAuto = localStorage.getItem(AUTO_KEY) === "1";
  } catch (_) {
    // Ignore
  }
  applyTheme(initialTheme, false);
  setAutoCycle(initialAuto);

  swatchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setAutoCycle(false);
      applyTheme(btn.dataset.themeBtn, true);
    });
  });

  if (autoBtn) {
    autoBtn.addEventListener("click", () => {
      const next = !(autoBtn.classList.contains("on"));
      setAutoCycle(next);
      if (next) cycleTheme();
    });
  }

  // Keyboard shortcut: press "T" (outside inputs) to cycle themes with glitch
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "t" || e.key === "T") {
      setAutoCycle(false);
      cycleTheme();
    }
  });
})();

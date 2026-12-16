(() => {
  const THEME_KEY = "vk-theme";
  let boardEngine = null;

  function applyTheme(theme) {
    const t = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem(THEME_KEY, t); } catch (_) {}
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(t === "light"));
      btn.textContent = t === "light" ? "☾ Dark Paper" : "☀ Warm Paper";
    });
  }

  function setViewMode(mode, scrollTarget) {
    const isClean = mode === "clean";
    document.body.classList.toggle("mode-clean", isClean);
    document.body.classList.toggle("mode-board", !isClean);

    // Background music strictly plays ONLY in Interactive Board mode
    boardEngine?.setBoardModeActive(!isClean);

    const url = new URL(window.location.href);
    if (isClean) {
      url.searchParams.set("view", "clean");
    } else {
      url.searchParams.delete("view");
      url.hash = "";
    }
    window.history.replaceState({}, "", url.toString());

    if (isClean && scrollTarget) {
      window.requestAnimationFrame(() => {
        const el = document.querySelector(scrollTarget);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    } else if (isClean) {
      window.scrollTo({ top: 0 });
    }
  }

  function initSpotlight() {
    const spot = document.querySelector(".cursor-spotlight");
    if (!spot) return;
    window.addEventListener(
      "pointermove",
      (e) => {
        if (!document.body.classList.contains("mode-clean")) return;
        spot.style.setProperty("--mx", `${e.clientX}px`);
        spot.style.setProperty("--my", `${e.clientY}px`);
      },
      { passive: true }
    );
  }

  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll(".rail-nav a[href^='#']"));
    const sections = links
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
          }
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.01 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  document.addEventListener("DOMContentLoaded", () => {
    let savedTheme = "dark";
    try { savedTheme = localStorage.getItem(THEME_KEY) || "dark"; } catch (_) {}
    applyTheme(savedTheme);

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme");
        applyTheme(cur === "light" ? "dark" : "light");
      });
    });

    const drawer = document.getElementById("dossier-drawer");
    const dCoord = document.getElementById("dossier-coord");
    const dTitle = document.getElementById("dossier-title");
    const dSub = document.getElementById("dossier-sub");
    const dBody = document.getElementById("dossier-body");
    const progressEl = document.getElementById("hud-progress-count");

    const engine = window.VKRealm.createBoardEngine({
      onSelectLandmark(lm, count, total) {
        if (progressEl) {
          progressEl.textContent = count >= total ? `${count} / ${total} ✦` : `${count} / ${total}`;
        }
        dCoord.textContent = `SQUARE ${lm.square.toUpperCase()} · VISITED · ${lm.sub.toUpperCase()}`;
        dTitle.textContent = lm.title;
        dSub.textContent = lm.subtitle;

        const tagsHtml = lm.tags.length
          ? `<div class="dossier-tags">${lm.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>`
          : "";
        const linksHtml = lm.links.length
          ? `<div class="dossier-actions">${lm.links
              .map((l) => {
                if (l.action) {
                  return `<button type="button" class="dossier-link" data-drawer-action="${l.action}">${l.label} →</button>`;
                }
                const attrs = l.external ? 'target="_blank" rel="noopener noreferrer"' : "";
                return `<a class="dossier-link" href="${l.href}" ${attrs}>${l.label} ↗</a>`;
              })
              .join("")}</div>`
          : "";

        dBody.innerHTML = `${lm.html}${tagsHtml}${linksHtml}`;
        drawer.classList.add("is-open");
        drawer.setAttribute("aria-hidden", "false");
        document.getElementById("recruiter-prompt")?.classList.add("is-dismissed");

        const chip = document.querySelector(`[data-jump-lm="${lm.id}"]`);
        if (chip && !chip.textContent.startsWith("✓ ")) {
          chip.textContent = `✓ ${lm.label}`;
        }

        dBody.querySelectorAll("[data-drawer-action]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const act = btn.getAttribute("data-drawer-action");
            if (act === "clean") setViewMode("clean");
            else if (act === "clean-exp") setViewMode("clean", "#experience");
          });
        });

        const puzzleMount = dBody.querySelector("#drawer-chess-mount");
        if (puzzleMount) {
          window.VKRealm.mountChessPuzzle(puzzleMount, () => engine.celebrateBurst());
        }
      },
      onCloseLandmark() {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
      },
    });

    boardEngine = engine;
    window.__vkBoard = engine;

    const ribbon = document.getElementById("mobile-ribbon");
    if (ribbon && window.VKRealm?.LANDMARKS) {
      ribbon.innerHTML = window.VKRealm.LANDMARKS.map(
        (lm) => `<button type="button" class="ribbon-chip" data-jump-lm="${lm.id}">${lm.label}</button>`
      ).join("");
      ribbon.querySelectorAll("[data-jump-lm]").forEach((btn) => {
        btn.addEventListener("click", () => engine?.leapToLandmark(btn.getAttribute("data-jump-lm")));
      });
    }

    document.getElementById("dossier-close")?.addEventListener("click", () => engine?.closeLandmark());
    document.getElementById("dossier-prev")?.addEventListener("click", () => engine?.stepLandmark(-1));
    document.getElementById("dossier-next")?.addEventListener("click", () => engine?.stepLandmark(1));

    const knightBtn = document.getElementById("toggle-knight-rules");
    knightBtn?.addEventListener("click", () => {
      const next = knightBtn.getAttribute("aria-pressed") !== "true";
      knightBtn.setAttribute("aria-pressed", String(next));
      knightBtn.textContent = next ? "♞ Mode: War-Knight" : "✦ Mode: Architect";
      engine?.setKnightRules(next);
    });

    const soundBtn = document.getElementById("toggle-sound");
    soundBtn?.addEventListener("click", () => {
      const next = soundBtn.getAttribute("aria-pressed") !== "true";
      soundBtn.setAttribute("aria-pressed", String(next));
      soundBtn.textContent = next ? "♪ Music: On" : "♪ Music: Off";
      engine?.setSound(next);
    });

    const promptEl = document.getElementById("recruiter-prompt");
    document.querySelectorAll("[data-open-clean]").forEach((el) => {
      el.addEventListener("click", () => setViewMode("clean"));
    });
    document.querySelectorAll("[data-open-board]").forEach((el) => {
      el.addEventListener("click", () => setViewMode("board"));
    });
    document.getElementById("recruiter-dismiss")?.addEventListener("click", () => {
      promptEl?.classList.add("is-dismissed");
    });

    const cleanPuzzle = document.getElementById("clean-chess-mount");
    if (cleanPuzzle) {
      window.VKRealm.mountChessPuzzle(cleanPuzzle);
    }

    initSpotlight();
    initScrollSpy();

    const params = new URLSearchParams(window.location.search);
    if (params.get("view") === "clean" || ["#about", "#experience", "#projects", "#education"].includes(window.location.hash)) {
      setViewMode("clean", window.location.hash || null);
    } else {
      document.body.classList.add("mode-board");
      document.body.classList.remove("mode-clean");
      boardEngine?.setBoardModeActive(true);
    }
  });
})();

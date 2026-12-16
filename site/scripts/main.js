(() => {
  const THEME_KEY = "vk-theme";
  const DEPTH_KEY = "vk-depth";

  const PALETTE_ITEMS = [
    { label: "Home", kind: "Page", href: "/" },
    { label: "All Work & Case Studies", kind: "Page", href: "/work/" },
    { label: "Courtroom — Deterministic AI Coding Agent Harness", kind: "Open Source", href: "/work/courtroom/" },
    { label: "TradingAgents Live — Autonomous NSE Multi-Agent Platform", kind: "Case Study", href: "/work/trading-agents/" },
    { label: "AP Agent Harness (fourx-take-home) — Direct-SDK CLI Agent", kind: "Open Source", href: "/work/ap-agent-harness/" },
    { label: "OpenEnv RL Environments — Energy Grid & Task Manager", kind: "RL / OpenEnv", href: "/work/openenv-environments/" },
    { label: "Ox-ford Academy — Full-Stack LMS to $0 Static Edge", kind: "Case Study", href: "/work/oxford-academy/" },
    { label: "Engineering Notes", kind: "Writing", href: "/notes/" },
    { label: "Why Prompting Isn't a Guardrail", kind: "Note", href: "/notes/prompting-is-not-a-guardrail/" },
    { label: "About & Consulting", kind: "Page", href: "/about/" },
    { label: "Courtroom Live Interactive Demo", kind: "External", href: "https://krishnanvignesh.github.io/courtroom/", external: true },
    { label: "GitHub (@krishnanvignesh)", kind: "External", href: "https://github.com/krishnanvignesh", external: true },
    { label: "PyPI (agent-courtroom)", kind: "External", href: "https://pypi.org/project/agent-courtroom/", external: true },
    { label: "LinkedIn", kind: "External", href: "https://www.linkedin.com/in/vignesh-krishnan/", external: true },
  ];

  function applyTheme(theme) {
    const t = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem(THEME_KEY, t); } catch (_) {}
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(t === "light"));
      const icon = btn.querySelector("[data-theme-icon]");
      if (icon) icon.textContent = t === "light" ? "☾" : "☀";
    });
  }

  function applyDepth(mode) {
    const isEng = mode === "engineer";
    document.body.classList.toggle("engineer-mode", isEng);
    try { localStorage.setItem(DEPTH_KEY, isEng ? "engineer" : "simple"); } catch (_) {}
    document.querySelectorAll("[data-view-mode]").forEach((btn) => {
      const active = btn.getAttribute("data-view-mode") === (isEng ? "engineer" : "simple");
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function initThemeAndDepth() {
    let savedTheme = "dark";
    let savedDepth = "simple";
    try {
      savedTheme = localStorage.getItem(THEME_KEY) || "dark";
      savedDepth = localStorage.getItem(DEPTH_KEY) || "simple";
    } catch (_) {}

    applyTheme(savedTheme);
    applyDepth(savedDepth);

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme");
        applyTheme(cur === "light" ? "dark" : "light");
      });
    });

    document.querySelectorAll("[data-view-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyDepth(btn.getAttribute("data-view-mode") || "simple");
      });
    });
  }

  function initFilters() {
    const buttons = document.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-category]");
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-filter");
        buttons.forEach((b) => b.classList.toggle("active", b === btn));
        cards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const show = chosen === "all" || cat === chosen;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  function initCommandPalette() {
    const dialog = document.createElement("dialog");
    dialog.id = "cmd-palette";
    dialog.setAttribute("aria-label", "Quick navigation");
    dialog.innerHTML = `
      <div class="cmd-head">
        <span style="color:var(--dim);font-family:var(--font-mono);font-size:0.85rem;">&gt;</span>
        <input class="cmd-input" type="search" placeholder="Jump to a project, note, or link..." autocomplete="off" aria-label="Filter pages and links" />
        <span class="kbd">ESC</span>
      </div>
      <ul class="cmd-list" role="listbox"></ul>
    `;
    document.body.appendChild(dialog);

    const input = dialog.querySelector(".cmd-input");
    const list = dialog.querySelector(".cmd-list");
    let activeIdx = 0;

    function render(query) {
      const q = (query || "").trim().toLowerCase();
      const matches = PALETTE_ITEMS.filter(
        (item) => !q || item.label.toLowerCase().includes(q) || item.kind.toLowerCase().includes(q)
      );
      activeIdx = 0;
      if (!matches.length) {
        list.innerHTML = `<li class="cmd-empty">No matching destinations.</li>`;
        return;
      }
      list.innerHTML = matches
        .map((item, idx) => {
          const attrs = item.external ? 'target="_blank" rel="noopener noreferrer"' : "";
          return `<li class="cmd-item${idx === 0 ? " active" : ""}" role="option">
            <a href="${item.href}" ${attrs}><span>${item.label}</span><span class="cmd-kind">${item.kind}</span></a>
          </li>`;
        })
        .join("");
    }

    function openPalette() {
      input.value = "";
      render("");
      if (!dialog.open) dialog.showModal();
      input.focus();
    }

    document.querySelectorAll("[data-cmd-open]").forEach((btn) => {
      btn.addEventListener("click", openPalette);
    });

    input.addEventListener("input", () => render(input.value));

    input.addEventListener("keydown", (e) => {
      const items = Array.from(list.querySelectorAll(".cmd-item"));
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle("active", i === activeIdx));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle("active", i === activeIdx));
      } else if (e.key === "Escape") {
        e.preventDefault();
        dialog.close();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const link = items[activeIdx]?.querySelector("a");
        if (link) link.click();
      }
    });

    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });

    document.addEventListener("keydown", (e) => {
      const target = e.target;
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.open) dialog.close();
        else openPalette();
      } else if (!typing && e.key === "/") {
        e.preventDefault();
        openPalette();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemeAndDepth();
    initFilters();
    initCommandPalette();
  });
})();

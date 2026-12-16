(() => {
  const LANDMARKS = [
    {
      id: "about",
      col: 4,
      row: 7,
      square: "e1",
      piece: "king",
      label: "About",
      sub: "Origin · 9+ Years",
      accent: "#e2b262",
      title: "Vignesh Anand Krishnan",
      subtitle: "Senior AI & Distributed Backend Engineer · New Delhi / Gurugram",
      html: `
        <p>I have spent nearly a decade designing distributed backend systems and practical AI engineering pipelines — the kind that have to stay reliable at <strong>1M+ requests per minute</strong> and hold up when real users depend on them.</p>
        <p>Lately my work sits at the intersection of <strong>agentic AI and deterministic reliability</strong>: pairing LLMs with rule engines, AST-level guardrails, and clean systems design instead of trusting prompts alone.</p>
        <p>Currently pursuing my <strong>M.Sc. in Artificial Intelligence</strong> at Scaler alongside engineering leadership at Wood Mackenzie.</p>
      `,
      tags: ["Python", "Go", "AWS Bedrock", "Kafka", "Kubernetes", "Agentic AI"],
      links: [
        { label: "Open Full Clean Portfolio", action: "clean" },
        { label: "GitHub", href: "https://github.com/krishnanvignesh", external: true },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/vignesh-krishnan/", external: true },
      ],
    },
    {
      id: "woodmac",
      col: 3,
      row: 4,
      square: "d4",
      piece: "queen",
      label: "Wood Mackenzie",
      sub: "2024 — Present",
      accent: "#e7bc74",
      title: "Senior Engineer · Wood Mackenzie",
      subtitle: "Jan 2024 – Present · Gurugram",
      html: `
        <p>Leading AI-augmented engineering workflows, high-completeness market data pipelines, and platform modernization across energy intelligence products.</p>
        <ul>
          <li><strong>Hybrid AI + Rule-Engine Permitting (Spain BOE):</strong> Tested an AI-only prototype at ~35% accuracy, then architected <strong>Claude Haiku on AWS Bedrock + a deterministic rule engine</strong> lifting accuracy to <strong>&gt;98%</strong> across 3,304 energy projects with a decade of daily-updated history.</li>
          <li><strong>Doc-Gen-AI:</strong> Built an AWS Bedrock &amp; Lambda documentation platform across <strong>50 repositories</strong>, cutting reporting effort by <strong>40%</strong> for 100 users.</li>
          <li><strong>Market Data &amp; Scale:</strong> Raised EPEX Kafka pipeline completeness from <strong>60% → 100%</strong>; built a reusable rule engine cutting scraper build time from <strong>3 days → 2 hours</strong>; led Python 3.9 → 3.12 migration across <strong>50 microservices &amp; 750+ scrapers</strong> while guiding up to 4 engineers.</li>
        </ul>
      `,
      tags: ["Python", "AWS Bedrock", "Lambda", "Kafka", "Claude Haiku", "Rule Engines"],
      links: [{ label: "See Full Timeline", action: "clean-exp" }],
    },
    {
      id: "delhivery",
      col: 0,
      row: 3,
      square: "a5",
      piece: "rook",
      label: "Delhivery",
      sub: "2021 — 2024",
      accent: "#d4854a",
      title: "Senior Software Developer · Delhivery",
      subtitle: "Jan 2021 – Jan 2024 · Gurugram",
      html: `
        <p>Built high-throughput logistics infrastructure and led backend microservice decomposition for India's largest parcel network.</p>
        <ul>
          <li><strong>Load Pulsing &amp; Back-Pressure:</strong> Architected a <strong>Redis + Kafka</strong> ingestion control system sustaining <strong>1,000,000+ requests/minute</strong> across 100 delivery centres during peak loads.</li>
          <li><strong>Microservices &amp; Cloud:</strong> Decomposed legacy monoliths into <strong>Go and Python microservices on Kubernetes</strong> with automated CI/CD, plus AWS Lambda, Kinesis, and DynamoDB services for distance, OD-TAT, and TMS workflows.</li>
          <li><strong>Mentorship:</strong> Directed and mentored 4 junior engineers across core services.</li>
        </ul>
      `,
      tags: ["Python", "Go", "Kafka", "Redis", "Kubernetes", "AWS Kinesis"],
      links: [{ label: "See Full Timeline", action: "clean-exp" }],
    },
    {
      id: "foundations",
      col: 6,
      row: 3,
      square: "g5",
      piece: "bishop",
      label: "2017–21",
      sub: "Cians · Aquevix · Aon",
      accent: "#b59a72",
      title: "Earlier Engineering Foundations",
      subtitle: "2017 – 2021 · Cians Analytics, Aquevix Solution, Aon",
      html: `
        <ul>
          <li><strong>Cians Analytics (2019–2021 · Associate):</strong> Engineered an AWS S3 financial data validation and ingestion backbone powering ML revenue models; accelerated Python pipelines across 15 sources by <strong>50%</strong>.</li>
          <li><strong>Aquevix Solution (2018–2019 · Django/Python Dev):</strong> Built Django product/server analysis tools, an NLP-integrated Wagtail CMS, and an HR workflow system reducing ticket turnaround by <strong>25%</strong>.</li>
          <li><strong>Aon (2017–2018 · Software Engineer I):</strong> Built a <strong>Golang / Hyperledger Fabric</strong> B2B blockchain proof of concept (<strong>Impromptu Recognition Award</strong>, Jan 2018) and automated ledger indexing in Python (-25% errors).</li>
        </ul>
      `,
      tags: ["Go", "Python", "Django", "AWS S3", "Hyperledger Fabric", "NLP"],
      links: [{ label: "See Full Timeline", action: "clean-exp" }],
    },
    {
      id: "courtroom",
      col: 1,
      row: 6,
      square: "b2",
      piece: "gavel",
      label: "Courtroom",
      sub: "Open Source · Flagship",
      accent: "#7fa889",
      title: "Courtroom — Anti-Cheat Harness for AI Coding Agents",
      subtitle: "Open Source · PyPI · MCP Server · GitHub Action",
      html: `
        <p>AI coding agents love taking shortcuts — weakening assertions, bypassing git hooks, or touching files outside their brief. <strong>Courtroom</strong> enforces deterministic guardrails at the tool boundary instead of hoping system prompts hold.</p>
        <ul>
          <li>Pure Python stdlib pre-tool and diff-review hooks with sub-millisecond local checks and zero LLM runtime cost.</li>
          <li><strong>AST-stripped blind spec testing:</strong> strips implementation bodies so an independent verifier tests against contracts rather than mirroring buggy code.</li>
          <li>Ships as a CLI (<code>agent-courtroom</code> on PyPI), 13-tool MCP server, and native integration for Claude Code, Codex, Cursor, Antigravity, and GitHub Actions.</li>
        </ul>
      `,
      tags: ["Python", "AST", "MCP", "PyPI", "GitHub Actions"],
      links: [
        { label: "Live Interactive Demo", href: "https://krishnanvignesh.github.io/courtroom/", external: true },
        { label: "GitHub Repo", href: "https://github.com/krishnanvignesh/courtroom", external: true },
        { label: "PyPI", href: "https://pypi.org/project/agent-courtroom/", external: true },
      ],
    },
    {
      id: "ngo",
      col: 6,
      row: 6,
      square: "g2",
      piece: "prism",
      label: "Community & Lab",
      sub: "NGO · Private Workshop",
      accent: "#9bb392",
      title: "NGO-Farmer-Analysis & Private Workshop",
      subtitle: "Community Engineering & Discreet Ongoing Builds",
      html: `
        <p><strong>NGO-Farmer-Analysis (Public):</strong> Built with Scaler Community Projects for <strong>SS-SWERA NGO</strong> — a web platform helping field teams digitize and analyze farmer crop yield data and cultivation methods.</p>
        <p><strong>In the Workshop (Private):</strong> Alongside my open-source tooling, I actively build and iterate on private experiments in autonomous multi-agent decision loops and lightweight web products.</p>
      `,
      tags: ["Python", "Web Systems", "Community Impact", "Multi-Agent R&D"],
      links: [
        { label: "NGO-Farmer-Analysis Repo", href: "https://github.com/krishnanvignesh/NGO-Farmer-Analysis", external: true },
      ],
    },
    {
      id: "gaming",
      col: 1,
      row: 1,
      square: "b7",
      piece: "blade",
      label: "Off the Clock",
      sub: "Chess · Games · Puzzle",
      accent: "#d46b3e",
      title: "Off the Clock — Games & Chess",
      subtitle: "RPGs, Chess, Racing, FPS & League of Legends",
      html: `
        <p>Outside engineering, I'm a well-rounded gamer — from mythic story-driven RPGs like <strong>God of War</strong> to <strong>racing games</strong>, <strong>FPS</strong>, <strong>League of Legends</strong>, and regular <strong>chess</strong> matches.</p>
        <p>Since you landed on this square, test your tactics below — White to move, <strong>mate in 1</strong>:</p>
        <div id="drawer-chess-mount"></div>
      `,
      tags: ["Chess", "God of War", "Racing", "FPS", "League of Legends"],
      links: [],
    },
    {
      id: "contact",
      col: 4,
      row: 0,
      square: "e8",
      piece: "crown",
      label: "Contact",
      sub: "Hire · Collaborate",
      accent: "#f0c878",
      title: "Let's Build Together",
      subtitle: "Open to Senior AI / Backend Roles & Select Advisory",
      html: `
        <p>Looking for a senior engineer who can architect high-throughput backend infrastructure <em>and</em> ship deterministic AI systems to production? I'd love to talk.</p>
        <ul>
          <li><strong>Email:</strong> krishnanvignesh@outlook.com</li>
          <li><strong>Education:</strong> M.Sc. in AI (Scaler, 2025–Present) · B.E. Computer Science (2012–2016)</li>
          <li><strong>Publication:</strong> <em>Intellectual Controller: Time to Change the World Around You</em> (ICETET, 2016)</li>
        </ul>
      `,
      tags: ["Senior Backend", "AI Systems", "Solutions Architecture", "Open to Talk"],
      links: [
        { label: "Email Vignesh", href: "mailto:krishnanvignesh@outlook.com", external: false },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/vignesh-krishnan/", external: true },
        { label: "Clean Portfolio View", action: "clean" },
      ],
    },
  ];

  /* =========================================================
     VERIFIED MATE-IN-1 CHESS PUZZLES
     ========================================================= */
  const PUZZLES = [
    {
      name: "Puzzle 1 · Back-Rank Mate in 1",
      hint: "White to move — find checkmate in 1 move.",
      from: "d1",
      to: "d8",
      notation: "1. Rd8#",
      pieces: {
        g8: { c: "b", g: "♚" },
        f7: { c: "b", g: "♟" },
        g7: { c: "b", g: "♟" },
        h7: { c: "b", g: "♟" },
        d1: { c: "w", g: "♖" },
        g1: { c: "w", g: "♔" },
        f2: { c: "w", g: "♙" },
        g2: { c: "w", g: "♙" },
        h2: { c: "w", g: "♙" },
      },
    },
    {
      name: "Puzzle 2 · Diagonal Strike — Mate in 1",
      hint: "White to move (Queen + Bishop coordination on f7)",
      from: "f3",
      to: "f7",
      notation: "1. Qxf7#",
      pieces: {
        e8: { c: "b", g: "♚" },
        d8: { c: "b", g: "♛" },
        f8: { c: "b", g: "♝" },
        d7: { c: "b", g: "♟" },
        e7: { c: "b", g: "♟" },
        f7: { c: "b", g: "♟" },
        f3: { c: "w", g: "♕" },
        c4: { c: "w", g: "♗" },
        g1: { c: "w", g: "♔" },
      },
    },
  ];

  const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];

  function mountChessPuzzle(container, onSolve) {
    if (!container) return;
    let puzzleIdx = 0;
    let selected = null;
    let solved = false;
    let boardState = {};

    function loadPuzzle(idx) {
      puzzleIdx = idx % PUZZLES.length;
      const p = PUZZLES[puzzleIdx];
      boardState = {};
      Object.keys(p.pieces).forEach((sq) => {
        boardState[sq] = { ...p.pieces[sq] };
      });
      selected = null;
      solved = false;
      render();
    }

    function render(statusText) {
      const p = PUZZLES[puzzleIdx];
      const squaresHtml = [];
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const sq = `${FILES[c]}${8 - r}`;
          const isLight = (r + c) % 2 === 0;
          const piece = boardState[sq];
          const cls = [
            "mc-sq",
            isLight ? "light" : "dark",
            piece ? (piece.c === "w" ? "piece-w" : "piece-b") : "",
            selected === sq ? "selected" : "",
            solved && sq === p.to ? "solved" : "",
          ]
            .filter(Boolean)
            .join(" ");
          squaresHtml.push(
            `<button type="button" class="${cls}" data-sq="${sq}" aria-label="Square ${sq}">${piece ? piece.g : ""}</button>`
          );
        }
      }

      container.innerHTML = `
        <div class="mini-chess-wrap">
          <div class="mini-chess-head">
            <span>${p.name}</span>
            <button type="button" class="dossier-nav-btn" data-next-puzzle>${solved ? "Next Puzzle →" : "Switch"}</button>
          </div>
          <div class="mini-chess-board">${squaresHtml.join("")}</div>
          <div class="mini-chess-status">${statusText || p.hint}</div>
        </div>
      `;

      container.querySelector("[data-next-puzzle]").addEventListener("click", () => {
        loadPuzzle(puzzleIdx + 1);
      });

      container.querySelectorAll(".mc-sq").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (solved) return;
          const sq = btn.getAttribute("data-sq");
          const piece = boardState[sq];
          if (!selected) {
            if (piece && piece.c === "w") {
              selected = sq;
              render(`Selected ${sq} — choose destination square.`);
            } else {
              render("Pick a White piece first.");
            }
            return;
          }
          if (selected === sq) {
            selected = null;
            render();
            return;
          }
          if (selected === p.from && sq === p.to) {
            boardState[p.to] = boardState[p.from];
            delete boardState[p.from];
            selected = null;
            solved = true;
            render(`Checkmate! ${p.notation} — nicely spotted.`);
            if (typeof onSolve === "function") onSolve();
          } else if (piece && piece.c === "w") {
            selected = sq;
            render(`Selected ${sq} — find the forced mate in 1.`);
          } else {
            selected = null;
            render("Not mate in 1 — try again.");
          }
        });
      });
    }

    loadPuzzle(0);
  }

  /* =========================================================
     PROCEDURAL WOODEN CHESS "TOK" SOUND (ZERO EXTERNAL ASSETS)
     ========================================================= */
  class WoodAudio {
    constructor() {
      this.enabled = true;
      this.ctx = null;
    }

    play(pitch = 165, gainPeak = 0.14) {
      if (!this.enabled) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!this.ctx) this.ctx = new AudioCtx();
        if (this.ctx.state === "suspended") this.ctx.resume();

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(pitch, now);
        osc.frequency.exponentialRampToValueAtTime(52, now + 0.085);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
      } catch (_) {}
    }
  }

  /* =========================================================
     2.5D ISOMETRIC LIVING CHESSBOARD ENGINE
     ========================================================= */
  function createBoardEngine(opts) {
    const canvas = document.getElementById("realm-canvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    const audio = new WoodAudio();

    const visited = new Set(["about"]);
    let activeLandmark = null;
    let knightRules = false;
    let moveCount = 0;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Camera state (smoothly pans left when drawer opens on desktop)
    let camShiftX = 0;
    let targetShiftX = 0;
    let mouseParallaxX = 0;
    let mouseParallaxY = 0;
    let shakeMag = 0;

    // Player Knight state (starts on e3 in wide-open golden foreground)
    const knight = {
      col: 4,
      row: 5,
      fromCol: 4,
      fromRow: 5,
      toCol: 4,
      toRow: 5,
      t: 1,
      duration: 0.42,
      moving: false,
      pendingLandmark: null,
    };

    let hoverTile = null;
    let hoverLandmark = null;
    let pillHitBoxes = [];
    const ripples = [];
    const dust = [];
    const embers = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + Math.random() * 1.8,
      speed: 0.006 + Math.random() * 0.012,
      drift: (Math.random() - 0.5) * 0.006,
      alpha: 0.14 + Math.random() * 0.28,
    }));

    function getMetrics() {
      const drawerOpen = Boolean(activeLandmark) && vw >= 1024;
      const availW = drawerOpen ? vw - 470 : vw;
      const tw = Math.max(18, Math.min((availW - 60) / 17.6, (vh - 175) / 10.6, 54));
      const th = tw * 0.5;
      const cx = vw * 0.5 + camShiftX + mouseParallaxX;
      const cy = vh * 0.525 + mouseParallaxY;
      return { tw, th, cx, cy };
    }

    function isoToScreen(u, v, m) {
      return {
        x: m.cx + (u - v) * m.tw,
        y: m.cy + (u + v - 8) * m.th,
      };
    }

    function screenToTile(sx, sy, m) {
      const dx = (sx - m.cx) / m.tw;
      const dy = (sy - m.cy) / m.th + 8;
      const u = (dx + dy) * 0.5;
      const v = (dy - dx) * 0.5;
      const col = Math.floor(u);
      const row = Math.floor(v);
      if (col < 0 || col > 7 || row < 0 || row > 7) return null;
      return { col, row };
    }

    function isKnightLegal(c1, r1, c2, r2) {
      const dc = Math.abs(c1 - c2);
      const dr = Math.abs(r1 - r2);
      return (dc === 2 && dr === 1) || (dc === 1 && dr === 2);
    }

    function findLandmarkAt(col, row) {
      return LANDMARKS.find((l) => l.col === col && l.row === row) || null;
    }

    function spawnLandingFX(col, row, accent = "#d4a259") {
      ripples.push({ col: col + 0.5, row: row + 0.5, t: 0, color: accent });
      for (let i = 0; i < 12; i++) {
        const ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.35;
        const spd = 28 + Math.random() * 52;
        dust.push({
          col: col + 0.5,
          row: row + 0.5,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd * 0.55 - 24,
          t: 0,
          life: 0.45 + Math.random() * 0.25,
          color: accent,
        });
      }
      shakeMag = 3.2;
    }

    function celebrateBurst() {
      const m = getMetrics();
      const target = activeLandmark || { col: knight.col, row: knight.row };
      spawnLandingFX(target.col, target.row, "#7fa889");
      spawnLandingFX(target.col, target.row, "#f0c878");
      audio.play(260, 0.16);
      void m;
    }

    function leapTo(col, row, landmarkOverride = null) {
      if (col < 0 || col > 7 || row < 0 || row > 7) return;
      if (knightRules && !isKnightLegal(knight.col, knight.row, col, row)) {
        // Gentle feedback if clicking an illegal square in Knight Rules mode
        const lm = landmarkOverride || findLandmarkAt(col, row);
        if (lm && lm.col === knight.col && lm.row === knight.row) {
          openLandmark(lm);
        }
        return;
      }

      const targetLm = landmarkOverride || findLandmarkAt(col, row);
      if (col === knight.col && row === knight.row && !knight.moving) {
        if (targetLm) openLandmark(targetLm);
        return;
      }

      knight.fromCol = knight.col;
      knight.fromRow = knight.row;
      knight.toCol = col;
      knight.toRow = row;
      knight.t = 0;
      const dist = Math.hypot(col - knight.col, row - knight.row);
      knight.duration = Math.min(0.56, 0.24 + dist * 0.06);
      knight.moving = true;
      knight.pendingLandmark = targetLm;
      moveCount += 1;
      audio.play(190, 0.08);
    }

    function openLandmark(lm) {
      activeLandmark = lm;
      visited.add(lm.id);
      targetShiftX = vw >= 1024 ? -215 : 0;
      if (opts && typeof opts.onSelectLandmark === "function") {
        opts.onSelectLandmark(lm, visited.size, LANDMARKS.length);
      }
    }

    function closeLandmark() {
      activeLandmark = null;
      targetShiftX = 0;
      if (opts && typeof opts.onCloseLandmark === "function") {
        opts.onCloseLandmark();
      }
    }

    function resize() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      targetShiftX = activeLandmark && vw >= 1024 ? -215 : 0;
    }

    /* ---------- Drawing helpers ---------- */
    function drawDiamond(u, v, size, m, fill, stroke, lineWidth = 1) {
      const p0 = isoToScreen(u, v, m);
      const p1 = isoToScreen(u + size, v, m);
      const p2 = isoToScreen(u + size, v + size, m);
      const p3 = isoToScreen(u, v + size, m);
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }
    }

    function drawPlinth(m) {
      const pad = 0.42;
      const depth = Math.max(14, m.tw * 0.46);
      const top0 = isoToScreen(-pad, -pad, m);
      const top1 = isoToScreen(8 + pad, -pad, m);
      const top2 = isoToScreen(8 + pad, 8 + pad, m);
      const top3 = isoToScreen(-pad, 8 + pad, m);

      // Soft ambient drop shadow beneath plinth
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(top0.x, top0.y + depth + 26);
      ctx.lineTo(top1.x + 12, top1.y + depth + 26);
      ctx.lineTo(top2.x, top2.y + depth + 34);
      ctx.lineTo(top3.x - 12, top3.y + depth + 26);
      ctx.closePath();
      ctx.fillStyle = "rgba(0, 0, 0, 0.56)";
      ctx.filter = "blur(18px)";
      ctx.fill();
      ctx.restore();

      // Left front slab face (top3 -> top2)
      ctx.beginPath();
      ctx.moveTo(top3.x, top3.y);
      ctx.lineTo(top2.x, top2.y);
      ctx.lineTo(top2.x, top2.y + depth);
      ctx.lineTo(top3.x, top3.y + depth);
      ctx.closePath();
      const gradL = ctx.createLinearGradient(top3.x, top3.y, top2.x, top2.y + depth);
      gradL.addColorStop(0, "#26211c");
      gradL.addColorStop(1, "#161310");
      ctx.fillStyle = gradL;
      ctx.fill();

      // Right front slab face (top2 -> top1)
      ctx.beginPath();
      ctx.moveTo(top2.x, top2.y);
      ctx.lineTo(top1.x, top1.y);
      ctx.lineTo(top1.x, top1.y + depth);
      ctx.lineTo(top2.x, top2.y + depth);
      ctx.closePath();
      const gradR = ctx.createLinearGradient(top1.x, top1.y, top2.x, top2.y + depth);
      gradR.addColorStop(0, "#1c1814");
      gradR.addColorStop(1, "#0f0d0b");
      ctx.fillStyle = gradR;
      ctx.fill();

      // Outer stone rim top face
      ctx.beginPath();
      ctx.moveTo(top0.x, top0.y);
      ctx.lineTo(top1.x, top1.y);
      ctx.lineTo(top2.x, top2.y);
      ctx.lineTo(top3.x, top3.y);
      ctx.closePath();
      ctx.fillStyle = "#1b1815";
      ctx.fill();
      ctx.strokeStyle = "rgba(212, 162, 89, 0.34)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Subtle carved brass edge coordinates along front-left (a-h) and front-right (1-8)
      if (m.tw >= 26) {
        ctx.font = `500 ${Math.max(9, Math.round(m.tw * 0.21))}px "JetBrains Mono", monospace`;
        ctx.fillStyle = "rgba(212, 162, 89, 0.45)";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        for (let c = 0; c < 8; c++) {
          const p = isoToScreen(c + 0.5, 8 + pad * 0.56, m);
          ctx.fillText(FILES[c], p.x, p.y);
        }
        for (let r = 0; r < 8; r++) {
          const p = isoToScreen(8 + pad * 0.56, r + 0.5, m);
          ctx.fillText(String(8 - r), p.x, p.y);
        }
      }
    }

    function drawSculptedPiece(x, y, scale, kind, accent, isActive, isVisited, time) {
      const bob = Math.sin(time * 2.2 + x * 0.02) * (isActive ? 2.6 : 1.1);
      const py = y + bob;

      // Cast shadow on tile
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(x, y + 2 * scale, 16 * scale, 8 * scale, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.46)";
      ctx.fill();

      // Ground beacon ring
      ctx.beginPath();
      ctx.ellipse(x, y + 1 * scale, 19 * scale, 9.5 * scale, 0, 0, Math.PI * 2);
      ctx.strokeStyle = isActive
        ? accent
        : isVisited
        ? "rgba(212, 162, 89, 0.45)"
        : "rgba(212, 162, 89, 0.22)";
      ctx.lineWidth = isActive ? 2 : 1.2;
      ctx.stroke();

      // Pedestal base
      const baseGrad = ctx.createLinearGradient(x - 13 * scale, py, x + 13 * scale, py);
      baseGrad.addColorStop(0, "#3a322a");
      baseGrad.addColorStop(0.45, "#5c4d3c");
      baseGrad.addColorStop(1, "#221d18");

      ctx.beginPath();
      ctx.ellipse(x, py - 2 * scale, 13 * scale, 6.2 * scale, 0, 0, Math.PI * 2);
      ctx.fillStyle = baseGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(231, 188, 116, 0.4)";
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Turned metallic column body
      const bodyGrad = ctx.createLinearGradient(x - 10 * scale, py - 34 * scale, x + 10 * scale, py - 4 * scale);
      bodyGrad.addColorStop(0, accent);
      bodyGrad.addColorStop(0.5, "#f5e3be");
      bodyGrad.addColorStop(1, "#6c5231");

      ctx.fillStyle = bodyGrad;
      ctx.strokeStyle = "rgba(20, 16, 12, 0.65)";
      ctx.lineWidth = 1;

      if (kind === "king") {
        ctx.beginPath();
        ctx.moveTo(x - 9 * scale, py - 3 * scale);
        ctx.quadraticCurveTo(x - 5 * scale, py - 18 * scale, x - 8 * scale, py - 29 * scale);
        ctx.lineTo(x + 8 * scale, py - 29 * scale);
        ctx.quadraticCurveTo(x + 5 * scale, py - 18 * scale, x + 9 * scale, py - 3 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Cross finial
        ctx.fillRect(x - 2 * scale, py - 41 * scale, 4 * scale, 12 * scale);
        ctx.fillRect(x - 6 * scale, py - 37 * scale, 12 * scale, 3.5 * scale);
      } else if (kind === "queen") {
        ctx.beginPath();
        ctx.moveTo(x - 10 * scale, py - 3 * scale);
        ctx.quadraticCurveTo(x - 5 * scale, py - 18 * scale, x - 10 * scale, py - 31 * scale);
        ctx.lineTo(x - 4 * scale, py - 26 * scale);
        ctx.lineTo(x, py - 36 * scale);
        ctx.lineTo(x + 4 * scale, py - 26 * scale);
        ctx.lineTo(x + 10 * scale, py - 31 * scale);
        ctx.quadraticCurveTo(x + 5 * scale, py - 18 * scale, x + 10 * scale, py - 3 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, py - 38 * scale, 2.8 * scale, 0, Math.PI * 2);
        ctx.fill();
      } else if (kind === "rook" || kind === "gavel") {
        ctx.beginPath();
        ctx.moveTo(x - 9 * scale, py - 3 * scale);
        ctx.lineTo(x - 7.5 * scale, py - 27 * scale);
        ctx.lineTo(x - 10 * scale, py - 27 * scale);
        ctx.lineTo(x - 10 * scale, py - 35 * scale);
        ctx.lineTo(x - 5 * scale, py - 35 * scale);
        ctx.lineTo(x - 5 * scale, py - 31 * scale);
        ctx.lineTo(x - 2 * scale, py - 31 * scale);
        ctx.lineTo(x - 2 * scale, py - 35 * scale);
        ctx.lineTo(x + 2 * scale, py - 35 * scale);
        ctx.lineTo(x + 2 * scale, py - 31 * scale);
        ctx.lineTo(x + 5 * scale, py - 31 * scale);
        ctx.lineTo(x + 5 * scale, py - 35 * scale);
        ctx.lineTo(x + 10 * scale, py - 35 * scale);
        ctx.lineTo(x + 10 * scale, py - 27 * scale);
        ctx.lineTo(x + 7.5 * scale, py - 27 * scale);
        ctx.lineTo(x + 9 * scale, py - 3 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (kind === "bishop" || kind === "prism") {
        ctx.beginPath();
        ctx.moveTo(x - 9 * scale, py - 3 * scale);
        ctx.quadraticCurveTo(x - 5 * scale, py - 17 * scale, x - 7 * scale, py - 27 * scale);
        ctx.quadraticCurveTo(x, py - 40 * scale, x + 7 * scale, py - 27 * scale);
        ctx.quadraticCurveTo(x + 5 * scale, py - 17 * scale, x + 9 * scale, py - 3 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, py - 37 * scale, 2.6 * scale, 0, Math.PI * 2);
        ctx.fill();
      } else if (kind === "blade") {
        // Stylized standing sword / obelisk (God of War nod)
        ctx.beginPath();
        ctx.moveTo(x - 3 * scale, py - 3 * scale);
        ctx.lineTo(x - 4 * scale, py - 28 * scale);
        ctx.lineTo(x, py - 41 * scale);
        ctx.lineTo(x + 4 * scale, py - 28 * scale);
        ctx.lineTo(x + 3 * scale, py - 3 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Crossguard
        ctx.fillRect(x - 9 * scale, py - 14 * scale, 18 * scale, 3 * scale);
      } else {
        // Crown monument (Contact)
        ctx.beginPath();
        ctx.moveTo(x - 11 * scale, py - 4 * scale);
        ctx.lineTo(x - 13 * scale, py - 25 * scale);
        ctx.lineTo(x - 5 * scale, py - 17 * scale);
        ctx.lineTo(x, py - 32 * scale);
        ctx.lineTo(x + 5 * scale, py - 17 * scale);
        ctx.lineTo(x + 13 * scale, py - 25 * scale);
        ctx.lineTo(x + 11 * scale, py - 4 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawPlayerKnight(m, time) {
      let col = knight.col;
      let row = knight.row;
      let jumpY = 0;

      if (knight.moving) {
        const t = knight.t;
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        col = knight.fromCol + (knight.toCol - knight.fromCol) * ease;
        row = knight.fromRow + (knight.toRow - knight.fromRow) * ease;
        const dist = Math.hypot(knight.toCol - knight.fromCol, knight.toRow - knight.fromRow);
        const peak = 38 + Math.min(dist, 6) * 11;
        jumpY = Math.sin(Math.PI * t) * peak;
      }

      const pos = isoToScreen(col + 0.5, row + 0.5, m);
      const scale = m.tw / 42;
      const idleBob = knight.moving ? 0 : Math.sin(time * 3.1) * 1.4;
      const py = pos.y - jumpY + idleBob;

      ctx.save();
      // Ground shadow shrinks as knight arcs upward
      const shScale = Math.max(0.42, 1 - jumpY / 140);
      ctx.beginPath();
      ctx.ellipse(pos.x, pos.y + 3 * scale, 16 * scale * shScale, 8 * scale * shScale, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 0, 0, ${0.52 * shScale})`;
      ctx.fill();

      // Player halo ring
      ctx.beginPath();
      ctx.ellipse(pos.x, pos.y + 2 * scale, 21 * scale, 10.5 * scale, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(245, 232, 206, 0.65)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Sculpted Ivory & Brass Horsehead Knight
      const kGrad = ctx.createLinearGradient(pos.x - 12 * scale, py - 42 * scale, pos.x + 12 * scale, py);
      kGrad.addColorStop(0, "#fffdf8");
      kGrad.addColorStop(0.55, "#e6dac6");
      kGrad.addColorStop(1, "#9a8567");

      // Pedestal
      ctx.beginPath();
      ctx.ellipse(pos.x, py - 2 * scale, 13 * scale, 6 * scale, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#d4a259";
      ctx.fill();

      // Silhouette of horsehead knight
      ctx.beginPath();
      ctx.moveTo(pos.x - 10 * scale, py - 4 * scale);
      ctx.lineTo(pos.x - 8 * scale, py - 18 * scale);
      ctx.quadraticCurveTo(pos.x - 12 * scale, py - 30 * scale, pos.x - 4 * scale, py - 41 * scale);
      ctx.lineTo(pos.x - 1 * scale, py - 45 * scale); // ear
      ctx.lineTo(pos.x + 3 * scale, py - 39 * scale);
      ctx.lineTo(pos.x + 12 * scale, py - 31 * scale); // muzzle
      ctx.lineTo(pos.x + 9 * scale, py - 26 * scale);
      ctx.lineTo(pos.x + 3 * scale, py - 28 * scale); // jaw
      ctx.quadraticCurveTo(pos.x + 8 * scale, py - 17 * scale, pos.x + 10 * scale, py - 4 * scale);
      ctx.closePath();
      ctx.fillStyle = kGrad;
      ctx.fill();
      ctx.strokeStyle = "#191512";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Brass eye accent
      ctx.beginPath();
      ctx.arc(pos.x + 2.2 * scale, py - 34 * scale, 1.6 * scale, 0, Math.PI * 2);
      ctx.fillStyle = "#191512";
      ctx.fill();

      ctx.restore();
    }

    function drawLabelPill(x, y, label, sub, isHot, isVisited) {
      ctx.save();
      const compact = vw < 680;
      const fontMain = `${isHot ? 600 : 500} ${compact ? 11 : 12}px "Plus Jakarta Sans", sans-serif`;
      ctx.font = fontMain;
      const twMain = ctx.measureText(label).width;
      const padX = compact ? 8 : 10;
      const w = twMain + padX * 2 + (isVisited ? 10 : 0);
      const h = compact ? 22 : 24;
      const bx = x - w * 0.5;
      const by = y - h;

      ctx.beginPath();
      ctx.roundRect(bx, by, w, h, 999);
      ctx.fillStyle = isHot ? "rgba(38, 32, 24, 0.96)" : "rgba(18, 16, 14, 0.86)";
      ctx.fill();
      ctx.strokeStyle = isHot
        ? "#e7bc74"
        : isVisited
        ? "rgba(212, 162, 89, 0.45)"
        : "rgba(235, 224, 206, 0.22)";
      ctx.lineWidth = isHot ? 1.4 : 1;
      ctx.stroke();

      if (isVisited) {
        ctx.beginPath();
        ctx.arc(bx + padX + 2, by + h * 0.5, 2.7, 0, Math.PI * 2);
        ctx.fillStyle = "#d4a259";
        ctx.fill();
      }

      ctx.fillStyle = isHot ? "#fff7e8" : "#e3dacb";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(label, bx + padX + (isVisited ? 9 : 0), by + h * 0.5 + 0.5);
      ctx.restore();

      return { x: bx, y: by, w, h };
    }

    /* ---------- Animation loop ---------- */
    let lastTs = performance.now();
    let rafId = 0;

    function frame(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const time = now / 1000;

      // Smooth camera shift
      camShiftX += (targetShiftX - camShiftX) * Math.min(1, dt * 8);
      if (shakeMag > 0.05) shakeMag *= Math.pow(0.04, dt);
      else shakeMag = 0;

      // Update Knight leap
      if (knight.moving) {
        knight.t += dt / knight.duration;
        if (knight.t >= 1) {
          knight.t = 1;
          knight.moving = false;
          knight.col = knight.toCol;
          knight.row = knight.toRow;
          const lm = knight.pendingLandmark;
          knight.pendingLandmark = null;
          spawnLandingFX(knight.col, knight.row, lm ? lm.accent : "#d4a259");
          audio.play(138, 0.14);
          if (lm) openLandmark(lm);
        }
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, vw, vh);

      // Ambient floating warm embers
      for (const e of embers) {
        e.y -= e.speed * dt;
        e.x += e.drift * dt;
        if (e.y < -0.05) {
          e.y = 1.05;
          e.x = Math.random();
        }
        ctx.beginPath();
        ctx.arc(e.x * vw, e.y * vh, e.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 178, 98, ${e.alpha})`;
        ctx.fill();
      }

      if (shakeMag > 0.1) {
        ctx.translate((Math.random() - 0.5) * shakeMag, (Math.random() - 0.5) * shakeMag);
      }

      const m = getMetrics();
      drawPlinth(m);

      // Draw 8x8 carved stone tiles
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const isLight = (r + c) % 2 === 0;
          const lm = findLandmarkAt(c, r);
          const isHover = hoverTile && hoverTile.col === c && hoverTile.row === r;
          const isLegalJump =
            knightRules && !knight.moving && isKnightLegal(knight.col, knight.row, c, r);

          let fill = isLight ? "#2c2722" : "#1c1916";
          if (lm && visited.has(lm.id)) {
            fill = isLight ? "#342d24" : "#241f19";
          }
          if (isHover) {
            fill = "#3b3227";
          }

          drawDiamond(c, r, 1, m, fill, "rgba(235, 224, 206, 0.06)", 0.9);

          if (isLegalJump) {
            drawDiamond(
              c + 0.16,
              r + 0.16,
              0.68,
              m,
              "rgba(212, 162, 89, 0.16)",
              "rgba(231, 188, 116, 0.75)",
              1.3
            );
          } else if (isHover) {
            drawDiamond(c + 0.04, r + 0.04, 0.92, m, null, "rgba(231, 188, 116, 0.72)", 1.5);
          }
        }
      }

      // Draw landing ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.t += dt * 1.9;
        if (rp.t >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const pos = isoToScreen(rp.col, rp.row, m);
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(pos.x, pos.y, (10 + rp.t * 36) * (m.tw / 42), (5 + rp.t * 18) * (m.tw / 42), 0, 0, Math.PI * 2);
        ctx.strokeStyle = rp.color;
        ctx.globalAlpha = (1 - rp.t) * 0.75;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      // Painter's algorithm sort: landmarks + knight by depth (col + row)
      const renderables = LANDMARKS.map((lm) => ({
        kind: "landmark",
        depth: lm.col + lm.row,
        lm,
      }));
      renderables.push({
        kind: "knight",
        depth: knight.col + knight.row + 0.12,
      });
      renderables.sort((a, b) => a.depth - b.depth);

      const scale = m.tw / 42;
      for (const item of renderables) {
        if (item.kind === "knight") {
          drawPlayerKnight(m, time);
        } else {
          const lm = item.lm;
          const pos = isoToScreen(lm.col + 0.5, lm.row + 0.5, m);
          const isHot =
            (activeLandmark && activeLandmark.id === lm.id) ||
            (hoverLandmark && hoverLandmark.id === lm.id) ||
            (hoverTile && hoverTile.col === lm.col && hoverTile.row === lm.row);
          drawSculptedPiece(pos.x, pos.y, scale, lm.piece, lm.accent, isHot, visited.has(lm.id), time);
        }
      }

      // Draw landing dust particles
      for (let i = dust.length - 1; i >= 0; i--) {
        const d = dust[i];
        d.t += dt;
        if (d.t >= d.life) {
          dust.splice(i, 1);
          continue;
        }
        const origin = isoToScreen(d.col, d.row, m);
        const px = origin.x + d.vx * d.t;
        const py = origin.y + d.vy * d.t + 65 * d.t * d.t;
        ctx.save();
        ctx.globalAlpha = 1 - d.t / d.life;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw floating landmark label pills (full pills on desktop; clean compact non-overlapping badges on mobile)
      pillHitBoxes = [];
      const isCompact = vw < 680;
      for (const lm of LANDMARKS) {
        const pos = isoToScreen(lm.col + 0.5, lm.row + 0.5, m);
        const isHot =
          (activeLandmark && activeLandmark.id === lm.id) ||
          (hoverLandmark && hoverLandmark.id === lm.id) ||
          (hoverTile && hoverTile.col === lm.col && hoverTile.row === lm.row);
        const pillText = isCompact ? (isHot ? lm.label : lm.square.toUpperCase()) : lm.label;
        const box = drawLabelPill(
          pos.x,
          pos.y - (isCompact ? 32 : 46) * scale,
          pillText,
          lm.sub,
          isHot,
          visited.has(lm.id)
        );
        pillHitBoxes.push({ lm, box });
      }

      ctx.restore();
      rafId = window.requestAnimationFrame(frame);
    }

    /* ---------- Pointer & Keyboard input ---------- */
    function hitTestPill(x, y) {
      for (let i = pillHitBoxes.length - 1; i >= 0; i--) {
        const { lm, box } = pillHitBoxes[i];
        if (x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h) {
          return lm;
        }
      }
      return null;
    }

    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseParallaxX = ((x / vw) - 0.5) * -12;
      mouseParallaxY = ((y / vh) - 0.5) * -8;

      hoverLandmark = hitTestPill(x, y);
      const m = getMetrics();
      hoverTile = hoverLandmark ? { col: hoverLandmark.col, row: hoverLandmark.row } : screenToTile(x, y, m);
      canvas.style.cursor = hoverLandmark || hoverTile ? "pointer" : "default";
    });

    canvas.addEventListener("pointerdown", (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const pillLm = hitTestPill(x, y);
      if (pillLm) {
        leapTo(pillLm.col, pillLm.row, pillLm);
        return;
      }

      const m = getMetrics();
      const tile = screenToTile(x, y, m);
      if (tile) {
        leapTo(tile.col, tile.row);
      } else if (activeLandmark) {
        closeLandmark();
      }
    });

    window.addEventListener("keydown", (e) => {
      if (!document.body.classList.contains("mode-board")) return;
      if (e.key === "Escape" && activeLandmark) {
        closeLandmark();
        return;
      }
      if (knight.moving) return;

      let dc = 0;
      let dr = 0;
      if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") dr = -1;
      else if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") dr = 1;
      else if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") dc = -1;
      else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") dc = 1;
      else return;

      e.preventDefault();
      if (knightRules) return; // L-jumps handled by pointer
      const nc = Math.max(0, Math.min(7, knight.col + dc));
      const nr = Math.max(0, Math.min(7, knight.row + dr));
      if (nc !== knight.col || nr !== knight.row) leapTo(nc, nr);
    });

    window.addEventListener("resize", resize);
    resize();
    rafId = window.requestAnimationFrame(frame);

    return {
      landmarks: LANDMARKS,
      leapToLandmark(id) {
        const lm = LANDMARKS.find((l) => l.id === id);
        if (lm) {
          if (knightRules) {
            // Allow stepping via drawer Next/Prev even if Knight Rules mode is on
            knight.col = lm.col;
            knight.row = lm.row;
            spawnLandingFX(lm.col, lm.row, lm.accent);
            openLandmark(lm);
          } else {
            leapTo(lm.col, lm.row, lm);
          }
        }
      },
      stepLandmark(delta) {
        const idx = activeLandmark ? LANDMARKS.findIndex((l) => l.id === activeLandmark.id) : 0;
        const next = LANDMARKS[(idx + delta + LANDMARKS.length) % LANDMARKS.length];
        this.leapToLandmark(next.id);
      },
      closeLandmark,
      setKnightRules(enabled) {
        knightRules = Boolean(enabled);
      },
      setSound(enabled) {
        audio.enabled = Boolean(enabled);
        if (audio.enabled) audio.play(210, 0.08);
      },
      celebrateBurst,
      getLandmarkScreenPos(id) {
        const lm = LANDMARKS.find((l) => l.id === id);
        if (!lm) return null;
        const m = getMetrics();
        return isoToScreen(lm.col + 0.5, lm.row + 0.5, m);
      },
      destroy() {
        window.cancelAnimationFrame(rafId);
      },
    };
  }

  window.VKRealm = {
    createBoardEngine,
    mountChessPuzzle,
    LANDMARKS,
  };
})();

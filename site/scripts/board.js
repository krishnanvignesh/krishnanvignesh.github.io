(() => {
  const LANDMARKS = [
    {
      id: "about",
      col: 4,
      row: 7,
      square: "e1",
      piece: "king",
      label: "About",
      sub: "Origin · ~10 Years",
      accent: [224, 178, 98],
      hex: "#e0b262",
      title: "Vignesh Anand Krishnan",
      subtitle: "AI & Systems Architect · Nearly 10 Years · New Delhi / Gurugram",
      html: `
        <p>I have spent <strong>nearly a decade</strong> architecting production AI systems, forward-deployed solutions, and high-throughput distributed platforms — from <strong>1M+ req/min</strong> logistics infrastructure to hybrid LLM + deterministic rule engines.</p>
        <p>My core focus as an <strong>AI &amp; Systems Architect</strong> is bridging frontier AI with hard production guarantees: pairing LLMs with deterministic rule engines, AST-level guardrails, and resilient cloud architecture so real-world systems actually deliver.</p>
        <p>Currently pursuing my <strong>M.Sc. in Artificial Intelligence</strong> at Scaler while leading AI and platform architecture at Wood Mackenzie.</p>
      `,
      tags: ["AI Architecture", "Forward-Deployed AI", "Solutions Architecture", "AWS Bedrock", "Kafka", "Kubernetes"],
      links: [
        { label: "Open Clean Portfolio", action: "clean" },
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
      accent: [232, 188, 114],
      hex: "#e8bc72",
      title: "Senior Engineer & AI Architect · Wood Mackenzie",
      subtitle: "Jan 2024 – Present · Gurugram",
      html: `
        <p>Architecting AI-powered intelligence products, high-completeness market data pipelines, and large-scale platform modernization across energy research systems.</p>
        <ul>
          <li><strong>Hybrid AI + Rule-Engine Permitting (Spain BOE):</strong> Advised against an AI-only prototype (~35% accuracy) and architected <strong>Claude Haiku on AWS Bedrock + a deterministic rule engine</strong> lifting accuracy to <strong>&gt;98%</strong> across 3,304 energy projects with a decade of daily-updated history.</li>
          <li><strong>Doc-Gen-AI:</strong> Architected an AWS Bedrock &amp; Lambda documentation platform across <strong>50 repositories</strong>, cutting reporting effort by <strong>40%</strong> for 100 users.</li>
          <li><strong>Platform &amp; Scale:</strong> Lifted EPEX Kafka completeness from <strong>60% → 100%</strong>; evolved a reusable rule engine cutting scraper build time from <strong>3 days → 2 hours</strong>; led Python 3.9 → 3.12 migration across <strong>50 microservices &amp; 750+ scrapers</strong> while guiding up to 4 engineers.</li>
        </ul>
      `,
      tags: ["AI Architecture", "AWS Bedrock", "Claude Haiku", "Lambda", "Kafka", "Rule Engines"],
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
      accent: [214, 134, 78],
      hex: "#d6864e",
      title: "Senior Software Developer · Delhivery",
      subtitle: "Jan 2021 – Jan 2024 · Gurugram",
      html: `
        <p>Architected high-throughput logistics infrastructure and led backend microservice decomposition for India's largest parcel network.</p>
        <ul>
          <li><strong>Load Pulsing &amp; Back-Pressure:</strong> Architected a <strong>Redis + Kafka</strong> ingestion control system sustaining <strong>1,000,000+ requests/minute</strong> across 100 delivery centres during peak loads.</li>
          <li><strong>Cloud Microservices:</strong> Decomposed legacy monoliths into <strong>Go and Python microservices on Kubernetes</strong> with automated CI/CD, plus AWS Lambda, Kinesis, and DynamoDB services for distance, OD-TAT, and TMS workflows.</li>
          <li><strong>Leadership:</strong> Directed and mentored 4 engineers across core logistics services.</li>
        </ul>
      `,
      tags: ["Systems Architecture", "Python", "Go", "Kafka", "Redis", "Kubernetes"],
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
      accent: [186, 158, 118],
      hex: "#ba9e76",
      title: "Earlier Engineering Foundations",
      subtitle: "2017 – 2021 · Cians Analytics, Aquevix Solution, Aon",
      html: `
        <ul>
          <li><strong>Cians Analytics (2019–2021 · Associate):</strong> Engineered an AWS S3 financial data validation and ingestion backbone powering ML revenue models; accelerated Python pipelines across 15 sources by <strong>50%</strong>.</li>
          <li><strong>Aquevix Solution (2018–2019 · Django/Python Dev):</strong> Built Django product/server analysis tools, an NLP-integrated Wagtail CMS, and an HR workflow system reducing ticket turnaround by <strong>25%</strong>.</li>
          <li><strong>Aon (2017–2018 · Software Engineer I):</strong> Built a <strong>Golang / Hyperledger Fabric</strong> B2B blockchain proof of concept (<strong>Impromptu Recognition Award</strong>, Jan 2018) and automated ledger indexing in Python (-25% errors).</li>
        </ul>
      `,
      tags: ["Go", "Python", "AWS S3", "Django", "Hyperledger Fabric", "NLP"],
      links: [{ label: "See Full Timeline", action: "clean-exp" }],
    },
    {
      id: "courtroom",
      col: 1,
      row: 6,
      square: "b2",
      piece: "citadel",
      label: "Courtroom",
      sub: "Open Source · Flagship",
      accent: [128, 174, 140],
      hex: "#80ae8c",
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
      tags: ["Python", "AST", "MCP", "Agent Guardrails", "GitHub Actions"],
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
      piece: "obelisk",
      label: "Community & Lab",
      sub: "NGO · Private Workshop",
      accent: [154, 180, 145],
      hex: "#9ab491",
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
      accent: [214, 108, 64],
      hex: "#d66c40",
      title: "Off the Clock — Games & Chess",
      subtitle: "RPGs, Chess, Racing, FPS & League of Legends",
      html: `
        <p>Outside architecture and code, I'm a well-rounded gamer — from mythic story-driven RPGs like <strong>God of War</strong> to <strong>racing games</strong>, <strong>FPS</strong>, <strong>League of Legends</strong>, and regular <strong>chess</strong> matches.</p>
        <p>Since you captured this square, test your tactics below — White to move, <strong>mate in 1</strong>:</p>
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
      sub: "Architect · FDE · Advisory",
      accent: [242, 202, 120],
      hex: "#f2ca78",
      title: "Let's Build Together",
      subtitle: "Targeting AI Architect, Solutions Architect & Forward-Deployed AI Roles",
      html: `
        <p>Looking for an <strong>AI &amp; Systems Architect</strong> or <strong>Forward-Deployed Engineer</strong> who pairs nearly a decade of production systems leadership with hands-on agentic AI shipping? Let's talk.</p>
        <ul>
          <li><strong>Email:</strong> krishnanvignesh@outlook.com</li>
          <li><strong>Education:</strong> M.Sc. in AI (Scaler, 2025–Present) · B.E. Computer Science (2012–2016)</li>
          <li><strong>Publication:</strong> <em>Intellectual Controller: Time to Change the World Around You</em> (ICETET, 2016)</li>
        </ul>
      `,
      tags: ["AI Architect", "Solutions Architect", "Forward-Deployed AI", "Advisory"],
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
      hint: "White to move — find checkmate in 1 move.",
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
     CHAMBER AMBIENT SOUNDTRACK + WOODEN CHESS SFX (WEB AUDIO)
     Plays ONLY in Interactive Board mode; fades cleanly in/out
     ========================================================= */
  class RealmAudio {
    constructor() {
      this.enabled = true;
      this.inBoardMode = true;
      this.ctx = null;
      this.musicMaster = null;
      this.delayNode = null;
      this.droneStarted = false;
      this.arpTimer = null;
      this.stepIdx = 0;

      // D-Dorian meditative Nordic-chamber arpeggio motif (Hz)
      this.progression = [
        [146.83, 220.0, 261.63, 329.63, 349.23, 329.63], // Dm9
        [130.81, 196.0, 246.94, 293.66, 329.63, 293.66], // Cmaj9
        [196.0, 233.08, 293.66, 349.23, 392.0, 349.23],  // Gm7
        [110.0, 164.81, 220.0, 293.66, 329.63, 261.63],  // Asus4 -> Am7
      ];
    }

    ensureContext() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.musicMaster = this.ctx.createGain();
        this.musicMaster.gain.value = 0.0001;

        const delay = this.ctx.createDelay(1.0);
        delay.delayTime.value = 0.42;
        const fb = this.ctx.createGain();
        fb.gain.value = 0.28;
        const echoFilter = this.ctx.createBiquadFilter();
        echoFilter.type = "lowpass";
        echoFilter.frequency.value = 1100;

        delay.connect(echoFilter);
        echoFilter.connect(fb);
        fb.connect(delay);
        echoFilter.connect(this.musicMaster);

        this.delayNode = delay;
        this.musicMaster.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    startAmbienceIfAllowed() {
      if (!this.enabled || !this.inBoardMode) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      if (!this.droneStarted) {
        this.droneStarted = true;
        const padFilter = ctx.createBiquadFilter();
        padFilter.type = "lowpass";
        padFilter.frequency.value = 340;
        padFilter.Q.value = 0.8;

        const padGain = ctx.createGain();
        padGain.gain.value = 0.16;

        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 0.09;
        lfoGain.gain.value = 90;
        lfo.connect(lfoGain);
        lfoGain.connect(padFilter.frequency);
        lfo.start(now);

        [73.42, 73.68, 110.0].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          osc.type = i === 2 ? "sine" : "triangle";
          osc.frequency.value = freq;
          osc.connect(padFilter);
          osc.start(now);
        });

        padFilter.connect(padGain);
        padGain.connect(this.musicMaster);
      }

      this.musicMaster.gain.cancelScheduledValues(now);
      this.musicMaster.gain.setValueAtTime(Math.max(0.0001, this.musicMaster.gain.value), now);
      this.musicMaster.gain.exponentialRampToValueAtTime(0.32, now + 1.4);

      if (!this.arpTimer) {
        this.playHarpNote();
        this.arpTimer = window.setInterval(() => this.playHarpNote(), 1850);
      }
    }

    fadeOutAmbience() {
      if (this.arpTimer) {
        window.clearInterval(this.arpTimer);
        this.arpTimer = null;
      }
      if (!this.ctx || !this.musicMaster) return;
      const now = this.ctx.currentTime;
      this.musicMaster.gain.cancelScheduledValues(now);
      this.musicMaster.gain.setValueAtTime(Math.max(0.0001, this.musicMaster.gain.value), now);
      this.musicMaster.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    }

    playHarpNote() {
      if (!this.enabled || !this.inBoardMode || !this.ctx || this.ctx.state !== "running") return;
      const chordIdx = Math.floor(this.stepIdx / 6) % this.progression.length;
      const noteIdx = this.stepIdx % 6;
      const freq = this.progression[chordIdx][noteIdx];
      this.stepIdx += 1;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const filt = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      overtone.type = "sine";
      overtone.frequency.setValueAtTime(freq * 2, now);

      filt.type = "lowpass";
      filt.frequency.setValueAtTime(1600, now);
      filt.frequency.exponentialRampToValueAtTime(420, now + 1.7);

      const ovGain = this.ctx.createGain();
      ovGain.gain.value = 0.22;

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.11, now + 0.03);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

      osc.connect(filt);
      overtone.connect(ovGain);
      ovGain.connect(filt);
      filt.connect(env);
      env.connect(this.musicMaster);
      if (this.delayNode) env.connect(this.delayNode);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 2.2);
      overtone.stop(now + 2.2);
    }

    playTok(pitch = 165, gainPeak = 0.13) {
      if (!this.enabled || !this.inBoardMode) return;
      try {
        const ctx = this.ensureContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(pitch, now);
        osc.frequency.exponentialRampToValueAtTime(52, now + 0.085);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(gainPeak, now + 0.007);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
      } catch (_) {}
    }

    playCaptureChime() {
      if (!this.enabled || !this.inBoardMode) return;
      try {
        const ctx = this.ensureContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        [293.66, 440.0, 587.33].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + i * 0.055);
          gain.gain.setValueAtTime(0.0001, now + i * 0.055);
          gain.gain.linearRampToValueAtTime(0.075, now + i * 0.055 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.55);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.055);
          osc.stop(now + i * 0.055 + 0.6);
        });
      } catch (_) {}
    }

    setEnabled(enabled) {
      this.enabled = Boolean(enabled);
      if (this.enabled && this.inBoardMode) {
        this.startAmbienceIfAllowed();
        this.playTok(210, 0.09);
      } else {
        this.fadeOutAmbience();
      }
    }

    setBoardModeActive(isBoard) {
      this.inBoardMode = Boolean(isBoard);
      if (this.inBoardMode && this.enabled && this.ctx) {
        this.startAmbienceIfAllowed();
      } else {
        this.fadeOutAmbience();
      }
    }
  }

  /* =========================================================
     HIGH-VERTEX 3D FACETED SCULPTURE ENGINE (PURE CANVAS)
     Turned multi-ring lathe meshes + faceted polyhedra + flat shading
     ========================================================= */
  const LIGHT_DIR = normalize3([-0.52, -0.34, 0.78]);
  const RIM_DIR = normalize3([0.65, 0.55, 0.25]);

  function normalize3(v) {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  }

  function buildLatheMesh(profile, sides = 12, yaw = 0) {
    const faces = [];
    const rings = profile.map(([r, z]) => {
      const pts = [];
      for (let i = 0; i < sides; i++) {
        const a = (Math.PI * 2 * i) / sides + yaw;
        pts.push([Math.cos(a) * r, Math.sin(a) * r, z]);
      }
      return pts;
    });

    for (let k = 0; k < rings.length - 1; k++) {
      const r0 = rings[k];
      const r1 = rings[k + 1];
      for (let i = 0; i < sides; i++) {
        const j = (i + 1) % sides;
        faces.push([r0[i], r0[j], r1[j], r1[i]]);
      }
    }
    const top = rings[rings.length - 1];
    if (profile[profile.length - 1][0] > 0.05) {
      faces.push([...top]);
    }
    return faces;
  }

  function buildBoxMesh(cx, cy, cz, wx, wy, wz, yaw = 0) {
    const hx = wx * 0.5;
    const hy = wy * 0.5;
    const hz = wz * 0.5;
    const cos = Math.cos(yaw);
    const sin = Math.sin(yaw);
    const local = [
      [-hx, -hy, -hz], [hx, -hy, -hz], [hx, hy, -hz], [-hx, hy, -hz],
      [-hx, -hy, hz], [hx, -hy, hz], [hx, hy, hz], [-hx, hy, hz],
    ];
    const pts = local.map(([x, y, z]) => [
      cx + x * cos - y * sin,
      cy + x * sin + y * cos,
      cz + z,
    ]);
    return [
      [pts[4], pts[5], pts[6], pts[7]],
      [pts[0], pts[1], pts[5], pts[4]],
      [pts[1], pts[2], pts[6], pts[5]],
      [pts[2], pts[3], pts[7], pts[6]],
      [pts[3], pts[0], pts[4], pts[7]],
    ];
  }

  function buildOctahedronMesh(cx, cy, cz, rx, ry, rz, yaw = 0) {
    const cos = Math.cos(yaw);
    const sin = Math.sin(yaw);
    const rot = (x, y, z) => [cx + x * cos - y * sin, cy + x * sin + y * cos, cz + z];
    const top = rot(0, 0, rz);
    const bot = rot(0, 0, -rz);
    const eq = [];
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      eq.push(rot(Math.cos(a) * rx, Math.sin(a) * ry, 0));
    }
    const faces = [];
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      faces.push([eq[i], eq[j], top]);
      faces.push([eq[j], eq[i], bot]);
    }
    return faces;
  }

  function buildTorusRingMesh(cz, majorR, minorR, segs = 16, tiltX = 0.45, yaw = 0) {
    const faces = [];
    const cosT = Math.cos(tiltX);
    const sinT = Math.sin(tiltX);
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);

    function pt(u, v) {
      const x0 = (majorR + minorR * Math.cos(v)) * Math.cos(u);
      const y0 = (majorR + minorR * Math.cos(v)) * Math.sin(u);
      const z0 = minorR * Math.sin(v);
      const y1 = y0 * cosT - z0 * sinT;
      const z1 = y0 * sinT + z0 * cosT;
      return [x0 * cosY - y1 * sinY, x0 * sinY + y1 * cosY, cz + z1];
    }

    const tubeSegs = 4;
    for (let i = 0; i < segs; i++) {
      const u0 = (Math.PI * 2 * i) / segs;
      const u1 = (Math.PI * 2 * (i + 1)) / segs;
      for (let j = 0; j < tubeSegs; j++) {
        const v0 = (Math.PI * 2 * j) / tubeSegs;
        const v1 = (Math.PI * 2 * (j + 1)) / tubeSegs;
        faces.push([pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)]);
      }
    }
    return faces;
  }

  function buildPieceFaces(kind, time = 0) {
    const baseProfile = [
      [12.8, 0], [13.2, 2.2], [11.4, 4.4], [10.4, 5.8],
    ];

    if (kind === "king") {
      const body = buildLatheMesh(
        [...baseProfile, [7.6, 11], [6.2, 21], [8.8, 25], [7.2, 27], [9.6, 33], [6.0, 35.5], [1.2, 36.2]],
        12,
        Math.PI / 12
      );
      const crossV = buildBoxMesh(0, 0, 42.5, 3.2, 3.2, 12.5, Math.PI / 4);
      const crossH = buildBoxMesh(0, 0, 43.2, 10.2, 3.0, 3.0, Math.PI / 4);
      return [...body, ...crossV, ...crossH];
    }

    if (kind === "queen") {
      const body = buildLatheMesh(
        [...baseProfile, [7.8, 12], [5.8, 22], [9.2, 26], [7.6, 28], [10.6, 35], [7.2, 33.5], [2.4, 35]],
        12,
        0
      );
      const spikes = [];
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI * 2 * i) / 6;
        spikes.push(...buildOctahedronMesh(Math.cos(a) * 8.6, Math.sin(a) * 8.6, 37.5, 2.2, 2.2, 4.5, a));
      }
      const orb = buildOctahedronMesh(0, 0, 41.5, 3.6, 3.6, 4.4, time * 0.4);
      return [...body, ...spikes, ...orb];
    }

    if (kind === "rook" || kind === "citadel") {
      const body = buildLatheMesh(
        [...baseProfile, [9.2, 9], [7.6, 25], [10.5, 28.5], [10.5, 33.5], [7.4, 33.5]],
        8,
        Math.PI / 8
      );
      const merlons = [];
      const count = kind === "citadel" ? 4 : 6;
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count + Math.PI / 8;
        merlons.push(...buildBoxMesh(Math.cos(a) * 8.4, Math.sin(a) * 8.4, 36.6, 4.0, 3.2, 5.4, a));
      }
      if (kind === "citadel") {
        merlons.push(...buildOctahedronMesh(0, 0, 42.5, 4.2, 4.2, 6.2, time * 0.5));
      }
      return [...body, ...merlons];
    }

    if (kind === "bishop" || kind === "obelisk") {
      if (kind === "obelisk") {
        const ped = buildLatheMesh([...baseProfile, [8.6, 8], [7.6, 10]], 8, Math.PI / 8);
        const spire = buildLatheMesh([[7.0, 10], [5.8, 30], [7.8, 34], [0.2, 46]], 6, Math.PI / 6);
        return [...ped, ...spire];
      }
      const body = buildLatheMesh(
        [...baseProfile, [7.6, 11], [5.8, 22], [8.2, 25.5], [6.4, 27.5], [8.4, 33], [5.2, 39], [0.4, 43]],
        10,
        0
      );
      const finial = buildOctahedronMesh(0, 0, 44.5, 2.6, 2.6, 3.2, 0);
      return [...body, ...finial];
    }

    if (kind === "blade") {
      const plinth = buildLatheMesh([[12.2, 0], [11.2, 4.8], [8.8, 8.2], [5.2, 10.2]], 8, Math.PI / 8);
      const blade = buildLatheMesh([[2.8, 10], [4.6, 14], [4.2, 35], [0.2, 48]], 4, Math.PI / 4);
      const guard = buildBoxMesh(0, 0, 16.5, 17.5, 3.2, 3.2, Math.PI / 4);
      const pommel = buildOctahedronMesh(0, 0, 11.2, 3.0, 3.0, 3.0, 0);
      return [...plinth, ...blade, ...guard, ...pommel];
    }

    if (kind === "crown") {
      const ped = buildLatheMesh([...baseProfile, [8.8, 11], [7.6, 18], [10.8, 23]], 10, 0);
      const prongs = [];
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8;
        prongs.push(...buildOctahedronMesh(Math.cos(a) * 9.6, Math.sin(a) * 9.6, 29.5, 2.4, 2.4, 7.2, a));
      }
      const gem = buildOctahedronMesh(0, 0, 34, 4.8, 4.8, 6.2, time * 0.6);
      return [...ped, ...prongs, ...gem];
    }

    if (kind === "architect") {
      // ORIGINAL PLAYER PIECE: "THE ARCHITECT" (Omni-Movement Sovereign)
      const ped = buildLatheMesh([[12.8, 0], [13.2, 2.6], [10.6, 5.4], [8.2, 7.6], [5.8, 10.5]], 8, Math.PI / 8);
      const floatZ = 27.5 + Math.sin(time * 2.6) * 2.2;
      const core = buildOctahedronMesh(0, 0, floatZ, 7.4, 7.4, 13.5, time * 0.55);
      const crown = buildOctahedronMesh(0, 0, floatZ + 17.5, 3.2, 3.2, 4.2, -time * 0.9);
      const ringA = buildTorusRingMesh(floatZ, 12.2, 1.25, 16, 0.58, time * 0.7);
      const ringB = buildTorusRingMesh(floatZ, 10.4, 1.05, 14, -0.72, -time * 0.5 + 1.1);
      return [...ped, ...core, ...crown, ...ringA, ...ringB];
    }

    // Sculpted Multi-Faceted War-Knight (used when Knight Rules L-jump mode is active)
    const ped = buildLatheMesh([...baseProfile, [8.8, 9], [7.4, 13]], 10, 0);
    const chest = buildBoxMesh(-1.0, 0, 19.5, 10.2, 8.8, 13.5, 0.25);
    const neck = buildBoxMesh(-2.6, 0, 30.5, 8.4, 7.2, 12.0, 0.25);
    const head = buildBoxMesh(4.4, 0, 35.8, 13.4, 6.6, 6.8, 0.25);
    const snout = buildBoxMesh(10.2, 0, 33.4, 6.4, 5.0, 4.6, 0.25);
    const earL = buildOctahedronMesh(-3.4, -2.8, 41.2, 2.0, 1.6, 4.2, 0.25);
    const earR = buildOctahedronMesh(-3.4, 2.8, 41.2, 2.0, 1.6, 4.2, 0.25);
    const maneA = buildBoxMesh(-7.2, 0, 29.0, 3.8, 4.8, 16.5, 0.25);
    return [...ped, ...chest, ...neck, ...head, ...snout, ...earL, ...earR, ...maneA];
  }

  function renderFacetedMesh(ctx, bx, by, scale, faces, baseRGB, rimRGB = [255, 224, 168], alpha = 1) {
    const projected = [];
    for (let i = 0; i < faces.length; i++) {
      const f = faces[i];
      const a = f[0];
      const b = f[1];
      const c = f[2];
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
      const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      let nx = uy * vz - uz * vy;
      let ny = uz * vx - ux * vz;
      let nz = ux * vy - uy * vx;
      const nlen = Math.hypot(nx, ny, nz) || 1;
      nx /= nlen;
      ny /= nlen;
      nz /= nlen;

      const facing = nx * 0.58 + ny * 0.58 + nz * 0.68;
      if (facing < -0.15) {
        nx = -nx;
        ny = -ny;
        nz = -nz;
      }

      const diff = Math.max(0, nx * LIGHT_DIR[0] + ny * LIGHT_DIR[1] + nz * LIGHT_DIR[2]);
      const rim = Math.max(0, nx * RIM_DIR[0] + ny * RIM_DIR[1] + nz * RIM_DIR[2]);
      const spec = Math.pow(Math.max(0, diff), 5) * 0.35;
      const shade = 0.28 + diff * 0.68 + rim * 0.14;

      const r = Math.min(255, Math.round(baseRGB[0] * shade + rimRGB[0] * spec));
      const g = Math.min(255, Math.round(baseRGB[1] * shade + rimRGB[1] * spec));
      const bl = Math.min(255, Math.round(baseRGB[2] * shade + rimRGB[2] * spec));

      let depthSum = 0;
      const pts2d = [];
      for (let k = 0; k < f.length; k++) {
        const p = f[k];
        const sx = bx + (p[0] - p[1]) * 0.86 * scale;
        const sy = by + (p[0] + p[1]) * 0.43 * scale - p[2] * 0.94 * scale;
        pts2d.push([sx, sy]);
        depthSum += p[0] + p[1] + p[2] * 0.28;
      }
      projected.push({
        depth: depthSum / f.length,
        pts2d,
        fill: `rgba(${r},${g},${bl},${alpha})`,
        edge: `rgba(${Math.min(255, r + 35)},${Math.min(255, g + 30)},${Math.min(255, bl + 24)},${0.32 * alpha})`,
      });
    }

    projected.sort((p, q) => p.depth - q.depth);

    ctx.save();
    ctx.lineJoin = "round";
    for (let i = 0; i < projected.length; i++) {
      const f = projected[i];
      ctx.beginPath();
      ctx.moveTo(f.pts2d[0][0], f.pts2d[0][1]);
      for (let k = 1; k < f.pts2d.length; k++) {
        ctx.lineTo(f.pts2d[k][0], f.pts2d[k][1]);
      }
      ctx.closePath();
      ctx.fillStyle = f.fill;
      ctx.fill();
      ctx.strokeStyle = f.edge;
      ctx.lineWidth = 0.65;
      ctx.stroke();
    }
    ctx.restore();
  }

  /* =========================================================
     2.5D ISOMETRIC LIVING CHESSBOARD ENGINE
     ========================================================= */
  function createBoardEngine(opts) {
    const canvas = document.getElementById("realm-canvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    const audio = new RealmAudio();

    const capturedIds = [];
    const capturedSet = new Set();
    const flyingCaptures = [];

    let activeLandmark = null;
    let knightRules = false;
    let audioUnlocked = false;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let camShiftX = 0;
    let targetShiftX = 0;
    let mouseParallaxX = 0;
    let mouseParallaxY = 0;
    let shakeMag = 0;

    const player = {
      col: 4,
      row: 3,
      fromCol: 4,
      fromRow: 3,
      toCol: 4,
      toRow: 3,
      t: 1,
      duration: 0.42,
      moving: false,
      pendingLandmark: null,
    };

    let hoverTile = null;
    let hoverLandmark = null;
    let hoverTrayId = null;
    let pillHitBoxes = [];
    let trayHitBoxes = [];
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

    function unlockAudioOnGesture() {
      if (audioUnlocked) return;
      audioUnlocked = true;
      audio.startAmbienceIfAllowed();
    }

    function getMetrics() {
      const drawerOpen = Boolean(activeLandmark) && vw >= 1024;
      const availW = drawerOpen ? vw - 470 : vw;
      const tw = Math.max(18, Math.min((availW - 76) / 18.2, (vh - 185) / 10.9, 52));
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

    function getTraySlotPos(slotIdx, m) {
      if (vw < 720) {
        return { x: 26 + slotIdx * 36, y: vh - 165 };
      }
      const u = -1.25;
      const v = 0.65 + slotIdx * 0.98;
      return isoToScreen(u, v, m);
    }

    function isKnightLegal(c1, r1, c2, r2) {
      const dc = Math.abs(c1 - c2);
      const dr = Math.abs(r1 - r2);
      return (dc === 2 && dr === 1) || (dc === 1 && dr === 2);
    }

    function findLandmarkAt(col, row) {
      return LANDMARKS.find((l) => l.col === col && l.row === row) || null;
    }

    function spawnLandingFX(col, row, color = "#d4a259") {
      ripples.push({ col: col + 0.5, row: row + 0.5, t: 0, color });
      for (let i = 0; i < 14; i++) {
        const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.35;
        const spd = 30 + Math.random() * 58;
        dust.push({
          col: col + 0.5,
          row: row + 0.5,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd * 0.55 - 26,
          t: 0,
          life: 0.45 + Math.random() * 0.28,
          color,
        });
      }
      shakeMag = 3.4;
    }

    function celebrateBurst() {
      const target = activeLandmark || { col: player.col, row: player.row };
      spawnLandingFX(target.col, target.row, "#80ae8c");
      spawnLandingFX(target.col, target.row, "#f2ca78");
      audio.playCaptureChime();
    }

    function captureLandmark(lm) {
      if (!capturedSet.has(lm.id)) {
        capturedSet.add(lm.id);
        const slotIdx = capturedIds.length;
        capturedIds.push(lm.id);
        flyingCaptures.push({
          lm,
          fromCol: lm.col + 0.5,
          fromRow: lm.row + 0.5,
          slotIdx,
          t: 0,
          duration: 0.65,
        });
        audio.playCaptureChime();
      }
    }

    function openLandmark(lm) {
      activeLandmark = lm;
      captureLandmark(lm);
      targetShiftX = vw >= 1024 ? -210 : 0;
      if (opts && typeof opts.onSelectLandmark === "function") {
        opts.onSelectLandmark(lm, capturedSet.size, LANDMARKS.length);
      }
    }

    function closeLandmark() {
      activeLandmark = null;
      targetShiftX = 0;
      if (opts && typeof opts.onCloseLandmark === "function") {
        opts.onCloseLandmark();
      }
    }

    function leapTo(col, row, landmarkOverride = null) {
      unlockAudioOnGesture();
      if (col < 0 || col > 7 || row < 0 || row > 7) return;

      if (knightRules && !isKnightLegal(player.col, player.row, col, row)) {
        const lm = landmarkOverride || findLandmarkAt(col, row);
        if (lm && lm.col === player.col && lm.row === player.row) {
          openLandmark(lm);
        }
        return;
      }

      const targetLm = landmarkOverride || findLandmarkAt(col, row);
      if (col === player.col && row === player.row && !player.moving) {
        if (targetLm) openLandmark(targetLm);
        return;
      }

      player.fromCol = player.col;
      player.fromRow = player.row;
      player.toCol = col;
      player.toRow = row;
      player.t = 0;
      const dist = Math.hypot(col - player.col, row - player.row);
      player.duration = Math.min(0.54, 0.25 + dist * 0.055);
      player.moving = true;
      player.pendingLandmark = targetLm;
      audio.playTok(195, 0.08);
    }

    function resize() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      targetShiftX = activeLandmark && vw >= 1024 ? -210 : 0;
    }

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

      ctx.beginPath();
      ctx.moveTo(top3.x, top3.y);
      ctx.lineTo(top2.x, top2.y);
      ctx.lineTo(top2.x, top2.y + depth);
      ctx.lineTo(top3.x, top3.y + depth);
      ctx.closePath();
      const gradL = ctx.createLinearGradient(top3.x, top3.y, top2.x, top2.y + depth);
      gradL.addColorStop(0, "#27221d");
      gradL.addColorStop(1, "#161310");
      ctx.fillStyle = gradL;
      ctx.fill();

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

      ctx.beginPath();
      ctx.moveTo(top0.x, top0.y);
      ctx.lineTo(top1.x, top1.y);
      ctx.lineTo(top2.x, top2.y);
      ctx.lineTo(top3.x, top3.y);
      ctx.closePath();
      ctx.fillStyle = "#1b1815";
      ctx.fill();
      ctx.strokeStyle = "rgba(212, 162, 89, 0.36)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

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

    function drawVisitedSeal(col, row, m, hexColor) {
      drawDiamond(col + 0.14, row + 0.14, 0.72, m, "rgba(212, 162, 89, 0.09)", "rgba(212, 162, 89, 0.48)", 1.15);
      const pos = isoToScreen(col + 0.5, row + 0.5, m);
      ctx.save();
      ctx.font = `600 ${Math.max(9, Math.round(m.tw * 0.24))}px "JetBrains Mono", monospace`;
      ctx.fillStyle = hexColor;
      ctx.globalAlpha = 0.78;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("✓", pos.x, pos.y + 0.5);
      ctx.restore();
    }

    function drawCapturedTray(m, time) {
      trayHitBoxes = [];
      if (capturedIds.length === 0 || vw < 720) return;

      const pTop = isoToScreen(-1.7, 0.0, m);
      const pBot = isoToScreen(-1.7, 8.2, m);
      const pInBot = isoToScreen(-0.82, 8.2, m);
      const pInTop = isoToScreen(-0.82, 0.0, m);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pTop.x, pTop.y);
      ctx.lineTo(pInTop.x, pInTop.y);
      ctx.lineTo(pInBot.x, pInBot.y);
      ctx.lineTo(pBot.x, pBot.y);
      ctx.closePath();
      ctx.fillStyle = "rgba(22, 19, 16, 0.78)";
      ctx.fill();
      ctx.strokeStyle = "rgba(212, 162, 89, 0.24)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.font = `500 10px "JetBrains Mono", monospace`;
      ctx.fillStyle = "rgba(212, 162, 89, 0.72)";
      ctx.textAlign = "center";
      ctx.fillText(`CAPTURED (${capturedIds.length}/8)`, (pTop.x + pInTop.x) * 0.5, pTop.y - 10);
      ctx.restore();

      const miniScale = (m.tw / 42) * 0.58;
      capturedIds.forEach((id, idx) => {
        if (flyingCaptures.some((fc) => fc.lm.id === id)) return;
        const lm = LANDMARKS.find((l) => l.id === id);
        if (!lm) return;
        const pos = getTraySlotPos(idx, m);
        const isHot = hoverTrayId === id || (activeLandmark && activeLandmark.id === id);

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(pos.x, pos.y + 2, 13 * miniScale, 6.5 * miniScale, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.fill();
        if (isHot) {
          ctx.strokeStyle = "#e7bc74";
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
        ctx.restore();

        const faces = buildPieceFaces(lm.piece, time);
        renderFacetedMesh(ctx, pos.x, pos.y, miniScale, faces, lm.accent, [255, 232, 184], 0.92);
        trayHitBoxes.push({ lm, x: pos.x - 16, y: pos.y - 28, w: 32, h: 34 });
      });
    }

    function drawPlayerPiece(m, time) {
      let col = player.col;
      let row = player.row;
      let jumpY = 0;

      if (player.moving) {
        const t = player.t;
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        col = player.fromCol + (player.toCol - player.fromCol) * ease;
        row = player.fromRow + (player.toRow - player.fromRow) * ease;
        const dist = Math.hypot(player.toCol - player.fromCol, player.toRow - player.fromRow);
        const peak = 42 + Math.min(dist, 6) * 12;
        jumpY = Math.sin(Math.PI * t) * peak;
      }

      const pos = isoToScreen(col + 0.5, row + 0.5, m);
      const scale = m.tw / 42;
      const py = pos.y - jumpY;

      ctx.save();
      const shScale = Math.max(0.4, 1 - jumpY / 150);
      ctx.beginPath();
      ctx.ellipse(pos.x, pos.y + 2 * scale, 16 * scale * shScale, 8 * scale * shScale, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 0, 0, ${0.52 * shScale})`;
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(pos.x, pos.y + 1 * scale, 21 * scale, 10.5 * scale, 0, 0, Math.PI * 2);
      ctx.strokeStyle = knightRules ? "rgba(245, 232, 206, 0.72)" : "rgba(242, 202, 120, 0.85)";
      ctx.lineWidth = 1.7;
      ctx.stroke();
      ctx.restore();

      const pieceKind = knightRules ? "knight" : "architect";
      const pieceRGB = knightRules ? [236, 228, 212] : [245, 232, 204];
      const rimRGB = knightRules ? [255, 245, 224] : [255, 214, 130];
      const faces = buildPieceFaces(pieceKind, time);
      renderFacetedMesh(ctx, pos.x, py, scale * 1.04, faces, pieceRGB, rimRGB, 1);
    }

    function drawLabelPill(x, y, label, isHot, isCaptured) {
      ctx.save();
      const compact = vw < 680;
      const fontMain = `${isHot ? 600 : 500} ${compact ? 11 : 12}px "Plus Jakarta Sans", sans-serif`;
      ctx.font = fontMain;
      const displayLabel = isCaptured ? `✓ ${label}` : label;
      const twMain = ctx.measureText(displayLabel).width;
      const padX = compact ? 8 : 10;
      const w = twMain + padX * 2;
      const h = compact ? 21 : 24;
      const bx = x - w * 0.5;
      const by = y - h;

      ctx.beginPath();
      ctx.roundRect(bx, by, w, h, 999);
      ctx.fillStyle = isHot
        ? "rgba(42, 34, 24, 0.96)"
        : isCaptured
        ? "rgba(20, 18, 15, 0.68)"
        : "rgba(18, 16, 14, 0.88)";
      ctx.fill();
      ctx.strokeStyle = isHot
        ? "#e7bc74"
        : isCaptured
        ? "rgba(212, 162, 89, 0.35)"
        : "rgba(235, 224, 206, 0.24)";
      ctx.lineWidth = isHot ? 1.4 : 1;
      ctx.stroke();

      ctx.fillStyle = isHot ? "#fff7e8" : isCaptured ? "#c9b58d" : "#e5dccd";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(displayLabel, bx + w * 0.5, by + h * 0.5 + 0.5);
      ctx.restore();

      return { x: bx, y: by, w, h };
    }

    let lastTs = performance.now();
    let rafId = 0;

    function frame(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const time = now / 1000;

      camShiftX += (targetShiftX - camShiftX) * Math.min(1, dt * 8);
      if (shakeMag > 0.05) shakeMag *= Math.pow(0.04, dt);
      else shakeMag = 0;

      if (player.moving) {
        player.t += dt / player.duration;
        if (player.t >= 1) {
          player.t = 1;
          player.moving = false;
          player.col = player.toCol;
          player.row = player.toRow;
          const lm = player.pendingLandmark;
          player.pendingLandmark = null;
          spawnLandingFX(player.col, player.row, lm ? lm.hex : "#d4a259");
          audio.playTok(138, 0.14);
          if (lm) openLandmark(lm);
        }
      }

      for (let i = flyingCaptures.length - 1; i >= 0; i--) {
        flyingCaptures[i].t += dt / flyingCaptures[i].duration;
        if (flyingCaptures[i].t >= 1) {
          flyingCaptures.splice(i, 1);
        }
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, vw, vh);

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

      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const isLight = (r + c) % 2 === 0;
          const lm = findLandmarkAt(c, r);
          const isCaptured = lm && capturedSet.has(lm.id);
          const isHover = hoverTile && hoverTile.col === c && hoverTile.row === r;
          const isLegalJump =
            knightRules && !player.moving && isKnightLegal(player.col, player.row, c, r);

          let fill = isLight ? "#2c2722" : "#1c1916";
          if (isCaptured) fill = isLight ? "#352e24" : "#252019";
          if (isHover) fill = "#3c3328";

          drawDiamond(c, r, 1, m, fill, "rgba(235, 224, 206, 0.065)", 0.9);

          if (isCaptured) {
            drawVisitedSeal(c, r, m, lm.hex);
          }

          if (isLegalJump) {
            drawDiamond(
              c + 0.16,
              r + 0.16,
              0.68,
              m,
              "rgba(212, 162, 89, 0.16)",
              "rgba(231, 188, 116, 0.78)",
              1.35
            );
          } else if (isHover) {
            drawDiamond(c + 0.04, r + 0.04, 0.92, m, null, "rgba(231, 188, 116, 0.72)", 1.5);
          }
        }
      }

      drawCapturedTray(m, time);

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
        ctx.ellipse(
          pos.x,
          pos.y,
          (10 + rp.t * 36) * (m.tw / 42),
          (5 + rp.t * 18) * (m.tw / 42),
          0,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = rp.color;
        ctx.globalAlpha = (1 - rp.t) * 0.75;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      // Painter's algorithm sort: ONLY UNCAPTURED landmark pieces + Player Piece (ZERO OVERLAP!)
      const renderables = [];
      for (const lm of LANDMARKS) {
        if (!capturedSet.has(lm.id)) {
          renderables.push({ kind: "landmark", depth: lm.col + lm.row, lm });
        }
      }
      renderables.push({
        kind: "player",
        depth: player.col + player.row + 0.12,
      });
      renderables.sort((a, b) => a.depth - b.depth);

      const scale = m.tw / 42;
      for (const item of renderables) {
        if (item.kind === "player") {
          drawPlayerPiece(m, time);
        } else {
          const lm = item.lm;
          const pos = isoToScreen(lm.col + 0.5, lm.row + 0.5, m);
          const isHot =
            (hoverLandmark && hoverLandmark.id === lm.id) ||
            (hoverTile && hoverTile.col === lm.col && hoverTile.row === lm.row);
          const bob = Math.sin(time * 2.1 + lm.col) * (isHot ? 2.4 : 0.8);

          ctx.save();
          ctx.beginPath();
          ctx.ellipse(pos.x, pos.y + 2 * scale, 16 * scale, 8 * scale, 0, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(0, 0, 0, 0.48)";
          ctx.fill();
          ctx.beginPath();
          ctx.ellipse(pos.x, pos.y + 1 * scale, 19 * scale, 9.5 * scale, 0, 0, Math.PI * 2);
          ctx.strokeStyle = isHot ? lm.hex : "rgba(212, 162, 89, 0.28)";
          ctx.lineWidth = isHot ? 2 : 1.1;
          ctx.stroke();
          ctx.restore();

          const faces = buildPieceFaces(lm.piece, time);
          renderFacetedMesh(ctx, pos.x, pos.y + bob, scale, faces, lm.accent, [255, 232, 184], 1);
        }
      }

      for (const fc of flyingCaptures) {
        const start = isoToScreen(fc.fromCol, fc.fromRow, m);
        const dest = getTraySlotPos(fc.slotIdx, m);
        const t = fc.t;
        const ease = 1 - Math.pow(1 - t, 3);
        const fx = start.x + (dest.x - start.x) * ease;
        const fy = start.y + (dest.y - start.y) * ease - Math.sin(Math.PI * t) * 78;
        const fScale = scale * (1 - 0.42 * ease);
        const faces = buildPieceFaces(fc.lm.piece, time + t * 4);
        renderFacetedMesh(ctx, fx, fy, fScale, faces, fc.lm.accent, [255, 232, 184], 0.95);
      }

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

      pillHitBoxes = [];
      const isCompact = vw < 680;
      for (const lm of LANDMARKS) {
        const isCaptured = capturedSet.has(lm.id);
        const playerHere = !player.moving && player.col === lm.col && player.row === lm.row;
        const pos = isoToScreen(lm.col + 0.5, lm.row + 0.5, m);
        const isHot =
          (activeLandmark && activeLandmark.id === lm.id) ||
          (hoverLandmark && hoverLandmark.id === lm.id) ||
          (hoverTile && hoverTile.col === lm.col && hoverTile.row === lm.row);

        if (isCaptured && playerHere && !isHot) continue;

        const pillText = isCompact ? (isHot ? lm.label : lm.square.toUpperCase()) : lm.label;
        const lift = playerHere
          ? (isCompact ? 42 : 58) * scale
          : isCaptured
          ? (isCompact ? 10 : 14) * scale
          : (isCompact ? 34 : 50) * scale;
        const box = drawLabelPill(pos.x, pos.y - lift, pillText, isHot, isCaptured);
        pillHitBoxes.push({ lm, box });
      }

      ctx.restore();
      rafId = window.requestAnimationFrame(frame);
    }

    function hitTestPill(x, y) {
      for (let i = pillHitBoxes.length - 1; i >= 0; i--) {
        const { lm, box } = pillHitBoxes[i];
        if (x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h) {
          return lm;
        }
      }
      return null;
    }

    function hitTestTray(x, y) {
      for (let i = trayHitBoxes.length - 1; i >= 0; i--) {
        const t = trayHitBoxes[i];
        if (x >= t.x && x <= t.x + t.w && y >= t.y && y <= t.y + t.h) {
          return t.lm;
        }
      }
      return null;
    }

    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseParallaxX = ((x / vw) - 0.5) * -10;
      mouseParallaxY = ((y / vh) - 0.5) * -7;

      const trayLm = hitTestTray(x, y);
      hoverTrayId = trayLm ? trayLm.id : null;
      hoverLandmark = trayLm || hitTestPill(x, y);
      const m = getMetrics();
      hoverTile = hoverLandmark ? { col: hoverLandmark.col, row: hoverLandmark.row } : screenToTile(x, y, m);
      canvas.style.cursor = hoverLandmark || hoverTile ? "pointer" : "default";
    });

    canvas.addEventListener("pointerdown", (e) => {
      unlockAudioOnGesture();
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const trayLm = hitTestTray(x, y);
      if (trayLm) {
        openLandmark(trayLm);
        return;
      }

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
      unlockAudioOnGesture();
      if (e.key === "Escape" && activeLandmark) {
        closeLandmark();
        return;
      }
      if (player.moving) return;

      let dc = 0;
      let dr = 0;
      if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") dr = -1;
      else if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") dr = 1;
      else if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") dc = -1;
      else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") dc = 1;
      else return;

      e.preventDefault();
      if (knightRules) return;
      const nc = Math.max(0, Math.min(7, player.col + dc));
      const nr = Math.max(0, Math.min(7, player.row + dr));
      if (nc !== player.col || nr !== player.row) leapTo(nc, nr);
    });

    window.addEventListener("resize", resize);
    resize();
    rafId = window.requestAnimationFrame(frame);

    return {
      landmarks: LANDMARKS,
      leapToLandmark(id) {
        unlockAudioOnGesture();
        const lm = LANDMARKS.find((l) => l.id === id);
        if (!lm) return;
        if (knightRules) {
          player.col = lm.col;
          player.row = lm.row;
          spawnLandingFX(lm.col, lm.row, lm.hex);
          openLandmark(lm);
        } else {
          leapTo(lm.col, lm.row, lm);
        }
      },
      stepLandmark(delta) {
        const idx = activeLandmark ? LANDMARKS.findIndex((l) => l.id === activeLandmark.id) : 0;
        const next = LANDMARKS[(idx + delta + LANDMARKS.length) % LANDMARKS.length];
        this.leapToLandmark(next.id);
      },
      closeLandmark,
      setKnightRules(enabled) {
        unlockAudioOnGesture();
        knightRules = Boolean(enabled);
        audio.playTok(knightRules ? 235 : 185, 0.1);
      },
      setSound(enabled) {
        audioUnlocked = true;
        audio.setEnabled(enabled);
      },
      setBoardModeActive(isBoard) {
        audio.setBoardModeActive(isBoard);
      },
      getCapturedCount() {
        return capturedSet.size;
      },
      celebrateBurst,
      getLandmarkScreenPos(id) {
        const lm = LANDMARKS.find((l) => l.id === id);
        if (!lm) return null;
        const m = getMetrics();
        return isoToScreen(lm.col + 0.5, lm.row + 0.5, m);
      },
      destroy() {
        audio.fadeOutAmbience();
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

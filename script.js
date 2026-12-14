document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================
     1. CINEMATIC ASCII BOOT / OVERRIDE SEQUENCE
     ========================================================= */
  const bootScreen = document.getElementById('boot-screen');
  const bootLog = document.getElementById('boot-log');
  const bootBar = document.getElementById('boot-bar');
  const bootPctEl = document.getElementById('boot-pct');
  const bootAsciiEl = document.getElementById('boot-ascii-art');
  const bootSpinnerEl = document.getElementById('boot-spinner');
  const skipBootBtn = document.getElementById('skip-boot');
  const replayBootBtn = document.getElementById('btn-replay-boot');
  const appShell = document.getElementById('app-shell');

  const brailleFrames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  const bootAsciiFrames = [
`      /\\
     /  \\
    / /\\ \\
   / ____ \\
  /_/    \\_\\  [MONARCH]`,
`      /\\
     /::\\
    /:/\\:\\
   /:/__\\:\\
  /:/    \\:\\  [SYS_01]`,
`     _/\\_
    / ++ \\
   / /  \\ \\
  /  ====  \\
  \\________/  [KERNEL]`,
`     .::.
    /:  :\\
   |: :: :|
    \\:  :/
     '::'     [SYNCING]`,
`    ┌────┐
    │ ▓▓ │
    │ ░░ │
    └────┘    [BUFFER]`,
`    ╔════╗
    ║ ██ ║
    ║ ▓▓ ║
    ╚════╝    [READY!]`
  ];

  const bootSteps = [
    { text: '[ERR 0x00F31D] DISPLAY_BUFFER_DESYNC DETECTED...', cls: 'err', pct: 18 },
    { text: '> INITIATING SIGNAL OVERRIDE & ASCII_CORE RECOVERY...', cls: '', pct: 46 },
    { text: '> HYDRATING SWISS_GRID & 3D_ASCII_SHADERS...', cls: '', pct: 74 },
    { text: '> MOUNTING SILENT.MONARCH PORTFOLIO_V3.2...', cls: '', pct: 92 },
    { text: '[ACCESS GRANTED] RENDER_ENGINE ONLINE [100%]', cls: 'ok', pct: 100 }
  ];

  let bootTimers = [];
  let bootAnimInterval = null;
  let bootPctInterval = null;
  let currentBootPct = 0;

  function finishBoot() {
    bootTimers.forEach(clearTimeout);
    bootTimers = [];
    clearInterval(bootAnimInterval);
    clearInterval(bootPctInterval);
    currentBootPct = 100;
    if (bootPctEl) bootPctEl.textContent = '100';
    if (bootBar) bootBar.style.width = '100%';

    bootScreen.classList.add('wiping');
    const t1 = setTimeout(() => {
      bootScreen.classList.add('fade-out');
      appShell.classList.remove('is-loading');
      appShell.classList.add('is-ready');
    }, 320);
    bootTimers.push(t1);
  }

  function runBootSequence() {
    bootTimers.forEach(clearTimeout);
    bootTimers = [];
    clearInterval(bootAnimInterval);
    clearInterval(bootPctInterval);

    currentBootPct = 0;
    bootLog.innerHTML = '';
    bootBar.style.width = '0%';
    if (bootPctEl) bootPctEl.textContent = '000';

    appShell.classList.remove('is-ready');
    appShell.classList.add('is-loading');
    bootScreen.classList.remove('fade-out', 'wiping');

    let frameIdx = 0;
    if (bootAsciiEl) bootAsciiEl.textContent = bootAsciiFrames[0];
    bootAnimInterval = setInterval(() => {
      frameIdx++;
      if (bootAsciiEl) {
        bootAsciiEl.textContent = bootAsciiFrames[frameIdx % bootAsciiFrames.length];
      }
      if (bootSpinnerEl) {
        bootSpinnerEl.textContent = brailleFrames[frameIdx % brailleFrames.length];
      }
    }, 110);

    let targetPct = 0;
    bootPctInterval = setInterval(() => {
      if (currentBootPct < targetPct) {
        currentBootPct = Math.min(targetPct, currentBootPct + 2);
        if (bootPctEl) bootPctEl.textContent = String(currentBootPct).padStart(3, '0');
      }
    }, 22);

    bootSteps.forEach((step, index) => {
      const t = setTimeout(() => {
        const line = document.createElement('div');
        line.textContent = step.text;
        if (step.cls) line.classList.add(step.cls);
        bootLog.appendChild(line);
        targetPct = step.pct;
        bootBar.style.width = `${step.pct}%`;
        if (index === bootSteps.length - 1) {
          const endT = setTimeout(finishBoot, 460);
          bootTimers.push(endT);
        }
      }, index * 340);
      bootTimers.push(t);
    });
  }

  runBootSequence();
  skipBootBtn.addEventListener('click', finishBoot);
  if (replayBootBtn) replayBootBtn.addEventListener('click', runBootSequence);

  /* =========================================================
     2. EDITORIAL TEXT SCRAMBLE HOVER EFFECT
     ========================================================= */
  const glyphPool = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+=-/:';
  document.querySelectorAll('[data-scramble]').forEach((el) => {
    const original = el.textContent;
    let interval = null;

    el.addEventListener('mouseenter', () => {
      let iteration = 0;
      clearInterval(interval);
      interval = setInterval(() => {
        el.textContent = original
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return original[idx];
            return glyphPool[Math.floor(Math.random() * glyphPool.length)];
          })
          .join('');
        if (iteration >= original.length) clearInterval(interval);
        iteration += 0.6;
      }, 24);
    });
  });

  /* =========================================================
     3. PROJECT & SERVICE DATA + INSPECTOR DRAWER
     ========================================================= */
  const projectsData = {
    llm: {
      tag: '[PROJECT_01 // AI & VISUALIZATION]',
      title: '01_LLM_PIPELINE_EXPLORER',
      ascii:
`  [TOKENS] ──▶ [EMBED_3D] ──▶ [ATTN_HEADS] ──▶ [LOGITS]
   "sys"        (0.81,-0.2)     Q·Kᵀ/√d_k       [0.94]`,
      desc: 'Single-file interactive web application demonstrating large language model internals from real-time subword tokenization to a 3D PCA embedding scatter plot built in pure HTML, CSS, and Vanilla JS.',
      meta: ['HTML5', 'CSS3', 'VANILLA JS', '3D PCA', 'TOKENIZER']
    },
    vuln: {
      tag: '[PROJECT_02 // SECURITY & STATIC ANALYSIS]',
      title: '02_VULN_REACHABILITY_SCANNER',
      ascii:
`  [AST_PARSE] ──▶ [CALL_GRAPH] ──▶ [CVE_REACH?]
   def main()      pkg.parse()      [REACHABLE!]`,
      desc: 'Static code analyzer that parses Python repositories via AST and call-graph traversal to determine whether flagged dependency vulnerabilities are actually reachable in production execution paths.',
      meta: ['PYTHON', 'AST PARSING', 'CALL-GRAPH', 'OPEN SOURCE']
    },
    mesh: {
      tag: '[PROJECT_03 // DISTRIBUTED SYSTEMS]',
      title: '03_HYBRID_P2P_MESSENGER',
      ascii:
`  [NODE_A] ◄══ P2P_LOCAL ══► [NODE_B]
     ╚═════════ CLOUD_SYNC ═════════╝`,
      desc: 'Hybrid offline-and-online low-overhead messaging architecture capable of seamless local peer-to-peer delivery when disconnected and instant cloud synchronization when online.',
      meta: ['C++20', 'NODE.JS', 'P2P ROUTING', 'LOW-LATENCY']
    },
    google98: {
      tag: '[PROJECT_04 // RETRO WEB ARCHITECTURE]',
      title: '04_MINI_GOOGLE_1998',
      ascii:
`  +-----------------------------------+
  |  G o o g l e !   [1998_INDEX]     |
  |  [ query_________ ] [Search]      |
  +-----------------------------------+`,
      desc: 'Authentic functional recreation of the 1998 search engine interface featuring lightweight keyword indexing, fast client-side query filtering, and classic tabular minimalism.',
      meta: ['HTML', 'CSS', 'JAVASCRIPT', 'SEARCH INDEX']
    }
  };

  const servicesData = {
    web: {
      tag: '[SERVICE_01 // FULL-STACK WEB DEV]',
      title: '01_FULL_STACK_WEB_ENGINEERING',
      ascii:
`  [UI_CLIENT] ◄── REST / WS ──► [API_CORE] ──▶ [MONGODB]`,
      desc: 'End-to-end web applications engineered with React, Node.js, and MongoDB—focused on sub-second interactivity, clean architecture, and resilient state management.',
      meta: ['REACT', 'NODE.JS', 'MONGODB', 'VANILLA JS']
    },
    dsa: {
      tag: '[SERVICE_02 // ALGORITHMS & DSA]',
      title: '02_ALGORITHMIC_SYSTEMS_C++20',
      ascii:
`  O(N log N) // GRAPH_TRAVERSAL + BITMASK_DP + GCC_16`,
      desc: 'High-efficiency problem solving and algorithmic optimization in C++20. Competitive programming foundations applied to real-world latency-critical pipelines.',
      meta: ['C++20', 'GCC 16', 'DATA STRUCTURES', 'CF_1059']
    },
    ai: {
      tag: '[SERVICE_03 // AI & SYSTEMS TOOLING]',
      title: '03_AI_PIPELINE_&_STATIC_TOOLING',
      ascii:
`  [INPUT] ──▶ [AST / TOKENIZER] ──▶ [INFERENCE / AUDIT]`,
      desc: 'Developer tooling, AST static analyzers, and interactive LLM visualizers that make complex AI and security systems transparent and inspectable.',
      meta: ['PYTHON', 'AST', 'LLM INTERNALS', 'GSOC_2027']
    },
    ui: {
      tag: '[SERVICE_04 // CREATIVE UI & MOTION]',
      title: '04_KINETIC_ASCII_&_SWISS_INTERFACES',
      ascii:
`  ┌── SWISS_GRID ──┐  +  [60FPS_CANVAS_ASCII_SHADERS]`,
      desc: 'Stark editorial web interfaces combining Swiss hairline grids, procedural canvas ASCII art, scramble typography, and tactile micro-interactions.',
      meta: ['CANVAS 2D', 'CSS GRID', 'KINETIC TYPE', 'ASCII ART']
    }
  };

  const drawer = document.getElementById('inspector-drawer');
  const drawerTag = document.getElementById('drawer-tag');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerAscii = document.getElementById('drawer-ascii');
  const drawerDesc = document.getElementById('drawer-desc');
  const drawerMeta = document.getElementById('drawer-meta');
  const closeDrawerBtn = document.getElementById('close-drawer');

  function renderDrawer(data) {
    drawerTag.textContent = data.tag;
    drawerTitle.textContent = data.title;
    if (drawerAscii) {
      drawerAscii.textContent = data.ascii || '';
      drawerAscii.style.display = data.ascii ? 'block' : 'none';
    }
    drawerDesc.textContent = data.desc;
    drawerMeta.innerHTML = data.meta
      .map((m) => `<span class="meta-pill">${m}</span>`)
      .join('');
    drawer.classList.remove('hidden');
  }

  function openProject(key) {
    const data = projectsData[key];
    if (!data) return;
    renderDrawer(data);
    document.querySelectorAll('.project-row').forEach((row) => {
      row.classList.toggle('active', row.dataset.project === key);
    });
  }

  document.querySelectorAll('.project-row').forEach((row) => {
    row.addEventListener('click', () => openProject(row.dataset.project));
  });

  document.querySelectorAll('.editorial-list li[data-service]').forEach((item) => {
    item.addEventListener('click', () => {
      const data = servicesData[item.dataset.service];
      if (data) renderDrawer(data);
    });
  });

  closeDrawerBtn.addEventListener('click', () => {
    drawer.classList.add('hidden');
  });

  /* =========================================================
     4. LIVE CLOCK, ASCII SPINNER, EQUALIZER & PROCEDURAL QR
     ========================================================= */
  const liveClock = document.getElementById('live-clock');
  const animBlocks = document.getElementById('anim-blocks');
  const asciiSpinner = document.getElementById('ascii-spinner');
  const asciiEq = document.getElementById('ascii-eq');
  const eqChars = ['▁', '▂', '▃', '▄', '▅', '▆', '▇', '█'];
  let blockStep = 6;
  let spinnerStep = 0;

  setInterval(() => {
    spinnerStep++;
    if (asciiSpinner) {
      asciiSpinner.textContent = brailleFrames[spinnerStep % brailleFrames.length];
    }
    if (asciiEq) {
      let bars = '';
      for (let i = 0; i < 6; i++) {
        const idx = Math.floor((Math.sin(spinnerStep * 0.45 + i * 1.1) + 1) * 0.5 * (eqChars.length - 1));
        bars += eqChars[idx];
      }
      asciiEq.textContent = bars;
    }
  }, 100);

  setInterval(() => {
    const now = new Date();
    liveClock.textContent = now.toTimeString().split(' ')[0];
    blockStep = (blockStep % 10) + 1;
    animBlocks.textContent = `[${'■'.repeat(blockStep)}${'□'.repeat(10 - blockStep)}]`;
  }, 650);

  // Draw crisp procedural QR/Matrix signature
  const qrCanvas = document.getElementById('qr-glyph');
  if (qrCanvas) {
    const qCtx = qrCanvas.getContext('2d');
    const cells = 12;
    const size = qrCanvas.width / cells;
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const isCorner = (r < 3 && c < 3) || (r < 3 && c > 8) || (r > 8 && c < 3);
        const active = isCorner || (Math.sin(r * 7.3 + c * 13.1) > 0.05);
        qCtx.fillStyle = active ? (isCorner ? '#39FF14' : '#F0F0F0') : '#080808';
        qCtx.fillRect(c * size + 1, r * size + 1, size - 1.5, size - 1.5);
      }
    }
  }

  // Copy Handle Button
  const copyBtn = document.getElementById('copy-handle');
  copyBtn.addEventListener('click', () => {
    navigator.clipboard?.writeText('silent.monarch');
    const prev = copyBtn.textContent;
    copyBtn.textContent = '[COPIED: silent.monarch ✓]';
    setTimeout(() => (copyBtn.textContent = prev), 1800);
  });

  /* =========================================================
     5. KINETIC 3D ASCII + PARTICLE CANVAS ENGINE
     ========================================================= */
  const canvas = document.getElementById('ascii-canvas');
  const ctx = canvas.getContext('2d');
  const coordsLabel = document.getElementById('cursor-coords');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let pulseEnergy = 0;
  let glitchFrames = 0;
  let showWaves = true;
  let asciiMode = 'bust';

  const modeButtons = document.querySelectorAll('.mode-btn[data-mode]');
  function setAsciiMode(mode) {
    if (!['bust', 'torus', 'crown', 'helix', 'wave'].includes(mode)) return;
    asciiMode = mode;
    pulseEnergy = 0.65;
    modeButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });
  }
  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => setAsciiMode(btn.dataset.mode));
  });

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / height) * 2 - 1;
    mouse.targetX = nx;
    mouse.targetY = ny;
    coordsLabel.textContent = `X:${Math.round(e.clientX - rect.left)} Y:${Math.round(e.clientY - rect.top)} // CLICK TO PULSE`;
  });

  canvas.addEventListener('click', () => {
    pulseEnergy = 1.0;
  });

  document.getElementById('btn-glitch').addEventListener('click', triggerGlitch);
  const waveBtn = document.getElementById('btn-wave');
  waveBtn.addEventListener('click', () => {
    showWaves = !showWaves;
    waveBtn.textContent = `[WAVE: ${showWaves ? 'ON' : 'OFF'}]`;
  });

  function triggerGlitch() {
    glitchFrames = 18;
    document.body.classList.add('glitch-active');
    setTimeout(() => document.body.classList.remove('glitch-active'), 450);
  }

  // Generate 3D Spherical Point Clouds (2 Orbiting Geodesic Spheres)
  function createSpherePoints(count) {
    const pts = [];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < count; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      pts.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi)
      });
    }
    return pts;
  }

  const spherePoints = createSpherePoints(320);

  // Analytical ASCII Bust Silhouette Function (Normalized coords u, v in [-1, 1])
  function sampleBustDensity(u, v) {
    // Cranium dome
    const headDist = Math.hypot(u * 1.15, (v + 0.18) * 0.95);
    // Jaw / chin taper
    const jawMask = v > -0.1 && v < 0.52 && Math.abs(u) < 0.62 * (1 - (v + 0.1) * 0.65);
    // Neck & shoulders
    const neckMask = v >= 0.42 && v < 0.72 && Math.abs(u) < 0.28;
    const shoulderMask = v >= 0.68 && v < 0.96 && Math.abs(u) < 0.28 + (v - 0.68) * 1.9;

    if (headDist < 0.62 || jawMask || neckMask || shoulderMask) {
      // Subtle facial/contour shading
      const contour = Math.sin(u * 9 + v * 5) * 0.18 + (1 - headDist) * 0.65;
      return Math.max(0.15, Math.min(1, contour));
    }
    return 0;
  }

  const asciiRamp = ' .,:;+*#%@';

  function drawSphere(cx, cy, radius, rotY, rotX, tintWhite) {
    for (let i = 0; i < spherePoints.length; i++) {
      const p = spherePoints[i];
      // Rotate Y
      const x1 = p.x * Math.cos(rotY) - p.z * Math.sin(rotY);
      const z1 = p.z * Math.cos(rotY) + p.x * Math.sin(rotY);
      // Rotate X
      const y2 = p.y * Math.cos(rotX) - z1 * Math.sin(rotX);
      const z2 = z1 * Math.cos(rotX) + p.y * Math.sin(rotX);

      const alpha = z2 > 0 ? 0.85 : 0.18;
      ctx.fillStyle = tintWhite && z2 > 0.55
        ? `rgba(240, 240, 240, ${alpha})`
        : `rgba(57, 255, 20, ${alpha})`;

      const px = cx + x1 * radius;
      const py = cy + y2 * radius;
      ctx.fillRect(px, py, z2 > 0 ? 1.8 : 1.1, z2 > 0 ? 1.8 : 1.1);
    }
  }

  let time = 0;
  function animate() {
    time += 0.018;
    mouse.x += (mouse.targetX - mouse.x) * 0.07;
    mouse.y += (mouse.targetY - mouse.y) * 0.07;
    pulseEnergy *= 0.93;
    if (glitchFrames > 0) glitchFrames--;

    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5 + mouse.x * 18;
    const cy = height * 0.5 + mouse.y * 14;
    const baseScale = Math.min(width, height) * 0.36;

    // 1. Background Flowing ASCII / Particle Sine Waves
    if (showWaves) {
      for (let w = 0; w < 4; w++) {
        ctx.fillStyle = w % 2 === 0 ? 'rgba(57, 255, 20, 0.26)' : 'rgba(240, 240, 240, 0.14)';
        for (let x = 16; x < width - 16; x += 9) {
          const normX = x / width;
          const waveY =
            cy +
            Math.sin(normX * 6 + time * 1.4 + w * 0.7) * (36 + w * 12) +
            Math.cos(normX * 11 - time) * 14;
          ctx.fillRect(x, waveY, 1.5, 1.5);
        }
      }
    }

    // 2. Concentric Swiss Hairline Framing Rectangles
    ctx.strokeStyle = 'rgba(57, 255, 20, 0.18)';
    ctx.lineWidth = 1;
    for (let f = 0; f < 3; f++) {
      const boxW = baseScale * (1.28 + f * 0.14);
      const boxH = baseScale * (1.52 + f * 0.14);
      const offsetX = (f - 1) * 14 - mouse.x * (f * 6);
      const offsetY = (f - 1) * 12 - mouse.y * (f * 6);
      ctx.strokeRect(cx - boxW / 2 + offsetX, cy - boxH / 2 + offsetY, boxW, boxH);
    }

    // 3. Two Orbiting 3D Geodesic Spheres (Upper-Right & Lower-Left)
    drawSphere(
      cx + baseScale * 0.62,
      cy - baseScale * 0.36,
      baseScale * 0.36,
      time * 0.7 + mouse.x,
      time * 0.3 + mouse.y,
      true
    );
    drawSphere(
      cx - baseScale * 0.64,
      cy + baseScale * 0.32,
      baseScale * 0.34,
      -time * 0.65 + mouse.x,
      -time * 0.25 + mouse.y,
      false
    );

    // 4. Central Kinetic ASCII Sculpture (5 Selectable Modes)
    ctx.font = '10px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (asciiMode === 'bust') {
      const cellW = 7.2;
      const cellH = 10.5;
      const cols = Math.floor((baseScale * 1.55) / cellW);
      const rows = Math.floor((baseScale * 1.85) / cellH);

      for (let r = 0; r < rows; r++) {
        const v = (r / rows) * 2 - 1;
        const glitchShift = glitchFrames > 0 && Math.random() > 0.72 ? (Math.random() - 0.5) * 28 : 0;

        for (let c = 0; c < cols; c++) {
          const u = (c / cols) * 2 - 1;
          const density = sampleBustDensity(u - mouse.x * 0.08, v - mouse.y * 0.06);
          if (density <= 0) continue;

          const isVisor = Math.abs(v + 0.14) < 0.06 && Math.abs(u - mouse.x * 0.08) < 0.36;
          const waveMod = Math.sin(u * 5 + v * 6 - time * 2.5) * 0.25;
          const energy = Math.max(0, Math.min(0.99, density + waveMod + pulseEnergy * 0.4 + (isVisor ? 0.35 : 0)));
          const charIdx = Math.floor(energy * (asciiRamp.length - 1));
          const glyph = glitchFrames > 0 && Math.random() > 0.85
            ? glyphPool[Math.floor(Math.random() * glyphPool.length)]
            : asciiRamp[charIdx];

          const radialPush = pulseEnergy * 16 * Math.hypot(u, v);
          const px = cx + u * (baseScale * 0.76 + radialPush) + glitchShift;
          const py = cy + v * (baseScale * 0.90 + radialPush);

          ctx.fillStyle = isVisor || energy > 0.76 ? '#F0F0F0' : '#39FF14';
          ctx.fillText(glyph, px, py);
        }
      }
    } else if (asciiMode === 'torus') {
      const A = time * 1.1 + mouse.y * 0.8;
      const B = time * 0.7 + mouse.x * 0.8;
      const cosA = Math.cos(A), sinA = Math.sin(A);
      const cosB = Math.cos(B), sinB = Math.sin(B);
      const torusRamp = '.,-~:;=!*#$@';
      const R1 = 1, R2 = 2.05;
      const K2 = 5.2;
      const K1 = baseScale * 1.15;

      for (let theta = 0; theta < 6.28; theta += 0.14) {
        const costheta = Math.cos(theta), sintheta = Math.sin(theta);
        for (let phi = 0; phi < 6.28; phi += 0.07) {
          const cosphi = Math.cos(phi), sinphi = Math.sin(phi);
          const circlex = R2 + R1 * costheta;
          const circley = R1 * sintheta;

          const x = circlex * (cosB * cosphi + sinA * sinB * sinphi) - circley * cosA * sinB;
          const y = circlex * (sinB * cosphi - sinA * cosB * sinphi) + circley * cosA * cosB;
          const z = K2 + cosA * circlex * sinphi + circley * sinA;
          const ooz = 1 / z;

          const L = cosphi * costheta * sinB - cosA * costheta * sinphi - sinA * sintheta + cosB * (cosA * sintheta - costheta * sinA * sinphi);
          if (L > 0) {
            const px = cx + K1 * ooz * x * (1 + pulseEnergy * 0.15);
            const py = cy - K1 * ooz * y * (1 + pulseEnergy * 0.15);
            const lumIdx = Math.min(torusRamp.length - 1, Math.floor(L * 8.5));
            ctx.fillStyle = lumIdx > 8 ? '#F0F0F0' : '#39FF14';
            ctx.fillText(torusRamp[lumIdx], px, py);
          }
        }
      }
    } else if (asciiMode === 'crown') {
      const spikes = 5;
      const wSpan = baseScale * 1.45;
      const hSpan = baseScale * 1.15;
      const cols = 38;
      const rows = 20;
      for (let r = 0; r < rows; r++) {
        const v = r / (rows - 1);
        for (let c = 0; c < cols; c++) {
          const u = (c / (cols - 1)) * 2 - 1;
          const spikeEnv = Math.abs(Math.cos(u * Math.PI * (spikes / 2))) * 0.55 + 0.15;
          const inCrown = v > (1 - spikeEnv) && v < 0.88 && Math.abs(u) < (0.72 + v * 0.22);
          const isBand = v >= 0.72 && v <= 0.86 && Math.abs(u) < 0.85;
          if (!inCrown && !isBand) continue;

          const shimmer = Math.sin(u * 8 - time * 3 + v * 4) * 0.35 + 0.65;
          const glyph = isBand ? (c % 2 === 0 ? '█' : '▓') : asciiRamp[Math.floor(shimmer * (asciiRamp.length - 1))];
          const px = cx + u * (wSpan * 0.52) + Math.sin(time * 2 + v * 3) * (pulseEnergy * 12);
          const py = cy + (v - 0.5) * hSpan;
          ctx.fillStyle = isBand || shimmer > 0.82 ? '#F0F0F0' : '#39FF14';
          ctx.fillText(glyph, px, py);
        }
      }
    } else if (asciiMode === 'helix') {
      const rungs = 28;
      const hSpan = baseScale * 1.75;
      for (let i = 0; i < rungs; i++) {
        const t = (i / rungs) * Math.PI * 3.2 + time * 1.6;
        const y = cy + ((i / (rungs - 1)) - 0.5) * hSpan;
        const x1 = cx + Math.sin(t) * baseScale * 0.55;
        const x2 = cx + Math.sin(t + Math.PI) * baseScale * 0.55;
        const z1 = Math.cos(t);
        const z2 = Math.cos(t + Math.PI);

        // Rung connector dots
        const steps = 8;
        for (let s = 1; s < steps; s++) {
          const rx = x1 + ((x2 - x1) * s) / steps;
          ctx.fillStyle = 'rgba(57, 255, 20, 0.38)';
          ctx.fillText(s % 2 === 0 ? '-' : '·', rx, y);
        }
        ctx.fillStyle = z1 > 0 ? '#F0F0F0' : '#39FF14';
        ctx.fillText(z1 > 0 ? '@' : 'o', x1, y);
        ctx.fillStyle = z2 > 0 ? '#F0F0F0' : '#39FF14';
        ctx.fillText(z2 > 0 ? '#' : '*', x2, y);
      }
    } else if (asciiMode === 'wave') {
      const cols = 34;
      const rows = 18;
      const wSpan = baseScale * 1.75;
      const hSpan = baseScale * 1.35;
      for (let r = 0; r < rows; r++) {
        const nv = r / (rows - 1);
        for (let c = 0; c < cols; c++) {
          const nu = c / (cols - 1);
          const elev =
            Math.sin(nu * 6 + time * 1.8) * Math.cos(nv * 5 - time * 1.2) +
            Math.sin((nu + nv) * 8 - time * 2.2) * 0.4;
          const norm = Math.max(0, Math.min(0.99, (elev + 1.4) / 2.8 + pulseEnergy * 0.3));
          const px = cx + (nu - 0.5) * wSpan + (nv - 0.5) * 26;
          const py = cy + (nv - 0.5) * hSpan - elev * 20;
          const glyph = asciiRamp[Math.floor(norm * (asciiRamp.length - 1))];
          ctx.fillStyle = norm > 0.72 ? '#F0F0F0' : '#39FF14';
          ctx.fillText(glyph, px, py);
        }
      }
    }

    // 5. Floating Ambient ASCII Particles
    ctx.fillStyle = 'rgba(57, 255, 20, 0.55)';
    for (let p = 0; p < 24; p++) {
      const px = ((Math.sin(p * 19.7 + time * 0.25) + 1) * 0.5) * width;
      const py = ((Math.cos(p * 13.3 + time * 0.2) + 1) * 0.5) * height;
      ctx.fillText(p % 3 === 0 ? '*' : '.', px, py);
    }

    requestAnimationFrame(animate);
  }

  animate();

  /* =========================================================
     6. INTERACTIVE CLI TERMINAL
     ========================================================= */
  const terminalForm = document.getElementById('terminal-form');
  const terminalInput = document.getElementById('terminal-input');
  const terminalOutput = document.getElementById('terminal-output');

  const commands = {
    help: 'Commands: whoami, works, open 1..4, mode bust|torus|crown|helix|wave, boot, glitch, clear',
    whoami: 'Vibhav Maurya (silent.monarch) // B.Tech CS & AI @ NST Rishihood Univ.',
    works: '01: LLM Pipeline | 02: Vuln Scanner | 03: Hybrid Messenger | 04: Google 1998',
    boot: () => {
      runBootSequence();
      return 'Replaying boot sequence...';
    },
    glitch: () => {
      triggerGlitch();
      return 'Signal distortion triggered.';
    },
    'mode bust': () => { setAsciiMode('bust'); return 'ASCII mode -> BUST.'; },
    'mode torus': () => { setAsciiMode('torus'); return 'ASCII mode -> TORUS.'; },
    'mode crown': () => { setAsciiMode('crown'); return 'ASCII mode -> CROWN.'; },
    'mode helix': () => { setAsciiMode('helix'); return 'ASCII mode -> HELIX.'; },
    'mode wave': () => { setAsciiMode('wave'); return 'ASCII mode -> TERRAIN.'; },
    'open 1': () => { openProject('llm'); return 'Opened 01_LLM_PIPELINE_EXPLORER.'; },
    'open 2': () => { openProject('vuln'); return 'Opened 02_VULN_REACHABILITY_SCANNER.'; },
    'open 3': () => { openProject('mesh'); return 'Opened 03_HYBRID_P2P_MESSENGER.'; },
    'open 4': () => { openProject('google98'); return 'Opened 04_MINI_GOOGLE_1998.'; },
    clear: () => {
      terminalOutput.innerHTML = '';
      return '';
    }
  };

  terminalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = terminalInput.value.trim().toLowerCase();
    if (!raw) return;

    const handler = commands[raw];
    const reply = typeof handler === 'function'
      ? handler()
      : handler || `Command not found: '${raw}'. Type 'help'.`;

    if (reply) {
      terminalOutput.innerHTML = `<span class="white">&gt; ${raw}</span><br>${reply}`;
    }
    terminalInput.value = '';
  });
});
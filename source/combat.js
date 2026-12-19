// FIELD ARMORY // AR — 訓練對戰模式（原創實作）
// 血量、回合計時、暫停、瞄準、手榴彈、手電筒、會反擊的訓練無人機、得分結算。
(() => {
  const TAU = Math.PI * 2;
  const rad = (d) => (d * Math.PI) / 180;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  const scl = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const norm = (a) => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const dirFrom = (yaw, el) => [Math.sin(yaw) * Math.cos(el), Math.cos(yaw) * Math.cos(el), Math.sin(el)];
  const vib = (p) => {
    try {
      navigator.vibrate?.(p);
    } catch {}
  };

  // 每把武器的傷害與散布（度）
  const WEAPON = {
    m4a1: { dmg: 28, spread: 1.3, zoom: 1.4 },
    akm: { dmg: 34, spread: 1.8, zoom: 1.4 },
    g18: { dmg: 17, spread: 2.4, zoom: 1.25 },
    awm: { dmg: 160, spread: 3.2, aimSpread: 0.05, zoom: 2.6, scope: true },
    deagle: { dmg: 58, spread: 1.6, zoom: 1.3 },
    m7: { dmg: 30, spread: 1.1, zoom: 1.45 },
    minigun: { dmg: 13, spread: 3.2, zoom: 1.2 },
    folder: { dmg: 75, melee: true },
    "combat-knife": { dmg: 90, melee: true },
  };
  const wInfo = (id) => WEAPON[id] || { dmg: 25, spread: 1.6, zoom: 1.3 };
  const curWeapon = () => window.__FA?.weapon || { id: "m4a1" };

  const DRONE = {
    scout: { hp: 60, size: 0.3, pts: 100, speed: 0.55, atk: [3.6, 5.5], dmg: 8 },
    gunner: { hp: 110, size: 0.38, pts: 150, speed: 0.32, atk: [2.6, 4.2], dmg: 11 },
    heavy: { hp: 240, size: 0.5, pts: 300, speed: 0.18, atk: [2.2, 3.4], dmg: 16 },
  };

  const ROUND_TIME = 90;
  const MAX_HP = 100;
  const BEST_KEY = "fa-combat-best";

  // ───────────────────────── 音效（WebAudio 合成） ─────────────────────────
  let actx = null;
  let master = null;
  let noiseBuf = null;
  function audio() {
    if (!actx) {
      try {
        actx = new (window.AudioContext || window.webkitAudioContext)();
        master = actx.createGain();
        master.gain.value = 0.55;
        master.connect(actx.destination);
        noiseBuf = actx.createBuffer(1, actx.sampleRate * 1.5, actx.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      } catch {
        actx = null;
      }
    }
    if (actx && actx.state === "suspended") actx.resume().catch(() => {});
    return actx;
  }
  function tone({ f0 = 440, f1 = f0, dur = 0.15, type = "sine", vol = 0.3, delay = 0 }) {
    const a = audio();
    if (!a) return;
    const t = a.currentTime + delay;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + dur + 0.05);
  }
  function noise({ dur = 0.4, vol = 0.5, freq = 900, q = 0.7, type = "lowpass", delay = 0 }) {
    const a = audio();
    if (!a || !noiseBuf) return;
    const t = a.currentTime + delay;
    const s = a.createBufferSource();
    s.buffer = noiseBuf;
    const fl = a.createBiquadFilter();
    fl.type = type;
    fl.frequency.setValueAtTime(freq, t);
    fl.frequency.exponentialRampToValueAtTime(Math.max(60, freq * 0.25), t + dur);
    fl.Q.value = q;
    const g = a.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl).connect(g).connect(master);
    s.start(t);
    s.stop(t + dur + 0.05);
  }
  const SFX = {
    hit: () => tone({ f0: 1900, f1: 1500, dur: 0.05, type: "square", vol: 0.08 }),
    kill: () => {
      tone({ f0: 900, f1: 1400, dur: 0.12, type: "triangle", vol: 0.16 });
      noise({ dur: 0.5, vol: 0.45, freq: 1800 });
    },
    charge: () => tone({ f0: 260, f1: 900, dur: 0.7, type: "sine", vol: 0.06 }),
    zap: () => tone({ f0: 1400, f1: 160, dur: 0.22, type: "sawtooth", vol: 0.09 }),
    hurt: () => {
      tone({ f0: 140, f1: 60, dur: 0.25, type: "sine", vol: 0.4 });
      noise({ dur: 0.18, vol: 0.25, freq: 600 });
    },
    whiz: () => noise({ dur: 0.25, vol: 0.12, freq: 3000, type: "bandpass", q: 3 }),
    boom: () => {
      noise({ dur: 1.3, vol: 0.9, freq: 1400 });
      tone({ f0: 90, f1: 30, dur: 0.9, type: "sine", vol: 0.6 });
    },
    pin: () => tone({ f0: 2600, f1: 2200, dur: 0.06, type: "triangle", vol: 0.08 }),
    beep: (hi) => tone({ f0: hi ? 1320 : 880, dur: hi ? 0.35 : 0.14, type: "square", vol: 0.07 }),
    click: () => tone({ f0: 1200, f1: 900, dur: 0.04, type: "square", vol: 0.05 }),
    horn: () => {
      tone({ f0: 330, dur: 0.6, type: "sawtooth", vol: 0.08 });
      tone({ f0: 247, dur: 0.9, type: "sawtooth", vol: 0.08, delay: 0.25 });
    },
  };

  // ───────────────────────── 手機方向（AR 視角） ─────────────────────────
  const ori = { has: false, a: 0, b: 0, g: 0, listening: false };
  function onOri(e) {
    if (e.alpha == null || e.beta == null || e.gamma == null) return;
    ori.has = true;
    ori.a = e.alpha;
    ori.b = e.beta;
    ori.g = e.gamma;
  }
  function listenOri() {
    if (ori.listening) return;
    ori.listening = true;
    window.addEventListener("deviceorientation", onOri);
  }
  function requestOri() {
    try {
      const D = window.DeviceOrientationEvent;
      if (D && typeof D.requestPermission === "function") {
        D.requestPermission()
          .then((r) => r === "granted" && listenOri())
          .catch(() => {});
      } else if (D) listenOri();
    } catch {}
  }
  const screenAngle = () => {
    const a = screen.orientation?.angle ?? window.orientation ?? 0;
    return rad(Number(a) || 0);
  };
  // 拖曳備援
  const look = { yaw: 0, pitch: 0, drag: null };

  function targetBasis() {
    if (ori.has) {
      const a = rad(ori.a), b = rad(ori.b), g = rad(ori.g);
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cg = Math.cos(g), sg = Math.sin(g);
      const M = [
        [ca * cg - sa * sb * sg, -sa * cb, ca * sg + sa * sb * cg],
        [sa * cg + ca * sb * sg, ca * cb, sa * sg - ca * sb * cg],
        [-cb * sg, sb, cb * cg],
      ];
      const mul = (v) => [dot(M[0], v), dot(M[1], v), dot(M[2], v)];
      const th = screenAngle();
      const F = mul([0, 0, -1]);
      const U = mul([Math.sin(th), Math.cos(th), 0]);
      const R = mul([Math.cos(th), -Math.sin(th), 0]);
      return { F, U, R };
    }
    const F = dirFrom(look.yaw, look.pitch);
    const R = [Math.cos(look.yaw), -Math.sin(look.yaw), 0];
    const U = cross(R, F);
    return { F, U, R };
  }

  // ───────────────────────── 狀態 ─────────────────────────
  const S = {
    built: false,
    active: false,
    phase: "idle", // menu | countdown | play | paused | dead | results
    prevPhase: "play",
    round: 1,
    time: ROUND_TIME,
    hp: MAX_HP,
    score: 0,
    kills: 0,
    shots: 0,
    hits: 0,
    deaths: 0,
    combo: 0,
    lastKillAt: -9,
    grenades: 3,
    aim: false,
    zoomNow: 1,
    flash: false,
    torch: false,
    lastHurt: -9,
    invulnUntil: 0,
    deadUntil: 0,
    countUntil: 0,
    countShown: 0,
    nextSpawn: 0,
    now: 0,
    drones: [],
    bolts: [],
    nades: [],
    fx: [],
    texts: [],
    hurtDirs: [],
    hitMark: { t: -9, kill: false },
    basis: { F: [0, 1, 0], U: [0, 0, 1], R: [1, 0, 0] },
    shake: 0,
    noGyroHint: false,
    W: 0,
    H: 0,
    dpr: 1,
    fpx: 700,
    uid: 0,
  };

  // ───────────────────────── DOM ─────────────────────────
  let root, cvs, ctx, el = {};
  const icon = {
    pause: '<svg viewBox="0 0 24 24" width="16" height="16"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>',
    nade: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="11" cy="14.5" rx="6" ry="6.5"/><path d="M8.5 8.4V6.2h5v2.2M13.5 6.6l4.2-2.2 1.3 2.4-4 1.4"/><path d="M7 13h8M7.4 16.4h7.2" opacity=".55"/></svg>',
    light: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 3h8l-1.2 5H9.2z"/><path d="M9.2 8h5.6v12.2a1 1 0 0 1-1 1h-3.6a1 1 0 0 1-1-1z"/><circle cx="12" cy="13" r="1.2" fill="currentColor"/></svg>',
  };

  function build() {
    if (S.built) return;
    S.built = true;
    root = document.createElement("div");
    root.id = "fa-combat";
    root.innerHTML = `
      <div class="fac-top">
        <div class="fac-hp"><div class="fac-hp-row"><span>HP</span><b data-k="hpv">100</b></div>
          <div class="fac-hp-bar"><em data-k="hplag"></em><i data-k="hpbar"></i></div></div>
        <div class="fac-mid"><button type="button" class="fac-pause" data-k="pause" aria-label="暫停">${icon.pause}</button>
          <div class="fac-clock"><b data-k="clock">1:30</b><small data-k="roundl">ROUND 01</small></div></div>
        <div class="fac-score"><b data-k="score">0</b><small>SCORE</small><span data-k="kills">擊落 0</span></div>
      </div>
      <div class="fac-left">
        <div class="fac-left-row">
          <button type="button" class="fac-btn" data-k="light" aria-label="手電筒">${icon.light}<small>手電筒</small></button>
          <button type="button" class="fac-btn" data-k="nade" aria-label="手榴彈">${icon.nade}<small>手榴彈</small><i data-k="nadec">3</i></button>
        </div>
        <button type="button" class="fac-aim" data-k="aim" aria-label="瞄準"><span>AIM</span><small>瞄準</small></button>
      </div>
      <div class="fac-scope" data-k="scope"><i></i></div>
      <div class="fac-dot" data-k="dot"><i></i></div>
      <div class="fac-combo" data-k="combo"></div>
      <div class="fac-banner" data-k="banner"></div>
      <div class="fac-hurt" data-k="hurt"></div>
      <div class="fac-hint" data-k="hint"></div>
      <div class="fac-panel" data-k="panel"></div>`;
    document.body.appendChild(root);
    root.querySelectorAll("[data-k]").forEach((n) => (el[n.dataset.k] = n));

    cvs = document.createElement("canvas");
    cvs.id = "fa-world";
    ctx = cvs.getContext("2d");

    const tap = (k, fn) =>
      el[k].addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        audio();
        fn();
      });
    tap("pause", () => (S.phase === "paused" ? resume() : pause()));
    tap("aim", toggleAim);
    tap("nade", throwGrenade);
    tap("light", toggleLight);

    window.addEventListener("fa:shot", onShot);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && (S.phase === "play" || S.phase === "dead")) pause();
    });
    // 沒有陀螺儀時：拖曳畫面轉動視角
    window.addEventListener(
      "pointerdown",
      (e) => {
        if (!S.active || ori.has) return;
        const t = e.target;
        if (t instanceof HTMLCanvasElement || t?.id === "fa-world") look.drag = { x: e.clientX, y: e.clientY, yaw: look.yaw, pitch: look.pitch };
      },
      true,
    );
    window.addEventListener("pointermove", (e) => {
      if (!look.drag) return;
      look.yaw = look.drag.yaw - (e.clientX - look.drag.x) * 0.006;
      look.pitch = clamp(look.drag.pitch + (e.clientY - look.drag.y) * 0.005, -1.1, 1.1);
    });
    const end = () => (look.drag = null);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    window.addEventListener("keydown", (e) => {
      if (!S.active) return;
      if (e.key === "ArrowLeft") look.yaw -= 0.08;
      else if (e.key === "ArrowRight") look.yaw += 0.08;
      else if (e.key === "ArrowUp") look.pitch = clamp(look.pitch + 0.06, -1.1, 1.1);
      else if (e.key === "ArrowDown") look.pitch = clamp(look.pitch - 0.06, -1.1, 1.1);
      else if (e.key === "g" || e.key === "G") throwGrenade();
      else if (e.key === "a" || e.key === "A") toggleAim();
      else if (e.key === "l" || e.key === "L") toggleLight();
      else if (e.key === "p" || e.key === "P" || e.key === "Escape") S.phase === "paused" ? resume() : pause();
    });
  }

  function attachCanvas() {
    const shell = document.querySelector(".app-shell");
    if (shell && cvs.parentNode !== shell) shell.insertBefore(cvs, shell.querySelector(".scene-layer"));
  }

  function resize() {
    if (!cvs) return;
    S.W = window.innerWidth;
    S.H = window.innerHeight;
    S.dpr = Math.min(1.5, window.devicePixelRatio || 1);
    cvs.width = Math.round(S.W * S.dpr);
    cvs.height = Math.round(S.H * S.dpr);
    S.fpx = Math.max(S.W, S.H) / 2 / Math.tan(rad(31));
  }

  // ───────────────────────── 面板 ─────────────────────────
  const best = () => {
    try {
      return Number(localStorage.getItem(BEST_KEY)) || 0;
    } catch {
      return 0;
    }
  };
  function panel(html, actions) {
    el.panel.innerHTML = `<div class="fac-card">${html}</div>`;
    el.panel.classList.add("show");
    el.panel.querySelectorAll("[data-act]").forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        audio();
        SFX.click();
        actions[b.dataset.act]?.();
      }),
    );
  }
  function hidePanel() {
    el.panel.classList.remove("show");
    el.panel.innerHTML = "";
  }
  function showMenu() {
    S.phase = "menu";
    panel(
      `<div class="fac-eyebrow">TRAINING OPS</div>
       <h2>訓練對戰</h2>
       <p class="fac-sub">在你身邊的真實空間裡，擊落會反擊的訓練無人機。</p>
       <ul class="fac-rules">
         <li><b>找目標</b>轉動手機環顧四周，畫面邊緣的箭頭會指出無人機的方向</li>
         <li><b>開火</b>準心對準後按右下角 FIRE，彈匣打空會自動換彈</li>
         <li><b>小心</b>無人機眼睛變紅就是要開火，搶先打中它可以打斷攻擊</li>
         <li><b>左下角</b>AIM 瞄準放大、手榴彈範圍攻擊、手電筒</li>
       </ul>
       <div class="fac-meta"><span>每回合 ${ROUND_TIME} 秒</span><span>最高分 ${best()}</span></div>
       <div class="fac-actions"><button type="button" data-act="start" class="primary">開始對戰</button><button type="button" data-act="exit">返回展示</button></div>`,
      { start: () => startRound(1, true), exit: close },
    );
  }

  // ───────────────────────── 流程 ─────────────────────────
  function open() {
    build();
    attachCanvas();
    resize();
    requestOri();
    audio();
    S.active = true;
    document.body.classList.add("fa-combat-on");
    root.classList.add("on");
    cvs.classList.add("on");
    window.__FA?.setView?.("fps");
    S.basis = targetBasis();
    showMenu();
    if (!S.raf) S.raf = requestAnimationFrame(loop);
  }
  function close() {
    S.active = false;
    S.phase = "idle";
    setAim(false);
    if (S.flash) toggleLight();
    hidePanel();
    document.body.classList.remove("fa-combat-on", "fa-aiming", "fa-scoped");
    root?.classList.remove("on");
    cvs?.classList.remove("on");
    ctx?.clearRect(0, 0, cvs.width, cvs.height);
    S.drones = [];
    S.bolts = [];
    S.nades = [];
    S.fx = [];
    S.texts = [];
    applyVideoTransform(1, 0, 0);
  }

  function startRound(n, fresh) {
    hidePanel();
    S.round = n;
    if (fresh) {
      S.score = 0;
      S.kills = 0;
      S.shots = 0;
      S.hits = 0;
      S.deaths = 0;
    }
    S.time = ROUND_TIME;
    S.hp = MAX_HP;
    S.hpLag = MAX_HP;
    S.grenades = 3;
    S.combo = 0;
    S.drones = [];
    S.bolts = [];
    S.nades = [];
    S.fx = [];
    S.texts = [];
    S.hurtDirs = [];
    S.roundStats = { kills: 0, shots: 0, hits: 0, deaths: 0, score: 0 };
    const F = S.basis.F;
    S.baseYaw = Math.atan2(F[0], F[1]);
    S.phase = "countdown";
    S.countUntil = S.now + 3.2;
    S.countShown = 0;
    S.nextSpawn = S.countUntil + 0.4;
    banner(`ROUND ${String(n).padStart(2, "0")}`, "準備", 1.4);
    if (!ori.has) setTimeout(() => !ori.has && S.active && hint("沒偵測到陀螺儀：拖曳畫面就能轉動視角", 4), 1600);
  }
  function pause() {
    if (!(S.phase === "play" || S.phase === "dead" || S.phase === "countdown")) return;
    S.prevPhase = S.phase;
    S.phase = "paused";
    S.pausedAt = S.now;
    panel(
      `<div class="fac-eyebrow">PAUSED</div><h2>暫停</h2>
       <div class="fac-meta"><span>ROUND ${String(S.round).padStart(2, "0")}</span><span>剩 ${fmt(S.time)}</span><span>${S.score} 分</span></div>
       <div class="fac-actions"><button type="button" data-act="go" class="primary">繼續</button><button type="button" data-act="restart">重新開始</button><button type="button" data-act="exit">離開對戰</button></div>`,
      { go: resume, restart: () => startRound(1, true), exit: close },
    );
  }
  function resume() {
    if (S.phase !== "paused") return;
    const shift = S.now - S.pausedAt;
    // 把所有時間點往後推，讓暫停不影響進度
    S.countUntil += shift;
    S.deadUntil += shift;
    S.invulnUntil += shift;
    S.nextSpawn += shift;
    S.lastHurt += shift;
    S.drones.forEach((d) => {
      d.nextAtk += shift;
      if (d.chargeAt) d.chargeAt += shift;
      d.born += shift;
    });
    S.bolts.forEach((b) => (b.t0 += shift));
    S.nades.forEach((g) => (g.t0 += shift));
    S.phase = S.prevPhase;
    hidePanel();
  }
  function endRound() {
    S.phase = "results";
    setAim(false);
    SFX.horn();
    const r = S.roundStats;
    const acc = S.shots ? Math.round((S.hits / S.shots) * 100) : 0;
    const prev = best();
    const isBest = S.score > prev;
    if (isBest) {
      try {
        localStorage.setItem(BEST_KEY, String(S.score));
      } catch {}
    }
    panel(
      `<div class="fac-eyebrow">ROUND ${String(S.round).padStart(2, "0")} COMPLETE</div>
       <h2>${isBest ? "新紀錄！" : "回合結束"}</h2>
       <div class="fac-total"><b>${S.score}</b><small>總分${isBest ? "" : ` · 最高 ${prev}`}</small></div>
       <div class="fac-stats">
         <div><b>${r.kills}</b><small>本回合擊落</small></div>
         <div><b>${acc}%</b><small>命中率</small></div>
         <div><b>${r.deaths}</b><small>陣亡</small></div>
         <div><b>${S.kills}</b><small>累計擊落</small></div>
       </div>
       <div class="fac-actions"><button type="button" data-act="next" class="primary">下一回合（更難）</button><button type="button" data-act="again">從第 1 回合重來</button><button type="button" data-act="exit">離開對戰</button></div>`,
      { next: () => startRound(S.round + 1, false), again: () => startRound(1, true), exit: close },
    );
  }

  // ───────────────────────── 操作 ─────────────────────────
  function setAim(on) {
    const w = curWeapon();
    const info = wInfo(w.id);
    if (on && (w.melee || info.melee)) on = false;
    S.aim = on;
    S.aimZoom = info.zoom || 1.35;
    window.__FA = window.__FA || {};
    window.__FA.aim = on;
    window.__FA.zoom = S.aimZoom;
    el.aim?.classList.toggle("on", on);
    document.body.classList.toggle("fa-aiming", on);
    document.body.classList.toggle("fa-scoped", on && !!info.scope);
  }
  function toggleAim() {
    if (!S.active || S.phase === "results" || S.phase === "menu") return;
    setAim(!S.aim);
    SFX.click();
  }
  async function toggleLight() {
    S.flash = !S.flash;
    el.light?.classList.toggle("on", S.flash);
    SFX.click();
    S.torch = false;
    try {
      const v = document.querySelector("video.camera-feed");
      const tr = v?.srcObject?.getVideoTracks?.()[0];
      const caps = tr?.getCapabilities?.();
      if (tr && caps && "torch" in caps) {
        await tr.applyConstraints({ advanced: [{ torch: S.flash }] });
        S.torch = S.flash;
      }
    } catch {}
  }
  function throwGrenade() {
    if (S.phase !== "play" || S.grenades <= 0) {
      if (S.phase === "play") SFX.click();
      return;
    }
    S.grenades -= 1;
    const { F, U, R } = S.basis;
    const flat = norm([F[0], F[1], Math.max(-0.35, F[2])]);
    const target = add(scl(flat, 6.2), [0, 0, -0.3]);
    const start = add(add(scl(F, 0.5), U, -0.35), R, 0.25);
    S.nades.push({ start, target, t0: S.now, dur: 1.05, spin: rand(0, TAU) });
    SFX.pin();
    vib(15);
  }

  // ───────────────────────── 射擊判定 ─────────────────────────
  function onShot(e) {
    if (!S.active || S.phase !== "play") return;
    const id = e.detail?.id;
    const info = wInfo(id);
    const melee = e.detail?.melee || info.melee;
    if (!melee) {
      S.shots++;
      S.roundStats.shots++;
    }
    const cx = S.W / 2, cy = S.H / 2;
    const f = S.fpx * S.zoomNow;
    let ox = 0, oy = 0;
    if (!melee) {
      const sp = S.aim ? (info.aimSpread ?? info.spread * 0.35) : info.spread;
      const ang = rad(sp) * Math.sqrt(Math.random());
      const th = Math.random() * TAU;
      ox = Math.cos(th) * Math.tan(ang) * f;
      oy = Math.sin(th) * Math.tan(ang) * f;
    }
    let bestD = null, bestZ = 1e9;
    for (const d of S.drones) {
      if (d.dead || !d.vis) continue;
      const dist = Math.hypot(d.sx - (cx + ox), d.sy - (cy + oy));
      const r = d.r * (melee ? 2.2 : 1.15) + (melee ? 30 : 4);
      if (dist < r && d.z < bestZ) {
        if (melee && d.z > 3.4) continue;
        bestD = d;
        bestZ = d.z;
      }
    }
    if (!bestD) return;
    if (!melee) {
      S.hits++;
      S.roundStats.hits++;
    }
    damageDrone(bestD, info.dmg * (bestZ > 8 ? 0.85 : 1), false);
  }

  function damageDrone(d, dmg, fromNade) {
    if (d.dead) return;
    d.hp -= dmg;
    d.flashT = S.now;
    // 搶先打中正在充能的無人機可以打斷攻擊
    if (d.chargeAt && !fromNade) {
      d.chargeAt = 0;
      d.nextAtk = S.now + rand(1.4, 2.2);
      S.texts.push({ x: d.sx, y: d.sy - d.r * 1.6, t: S.now, txt: "打斷！", c: "#9ff0d4", big: false });
    }
    d.kick = add(d.kick || [0, 0, 0], norm(d.pos), 0.08);
    if (d.hp <= 0) {
      d.dead = true;
      const comboOK = S.now - S.lastKillAt < 3.2;
      S.combo = comboOK ? S.combo + 1 : 1;
      S.lastKillAt = S.now;
      const def = DRONE[d.kind];
      const pts = def.pts + (S.combo > 1 ? (S.combo - 1) * 50 : 0) + (fromNade ? 50 : 0) + (S.round - 1) * 20;
      S.score += pts;
      S.kills++;
      S.roundStats.kills++;
      S.hitMark = { t: S.now, kill: true };
      S.texts.push({ x: d.sx, y: d.sy, t: S.now, txt: `+${pts}`, c: "#ffd88a", big: true });
      if (S.combo > 1) showCombo(S.combo);
      boomFx(d.pos, def.size * 3.2, false);
      SFX.kill();
      vib(30);
    } else {
      S.hitMark = { t: S.now, kill: false };
      SFX.hit();
    }
  }

  function boomFx(pos, size, grenade) {
    S.fx.push({ kind: "boom", pos, t0: S.now, dur: grenade ? 0.9 : 0.55, size, grenade });
    const n = grenade ? 28 : 16;
    for (let i = 0; i < n; i++) {
      const v = norm([rand(-1, 1), rand(-1, 1), rand(-0.4, 1.2)]);
      S.fx.push({
        kind: "spark",
        pos,
        vel: scl(v, rand(1.2, grenade ? 6 : 3.6)),
        t0: S.now,
        dur: rand(0.4, grenade ? 1.1 : 0.8),
        c: Math.random() < 0.5 ? "#ffcf6b" : Math.random() < 0.5 ? "#ff7a3a" : "#c9c4b4",
        w: rand(1.2, 3),
      });
    }
  }

  // ───────────────────────── 無人機 ─────────────────────────
  function spawnDrone() {
    const r = S.round;
    const roll = Math.random();
    const kind = r >= 2 && roll < 0.12 + r * 0.04 ? "heavy" : roll < 0.45 ? "scout" : "gunner";
    const def = DRONE[kind];
    const spread = rad(clamp(55 + (r - 1) * 50, 55, 180));
    const yaw = S.baseYaw + rand(-spread, spread);
    // 第一回合多數生成在玩家正前方附近，讓新手容易上手
    const nearYaw = S.drones.length === 0 ? Math.atan2(S.basis.F[0], S.basis.F[1]) + rand(-0.35, 0.35) : yaw;
    const hpMul = 1 + (r - 1) * 0.12;
    S.drones.push({
      id: ++S.uid,
      kind,
      yaw: nearYaw,
      el: rad(rand(-4, 22)),
      dist: rand(9, 11),
      tdist: rand(kind === "scout" ? 3.6 : 4.5, kind === "heavy" ? 8.5 : 7.5),
      vyaw: rand(0.12, 0.3) * def.speed * (Math.random() < 0.5 ? -1 : 1),
      hp: def.hp * hpMul,
      max: def.hp * hpMul,
      born: S.now,
      nextAtk: S.now + rand(def.atk[0], def.atk[1]) / (1 + (r - 1) * 0.15) + 1.2,
      chargeAt: 0,
      phase: rand(0, TAU),
      pos: [0, 1, 0],
      kick: [0, 0, 0],
    });
  }

  function updateDrones(dt) {
    const r = S.round;
    for (const d of S.drones) {
      if (d.dead) continue;
      const def = DRONE[d.kind];
      d.dist += (d.tdist - d.dist) * Math.min(1, dt * 0.9);
      d.yaw += d.vyaw * dt;
      if (Math.random() < dt * 0.35) d.vyaw = -d.vyaw;
      if (Math.random() < dt * 0.12) d.tdist = clamp(d.tdist + rand(-1.5, 1.5), 3.2, 9);
      const bob = Math.sin(S.now * 1.7 + d.phase) * 0.12;
      d.kick = scl(d.kick, Math.max(0, 1 - dt * 6));
      d.pos = add(add(scl(dirFrom(d.yaw, d.el), d.dist), [0, 0, bob]), d.kick);
      // 攻擊
      if (S.phase === "play") {
        if (!d.chargeAt && S.now >= d.nextAtk) {
          d.chargeAt = S.now;
          if (d.vis) SFX.charge();
        }
        if (d.chargeAt && S.now - d.chargeAt >= 0.85) {
          d.chargeAt = 0;
          d.nextAtk = S.now + rand(def.atk[0], def.atk[1]) / (1 + (r - 1) * 0.15);
          fireBolt(d, def);
        }
      }
    }
    S.drones = S.drones.filter((d) => !d.dead);
  }

  function fireBolt(d, def) {
    let p = 0.62 - (d.dist - 4) * 0.045 + (S.round - 1) * 0.04 + (S.aim ? 0.06 : 0);
    p = clamp(p, 0.25, 0.85);
    const hit = Math.random() < p && S.now > S.invulnUntil;
    S.bolts.push({
      from: d.pos.slice(),
      t0: S.now,
      dur: 0.5 + d.dist * 0.03,
      hit,
      dmg: def.dmg + (S.round - 1) * 2,
      miss: [rand(-1, 1) > 0 ? 1 : -1, rand(-0.6, 0.6)],
    });
    if (d.vis) SFX.zap();
  }

  function updateBolts() {
    const keep = [];
    for (const b of S.bolts) {
      if (S.now - b.t0 < b.dur) {
        keep.push(b);
        continue;
      }
      if (S.phase !== "play") continue;
      if (b.hit && S.now > S.invulnUntil) hurt(b.dmg, b.from);
      else SFX.whiz();
    }
    S.bolts = keep;
  }

  function hurt(dmg, from) {
    S.hp = Math.max(0, S.hp - dmg);
    S.lastHurt = S.now;
    S.hurtDirs.push({ from, t: S.now });
    el.hurt.classList.remove("pulse");
    void el.hurt.offsetWidth;
    el.hurt.classList.add("pulse");
    S.shake = Math.max(S.shake, 0.6);
    SFX.hurt();
    vib(45);
    if (S.hp <= 0) die();
  }
  function die() {
    S.phase = "dead";
    S.deaths++;
    S.roundStats.deaths++;
    S.deadUntil = S.now + 3;
    S.combo = 0;
    setAim(false);
    S.bolts = [];
    vib([60, 40, 120]);
  }
  function respawn() {
    S.phase = "play";
    S.hp = MAX_HP;
    S.invulnUntil = S.now + 2;
    S.grenades = Math.max(S.grenades, 2);
    // 把最近的無人機往後推，給玩家喘息空間
    S.drones.forEach((d) => {
      d.tdist = Math.max(d.tdist, 7);
      d.nextAtk = Math.max(d.nextAtk, S.now + rand(2, 3.5));
      d.chargeAt = 0;
    });
    banner("重新部署", "2 秒無敵", 1.2);
  }

  function updateNades() {
    const keep = [];
    for (const g of S.nades) {
      const k = (S.now - g.t0) / g.dur;
      if (k < 1) {
        keep.push(g);
        continue;
      }
      const at = g.target;
      boomFx(at, 1.4, true);
      SFX.boom();
      vib([40, 30, 80]);
      S.shake = Math.max(S.shake, 1);
      let n = 0;
      for (const d of S.drones) {
        const dd = Math.hypot(d.pos[0] - at[0], d.pos[1] - at[1], d.pos[2] - at[2]);
        if (dd < 3.4) {
          damageDrone(d, 230 * (1 - dd / 3.4) + 40, true);
          n++;
        }
      }
      if (n >= 2) S.texts.push({ x: S.W / 2, y: S.H * 0.38, t: S.now, txt: `一石${n === 2 ? "二" : "多"}鳥 ×${n}`, c: "#ffb35c", big: true });
    }
    S.nades = keep;
  }

  // ───────────────────────── 投影與繪製 ─────────────────────────
  function cam(P) {
    const { F, U, R } = S.basis;
    return { x: dot(P, R), y: dot(P, U), z: dot(P, F) };
  }
  function project(P) {
    const c = cam(P);
    if (c.z < 0.2) return { ...c, on: false, behind: true };
    const f = S.fpx * S.zoomNow;
    const sx = S.W / 2 + (f * c.x) / c.z + S.shx;
    const sy = S.H / 2 - (f * c.y) / c.z + S.shy;
    return { ...c, sx, sy, s: f / c.z, on: true };
  }

  function drawDrone(d, now) {
    const def = DRONE[d.kind];
    const x = d.sx, y = d.sy, r = d.r;
    const c = ctx;
    const charging = d.chargeAt ? clamp((now - d.chargeAt) / 0.85, 0, 1) : 0;
    const hitFlash = now - (d.flashT || -9) < 0.09;
    c.save();
    c.translate(x, y);
    c.rotate(Math.sin(now * 1.3 + d.phase) * 0.08 + d.vyaw * 0.4);
    // 機臂與旋翼
    c.strokeStyle = "rgba(20,24,22,.95)";
    c.lineWidth = Math.max(1.5, r * 0.12);
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + (i * Math.PI) / 2;
      const ax = Math.cos(a) * r * 1.05, ay = Math.sin(a) * r * 0.62;
      c.beginPath();
      c.moveTo(Math.cos(a) * r * 0.4, Math.sin(a) * r * 0.3);
      c.lineTo(ax, ay);
      c.stroke();
      c.fillStyle = "rgba(205,214,206,.16)";
      c.beginPath();
      c.ellipse(ax, ay - r * 0.08, r * 0.46, r * 0.12, 0, 0, TAU);
      c.fill();
      c.strokeStyle = "rgba(230,214,164,.35)";
      c.lineWidth = Math.max(0.8, r * 0.03);
      c.beginPath();
      const sp = now * 40 + i;
      c.ellipse(ax, ay - r * 0.08, r * 0.46 * Math.abs(Math.cos(sp)), r * 0.05, 0, 0, TAU);
      c.stroke();
      c.strokeStyle = "rgba(20,24,22,.95)";
      c.lineWidth = Math.max(1.5, r * 0.12);
    }
    // 機身（六角形）
    const hx = r * 0.7;
    c.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const px = Math.cos(a) * hx, py = Math.sin(a) * hx * 0.78;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath();
    const g = c.createLinearGradient(0, -hx, 0, hx);
    g.addColorStop(0, hitFlash ? "#fff6dc" : d.kind === "heavy" ? "#4a4d40" : "#3a423c");
    g.addColorStop(1, hitFlash ? "#d9c58f" : "#141917");
    c.fillStyle = g;
    c.fill();
    c.lineWidth = Math.max(1, r * 0.06);
    c.strokeStyle = d.kind === "heavy" ? "#e0a85a" : "#c6b587";
    c.stroke();
    if (d.kind === "heavy") {
      c.strokeStyle = "rgba(224,168,90,.5)";
      c.beginPath();
      c.arc(0, 0, hx * 1.15, Math.PI * 1.1, Math.PI * 1.9);
      c.stroke();
    }
    // 條紋
    c.fillStyle = "rgba(198,181,135,.55)";
    c.fillRect(-hx * 0.55, hx * 0.42, hx * 1.1, Math.max(1, r * 0.05));
    // 鏡頭眼
    const eyeR = r * 0.24 * (1 + charging * 0.25);
    const eyeC = charging ? `rgba(255,${Math.round(90 - charging * 60)},${Math.round(60 - charging * 40)},1)` : d.kind === "scout" ? "#8ff0d6" : "#ffcf6b";
    const glowR = eyeR * (2.2 + charging * 1.6);
    const gl = c.createRadialGradient(0, 0, eyeR * 0.6, 0, 0, glowR);
    gl.addColorStop(0, charging ? "rgba(255,70,50,.55)" : d.kind === "scout" ? "rgba(143,240,214,.4)" : "rgba(255,207,107,.4)");
    gl.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = gl;
    c.beginPath();
    c.arc(0, 0, glowR, 0, TAU);
    c.fill();
    c.fillStyle = eyeC;
    c.beginPath();
    c.arc(0, 0, eyeR, 0, TAU);
    c.fill();
    c.fillStyle = "rgba(255,255,255,.85)";
    c.beginPath();
    c.arc(-eyeR * 0.3, -eyeR * 0.3, eyeR * 0.28, 0, TAU);
    c.fill();
    if (charging) {
      c.strokeStyle = `rgba(255,70,50,${0.35 + charging * 0.6})`;
      c.lineWidth = 2;
      c.beginPath();
      c.arc(0, 0, r * (1.5 - charging * 0.6), 0, TAU);
      c.stroke();
    }
    c.restore();
    // 血條
    if (d.hp < d.max) {
      const w = Math.max(26, r * 1.7), h = 3;
      const bx = x - w / 2, by = y - r * 1.05 - 8;
      ctx.fillStyle = "rgba(10,12,11,.7)";
      ctx.fillRect(bx - 1, by - 1, w + 2, h + 2);
      ctx.fillStyle = d.hp / d.max > 0.4 ? "#e6d6a4" : "#ff8a6a";
      ctx.fillRect(bx, by, w * clamp(d.hp / d.max, 0, 1), h);
    }
  }

  function drawEdgeArrow(c3, charging) {
    const cx = S.W / 2, cy = S.H / 2;
    let ang = Math.atan2(-c3.y, c3.x);
    if (Math.abs(c3.x) < 1e-3 && Math.abs(c3.y) < 1e-3) ang = Math.PI / 2;
    const rx = S.W / 2 - 26, ry = S.H / 2 - 92;
    const px = cx + Math.cos(ang) * rx, py = cy + Math.sin(ang) * ry;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(ang);
    ctx.fillStyle = charging ? "rgba(255,80,60,.95)" : "rgba(230,214,164,.85)";
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(-7, -9);
    ctx.lineTo(-3, 0);
    ctx.lineTo(-7, 9);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function render(now) {
    const c = ctx;
    const dpr = S.dpr;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, cvs.width, cvs.height);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cx = S.W / 2, cy = S.H / 2;

    // 手電筒光束
    if (S.flash) {
      const rr = Math.max(S.W, S.H) * 0.75;
      const g = c.createRadialGradient(cx, cy, Math.min(S.W, S.H) * 0.12, cx, cy, rr);
      g.addColorStop(0, "rgba(255,246,222,0.16)");
      g.addColorStop(0.35, "rgba(255,240,210,0.04)");
      g.addColorStop(0.6, `rgba(5,7,6,${S.torch ? 0.18 : 0.38})`);
      g.addColorStop(1, `rgba(5,7,6,${S.torch ? 0.35 : 0.7})`);
      c.fillStyle = g;
      c.fillRect(0, 0, S.W, S.H);
    }

    // 無人機（遠的先畫）
    const arrows = [];
    for (const d of S.drones) {
      const p = project(d.pos);
      d.z = p.z;
      if (p.on) {
        d.sx = p.sx;
        d.sy = p.sy;
        d.r = DRONE[d.kind].size * p.s;
        d.vis = d.sx > -d.r && d.sx < S.W + d.r && d.sy > -d.r && d.sy < S.H + d.r;
      } else d.vis = false;
      if (!d.vis) arrows.push([p, !!d.chargeAt]);
    }
    S.drones
      .filter((d) => d.vis)
      .sort((a, b) => b.z - a.z)
      .forEach((d) => drawDrone(d, now));

    // 無人機射出的光束
    for (const b of S.bolts) {
      const k = clamp((now - b.t0) / b.dur, 0, 1);
      const p = project(b.from);
      let fx, fy;
      if (p.on) {
        fx = p.sx;
        fy = p.sy;
      } else {
        const a = Math.atan2(-p.y, p.x);
        fx = cx + Math.cos(a) * S.W;
        fy = cy + Math.sin(a) * S.H;
      }
      const tx = b.hit ? cx + (fx - cx) * 0.05 : cx + b.miss[0] * S.W * 0.62;
      const ty = b.hit ? cy + S.H * 0.12 : cy + b.miss[1] * S.H * 0.4;
      const e = Math.pow(k, 1.7);
      const hx = fx + (tx - fx) * e, hy = fy + (ty - fy) * e;
      const tk = Math.max(0, e - 0.18);
      const sx = fx + (tx - fx) * tk, sy = fy + (ty - fy) * tk;
      const w = 2 + e * 9;
      c.lineCap = "round";
      c.strokeStyle = "rgba(255,60,40,.55)";
      c.lineWidth = w * 2.2;
      c.beginPath();
      c.moveTo(sx, sy);
      c.lineTo(hx, hy);
      c.stroke();
      c.strokeStyle = "rgba(255,230,220,.95)";
      c.lineWidth = w * 0.6;
      c.stroke();
    }

    // 手榴彈
    for (const g of S.nades) {
      const k = clamp((now - g.t0) / g.dur, 0, 1);
      const base = lerp3(g.start, g.target, k);
      const P = add(base, [0, 0, Math.sin(k * Math.PI) * 1.6]);
      const p = project(P);
      if (!p.on) continue;
      const r = Math.max(3, 0.07 * p.s);
      c.save();
      c.translate(p.sx, p.sy);
      c.rotate(g.spin + k * 9);
      c.fillStyle = "#3d4536";
      c.strokeStyle = "#c6b587";
      c.lineWidth = 1;
      c.beginPath();
      c.ellipse(0, 0, r, r * 1.15, 0, 0, TAU);
      c.fill();
      c.stroke();
      c.fillStyle = Math.floor(now * 10) % 2 ? "#ff5a3c" : "#ffd27a";
      c.beginPath();
      c.arc(0, -r * 0.9, Math.max(1.5, r * 0.25), 0, TAU);
      c.fill();
      c.restore();
    }

    // 特效
    const keepFx = [];
    for (const f of S.fx) {
      const k = (now - f.t0) / f.dur;
      if (k >= 1) continue;
      keepFx.push(f);
      if (f.kind === "boom") {
        const p = project(f.pos);
        if (!p.on) continue;
        const R = f.size * p.s * (0.4 + k * 1.1);
        const g = c.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, R);
        g.addColorStop(0, `rgba(255,250,230,${1 - k})`);
        g.addColorStop(0.3, `rgba(255,190,90,${0.9 * (1 - k)})`);
        g.addColorStop(0.7, `rgba(220,90,40,${0.5 * (1 - k)})`);
        g.addColorStop(1, "rgba(60,50,40,0)");
        c.fillStyle = g;
        c.beginPath();
        c.arc(p.sx, p.sy, R, 0, TAU);
        c.fill();
        if (f.grenade) {
          c.strokeStyle = `rgba(255,230,190,${0.6 * (1 - k)})`;
          c.lineWidth = 3 * (1 - k) + 1;
          c.beginPath();
          c.arc(p.sx, p.sy, R * 1.5, 0, TAU);
          c.stroke();
        }
      } else if (f.kind === "spark") {
        const t = now - f.t0;
        const P = add(add(f.pos, f.vel, t), [0, 0, -4.9 * t * t]);
        const p = project(P);
        const p2 = project(add(P, f.vel, -0.03));
        if (!p.on || !p2.on) continue;
        c.strokeStyle = f.c;
        c.globalAlpha = 1 - k;
        c.lineWidth = f.w;
        c.beginPath();
        c.moveTo(p2.sx, p2.sy);
        c.lineTo(p.sx, p.sy);
        c.stroke();
        c.globalAlpha = 1;
      }
    }
    S.fx = keepFx;

    // 畫面外的無人機方向箭頭
    if (S.phase === "play" || S.phase === "countdown" || S.phase === "dead") arrows.forEach(([p, ch]) => drawEdgeArrow(p, ch));

    // 受擊方向
    S.hurtDirs = S.hurtDirs.filter((h) => now - h.t < 1.1);
    for (const h of S.hurtDirs) {
      const p = cam(h.from);
      const a = Math.atan2(-p.y, p.x);
      const k = (now - h.t) / 1.1;
      const R = Math.min(S.W, S.H) * 0.36;
      c.strokeStyle = `rgba(255,60,40,${0.85 * (1 - k)})`;
      c.lineWidth = 7;
      c.lineCap = "round";
      c.beginPath();
      c.arc(cx, cy, R, a - 0.32, a + 0.32);
      c.stroke();
    }

    // 命中標記
    const hk = (now - S.hitMark.t) / (S.hitMark.kill ? 0.32 : 0.16);
    if (hk < 1) {
      const s = S.hitMark.kill ? 15 : 10;
      c.strokeStyle = S.hitMark.kill ? `rgba(255,96,64,${1 - hk})` : `rgba(255,255,255,${1 - hk})`;
      c.lineWidth = S.hitMark.kill ? 3 : 2;
      c.lineCap = "round";
      for (let i = 0; i < 4; i++) {
        const a = Math.PI / 4 + (i * Math.PI) / 2;
        c.beginPath();
        c.moveTo(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6);
        c.lineTo(cx + Math.cos(a) * (6 + s), cy + Math.sin(a) * (6 + s));
        c.stroke();
      }
    }

    // 浮動文字
    S.texts = S.texts.filter((t) => now - t.t < 1);
    c.textAlign = "center";
    for (const t of S.texts) {
      const k = (now - t.t) / 1;
      c.globalAlpha = 1 - k * k;
      c.font = `700 ${t.big ? 20 : 13}px ui-monospace, Menlo, monospace`;
      c.fillStyle = t.c;
      c.lineWidth = 3;
      c.strokeStyle = "rgba(0,0,0,.6)";
      c.strokeText(t.txt, t.x, t.y - k * 34);
      c.fillText(t.txt, t.x, t.y - k * 34);
      c.globalAlpha = 1;
    }

    // 陣亡畫面
    if (S.phase === "dead") {
      c.fillStyle = "rgba(40,6,4,.45)";
      c.fillRect(0, 0, S.W, S.H);
    }
  }

  // ───────────────────────── HUD ─────────────────────────
  const fmt = (t) => {
    const s = Math.max(0, Math.ceil(t));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };
  let lastHud = "";
  function hud() {
    const hp = Math.round(S.hp);
    S.hpLag = S.hpLag == null ? hp : S.hpLag + (hp - S.hpLag) * 0.06;
    const key = [hp, Math.ceil(S.time), S.score, S.kills, S.grenades, S.round, S.phase].join("|");
    const lagW = `${clamp(S.hpLag, 0, 100).toFixed(0)}%`;
    if (el.hplag.style.width !== lagW) el.hplag.style.width = lagW;
    if (key === lastHud) return;
    lastHud = key;
    el.hpv.textContent = hp;
    el.hpbar.style.width = `${clamp(hp, 0, 100)}%`;
    root.classList.toggle("low-hp", hp <= 30 && (S.phase === "play" || S.phase === "dead"));
    el.clock.textContent = fmt(S.time);
    el.clock.classList.toggle("warn", S.time <= 10 && S.phase === "play");
    el.roundl.textContent = `ROUND ${String(S.round).padStart(2, "0")}`;
    el.score.textContent = S.score;
    el.kills.textContent = `擊落 ${S.kills}`;
    el.nadec.textContent = S.grenades;
    el.nade.classList.toggle("empty", S.grenades <= 0);
  }
  let bannerT = 0;
  function banner(big, small, secs) {
    el.banner.innerHTML = `<b>${big}</b>${small ? `<small>${small}</small>` : ""}`;
    el.banner.classList.add("show");
    clearTimeout(bannerT);
    bannerT = setTimeout(() => el.banner.classList.remove("show"), secs * 1000);
  }
  let hintT = 0;
  function hint(txt, secs) {
    el.hint.textContent = txt;
    el.hint.classList.add("show");
    clearTimeout(hintT);
    hintT = setTimeout(() => el.hint.classList.remove("show"), secs * 1000);
  }
  let comboT = 0;
  function showCombo(n) {
    el.combo.innerHTML = `<b>×${n}</b><small>連續擊落</small>`;
    el.combo.classList.remove("show");
    void el.combo.offsetWidth;
    el.combo.classList.add("show");
    clearTimeout(comboT);
    comboT = setTimeout(() => el.combo.classList.remove("show"), 1400);
  }

  function applyVideoTransform(z, x, y) {
    const FA = (window.__FA = window.__FA || {});
    FA.vfx = { z, x, y };
    if (cvs) cvs.style.transform = x || y ? `translate(${(x * 0.6).toFixed(1)}px,${(y * 0.6).toFixed(1)}px)` : "";
    // 第一人稱畫面在跑時，由 3D 迴圈統一寫入背景位移，避免兩邊互搶造成抖動
    if (performance.now() - (FA.fpsAt || 0) < 250) return;
    const v = document.querySelector("video.camera-feed");
    const room = document.querySelector(".simulated-room");
    const tf = z === 1 && !x && !y ? "" : `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${z.toFixed(3)})`;
    if (v) v.style.transform = tf;
    if (room) room.style.transform = tf;
  }

  // ───────────────────────── 主迴圈 ─────────────────────────
  let last = 0;
  function loop(ts) {
    S.raf = 0;
    if (!S.active) return;
    S.raf = requestAnimationFrame(loop);
    const t = ts / 1000;
    const dt = Math.min(0.1, last ? t - last : 0.016);
    last = t;
    const paused = S.phase === "paused";
    if (!paused) S.now += dt;
    const now = S.now;

    // 視角
    const tb = targetBasis();
    const k = 1 - Math.exp(-dt * (ori.has ? 30 : 22));
    S.basis = {
      F: norm(lerp3(S.basis.F, tb.F, k)),
      U: norm(lerp3(S.basis.U, tb.U, k)),
      R: norm(lerp3(S.basis.R, tb.R, k)),
    };

    // 換到刀時取消瞄準；武器切換時更新倍率
    const w = curWeapon();
    if (S.aim && (w.melee || wInfo(w.id).melee)) setAim(false);
    if (S.aim && wInfo(w.id).zoom !== S.aimZoom) setAim(true);
    if (S.aim) document.body.classList.toggle("fa-scoped", !!wInfo(w.id).scope);
    el.aim.classList.toggle("off", !!(w.melee || wInfo(w.id).melee));
    const tz = S.aim ? S.aimZoom : 1;
    S.zoomNow += (tz - S.zoomNow) * Math.min(1, dt * 12);
    if (Math.abs(S.zoomNow - tz) < 0.002) S.zoomNow = tz;

    // 震動
    S.shake = Math.max(0, S.shake - dt * 2.2);
    S.shx = S.shake ? rand(-1, 1) * S.shake * 9 : 0;
    S.shy = S.shake ? rand(-1, 1) * S.shake * 9 : 0;
    applyVideoTransform(S.zoomNow, S.shx, S.shy);

    if (!paused) {
      if (S.phase === "countdown") {
        const left = S.countUntil - now;
        const n = Math.ceil(left);
        if (left <= 0) {
          S.phase = "play";
          banner("開始！", "擊落所有訓練無人機", 1);
          SFX.beep(true);
        } else if (n !== S.countShown && n <= 3) {
          S.countShown = n;
          banner(String(n), `ROUND ${String(S.round).padStart(2, "0")}`, 0.9);
          SFX.beep(false);
        }
      }
      if (S.phase === "play" || S.phase === "dead") {
        S.time -= dt;
        if (S.time <= 0) {
          S.time = 0;
          endRound();
        }
      }
      if (S.phase === "dead" && now >= S.deadUntil) respawn();
      if (S.phase === "play") {
        const alive = S.drones.length;
        const maxAlive = Math.min(7, 2 + S.round);
        if (now >= S.nextSpawn && alive < maxAlive) {
          spawnDrone();
          S.nextSpawn = now + rand(1.4, 3) / (1 + (S.round - 1) * 0.2);
        }
        // 回血
        if (now - S.lastHurt > 4 && S.hp < MAX_HP) S.hp = Math.min(MAX_HP, S.hp + dt * 9);
      }
      updateDrones(dt);
      updateBolts();
      updateNades();
    }

    render(now);
    hud();
    root.classList.toggle("dead", S.phase === "dead");
    if (S.phase === "dead") {
      const left = Math.max(0, Math.ceil(S.deadUntil - now));
      const txt = `<b>你被擊中倒地</b><small>${left} 秒後重新部署</small>`;
      if (el.banner.dataset.dead !== txt) {
        el.banner.dataset.dead = txt;
        el.banner.innerHTML = txt;
        el.banner.classList.add("show");
      }
    } else if (el.banner.dataset.dead) {
      el.banner.dataset.dead = "";
    }
  }

  // 網址加 ?fps 可以顯示每秒畫面數，方便檢查流暢度
  if (/[?&]fps\b/.test(location.search)) {
    const m = document.createElement("div");
    m.id = "fa-fps";
    const add = () => document.body.appendChild(m);
    document.body ? add() : document.addEventListener("DOMContentLoaded", add);
    let n = 0, t0 = performance.now(), worst = 0, prev = t0;
    const tick = (t) => {
      n++;
      worst = Math.max(worst, t - prev);
      prev = t;
      if (t - t0 >= 1000) {
        m.textContent = `${Math.round((n * 1000) / (t - t0))} FPS · 最慢 ${Math.round(worst)}ms`;
        n = 0;
        t0 = t;
        worst = 0;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  window.FA_COMBAT = {
    open,
    close,
    toggle: () => (S.active ? close() : open()),
    get state() {
      return S;
    },
    _debug: { spawnDrone, hurt, project },
  };
})();

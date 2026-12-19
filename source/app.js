import { a as f, j as e, R as dt, c as qt } from "./react-vendor-Bx4J_JDT.js";
import {
  u as mt,
  a as qe,
  C as ut,
  P as It,
  E as Gt,
  L as Pe,
  O as Vt,
  b as Qe,
} from "./react-three-vendor-OocTnHkg.js";
import {
  aa as Se,
  aS as Ot,
  a9 as le,
  v as Ke,
  aT as Bt,
  C as ht,
  D as Ne,
  z as pt,
  V as B,
  Q as Ce,
  aU as $t,
  aV as Me,
  H as Wt,
  aW as Ye,
  aD as Ve,
  aX as Ht,
  ac as Ze,
  X as Oe,
  a6 as _t,
  aY as Ut,
  M as Qt,
  aZ as Kt,
  a_ as Xt,
  a as Yt,
} from "./three-vendor-B18kKY3z.js";
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const r of document.querySelectorAll('link[rel="modulepreload"]')) n(r);
  new MutationObserver((r) => {
    for (const o of r)
      if (o.type === "childList")
        for (const l of o.addedNodes)
          l.tagName === "LINK" && l.rel === "modulepreload" && n(l);
  }).observe(document, { childList: !0, subtree: !0 });
  function a(r) {
    const o = {};
    return (
      r.integrity && (o.integrity = r.integrity),
      r.referrerPolicy && (o.referrerPolicy = r.referrerPolicy),
      r.crossOrigin === "use-credentials"
        ? (o.credentials = "include")
        : r.crossOrigin === "anonymous"
          ? (o.credentials = "omit")
          : (o.credentials = "same-origin"),
      o
    );
  }
  function n(r) {
    if (r.ep) return;
    r.ep = !0;
    const o = a(r);
    fetch(r.href, o);
  }
})();
const Zt = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  ft = (...s) =>
    s
      .filter((t, a, n) => !!t && t.trim() !== "" && n.indexOf(t) === a)
      .join(" ")
      .trim();
var Jt = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const es = f.forwardRef(
  (
    {
      color: s = "currentColor",
      size: t = 24,
      strokeWidth: a = 2,
      absoluteStrokeWidth: n,
      className: r = "",
      children: o,
      iconNode: l,
      ...i
    },
    u,
  ) =>
    f.createElement(
      "svg",
      {
        ref: u,
        ...Jt,
        width: t,
        height: t,
        stroke: s,
        strokeWidth: n ? (Number(a) * 24) / Number(t) : a,
        className: ft("lucide", r),
        ...i,
      },
      [
        ...l.map(([y, d]) => f.createElement(y, d)),
        ...(Array.isArray(o) ? o : [o]),
      ],
    ),
);
const Y = (s, t) => {
  const a = f.forwardRef(({ className: n, ...r }, o) =>
    f.createElement(es, {
      ref: o,
      iconNode: t,
      className: ft(`lucide-${Zt(s)}`, n),
      ...r,
    }),
  );
  return ((a.displayName = `${s}`), a);
};
const ts = Y("Aperture", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m14.31 8 5.74 9.94", key: "1y6ab4" }],
  ["path", { d: "M9.69 8h11.48", key: "1wxppr" }],
  ["path", { d: "m7.38 12 5.74-9.94", key: "1grp0k" }],
  ["path", { d: "M9.69 16 3.95 6.06", key: "libnyf" }],
  ["path", { d: "M14.31 16H2.83", key: "x5fava" }],
  ["path", { d: "m16.62 12-5.74 9.94", key: "1vwawt" }],
]);
const ss = Y("Camera", [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg",
    },
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }],
]);
const as = Y("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const rs = Y("ChevronDown", [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]);
const ns = Y("ChevronLeft", [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]);
const os = Y("ChevronRight", [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]);
const is = Y("ChevronUp", [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]);
const xt = Y("Crosshair", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "22", x2: "18", y1: "12", y2: "12", key: "l9bcsi" }],
  ["line", { x1: "6", x2: "2", y1: "12", y2: "12", key: "13hhkx" }],
  ["line", { x1: "12", x2: "12", y1: "6", y2: "2", key: "10w3f3" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "18", key: "15g9kq" }],
]);
const ls = Y("Eye", [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0",
    },
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
]);
const cs = Y("Maximize2", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }],
]);
const ds = Y("Move3d", [
  ["path", { d: "M5 3v16h16", key: "1mqmf9" }],
  ["path", { d: "m5 19 6-6", key: "jh6hbb" }],
  ["path", { d: "m2 6 3-3 3 3", key: "tkyvxa" }],
  ["path", { d: "m18 16 3 3-3 3", key: "1d4glt" }],
]);
const ms = Y("RefreshCw", [
  [
    "path",
    { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" },
  ],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  [
    "path",
    { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" },
  ],
  ["path", { d: "M8 16H3v5", key: "1cv678" }],
]);
const us = Y("Rotate3d", [
  [
    "path",
    {
      d: "M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2",
      key: "10n0gc",
    },
  ],
  ["path", { d: "m15.194 13.707 3.814 1.86-1.86 3.814", key: "16shm9" }],
  [
    "path",
    {
      d: "M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4",
      key: "1lxi77",
    },
  ],
]);
const hs = Y("ScanEye", [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }],
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  [
    "path",
    {
      d: "M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0",
      key: "11ak4c",
    },
  ],
]);
const ps = Y("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y",
    },
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
]);
const fs = Y("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx",
    },
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }],
]);
const xs = Y("Sword", [
  ["polyline", { points: "14.5 17.5 3 6 3 3 6 3 17.5 14.5", key: "1hfsw2" }],
  ["line", { x1: "13", x2: "19", y1: "19", y2: "13", key: "1vrmhu" }],
  ["line", { x1: "16", x2: "20", y1: "16", y2: "20", key: "1bron3" }],
  ["line", { x1: "19", x2: "21", y1: "21", y2: "19", key: "13pww6" }],
]);
const Ue = Y("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ]),
  Je = 0.0044,
  re = [
    {
      id: "m4a1",
      fpsLength: 2.1,
      hands: [
        {
          position: [-48, -80, 0],
          rotation: [0, 0, -0.25],
          r: 15,
          pose: { index: [0.55, 0.85, 0.45] },
          arm: [-0.8, -0.5, 0.3],
        },
        {
          position: [205, 0, 0],
          rotation: [0, 0, Math.PI / 2],
          r: 25,
          arm: [-0.8, 0.45, 0.45],
          armLength: 1.8,
          mirror: !0,
        },
      ],
      vextent: [-232, 75],
      extent: [-355, 522],
      name: "M4A1",
      type: "突擊步槍",
      kind: "rifle",
      action: "ar",
      caliber: "5.56×45 mm NATO",
      capacity: 30,
      rpm: 800,
      modes: ["auto", "semi"],
      length: "838 mm",
      barrel: '368 mm (14.5")',
      weight: "3.0 kg",
      rarityTone: "gold",
      accent: "#91a89a",
      scale: Je,
      center: [70, -30],
      muzzle: [520, 0],
      eject: [-5, 6, 16],
      ejectVel: [-0.25, 1.15, 1.25],
      boltTravel: 32,
      handleTravel: 72,
      magAxis: [0.18, -1],
      reload: { tactical: 2.1, empty: 2.75 },
      recoil: { kick: 0.075, rise: 0.05, roll: 0.012, yaw: 0.012 },
      flash: {
        length: 0.9,
        width: 0.3,
        star: 0.44,
        intensity: 9,
        color: "#ffb35c",
        sparks: 5,
      },
      shell: { length: 0.2, radius: 0.019 },
      sound: { volume: 0.8 },
    },
    {
      id: "akm",
      fpsLength: 2.2,
      hands: [
        {
          position: [-86, -84, 0],
          rotation: [0, 0, -0.21],
          r: 15,
          pose: { index: [0.55, 0.85, 0.45] },
          arm: [-0.8, -0.5, 0.3],
        },
        {
          position: [232, -14, 0],
          rotation: [0, 0, Math.PI / 2],
          r: 24,
          arm: [-0.8, 0.45, 0.45],
          armLength: 1.8,
          mirror: !0,
        },
      ],
      vextent: [-282, 55],
      extent: [-455, 580],
      name: "AKM",
      type: "突擊步槍",
      kind: "ak",
      action: "ak",
      caliber: "7.62×39 mm",
      capacity: 30,
      rpm: 600,
      modes: ["auto", "semi"],
      length: "880 mm",
      barrel: '415 mm (16.3")',
      weight: "3.1 kg",
      rarityTone: "red",
      accent: "#bd9c70",
      scale: Je,
      center: [55, -40],
      muzzle: [578, 0],
      eject: [10, 8, 18],
      ejectVel: [0.55, 1, 1.45],
      boltTravel: 0,
      handleTravel: 118,
      magAxis: [0.3, -1],
      reload: { tactical: 2.3, empty: 2.95 },
      recoil: { kick: 0.095, rise: 0.07, roll: 0.02, yaw: 0.02 },
      flash: {
        length: 1.13,
        width: 0.38,
        star: 0.55,
        intensity: 12,
        color: "#ff9b45",
        sparks: 8,
      },
      shell: { length: 0.17, radius: 0.022 },
      sound: { volume: 0.82 },
    },
    {
      id: "g18",
      fpsLength: 0.95,
      hands: [
        {
          position: [-76, -58, 0],
          rotation: [0, 0, -0.3],
          r: 15,
          pose: { index: [0.55, 0.85, 0.45] },
          arm: [-0.8, -0.5, 0.3],
        },
        {
          position: [-72, -70, -10],
          rotation: [0, 0, -0.3],
          r: 18,
          arm: [-0.8, -0.5, 0.3],
          mirror: !0,
        },
      ],
      fit: 0.62,
      vextent: [-245, 35],
      extent: [-115, 96],
      name: "Glock 18",
      type: "全自動手槍",
      kind: "pistol",
      action: "pistol",
      caliber: "9×19 mm Parabellum",
      capacity: 33,
      rpm: 1200,
      modes: ["auto", "semi"],
      length: "186 mm",
      barrel: '114 mm (4.5")',
      weight: "0.62 kg",
      rarityTone: "gold",
      accent: "#c7ba90",
      scale: 0.0088,
      center: [0, -55],
      muzzle: [96, 14],
      eject: [10, 26, 12],
      ejectVel: [-0.2, 1.35, 1.05],
      boltTravel: 42,
      magAxis: [-0.277, -1],
      reload: { tactical: 1.45, empty: 1.65 },
      recoil: { kick: 0.05, rise: 0.11, roll: 0.02, yaw: 0.015 },
      flash: {
        length: 0.52,
        width: 0.23,
        star: 0.34,
        intensity: 7,
        color: "#ffc25c",
        sparks: 4,
      },
      shell: { length: 0.17, radius: 0.044 },
      sound: { volume: 0.72 },
    },
    {
      id: "awm",
      fpsLength: 2.6,
      hands: [
        {
          position: [-196, -80, 0],
          rotation: [0, 0, -0.15],
          r: 19,
          pose: { index: [0.55, 0.85, 0.45] },
          arm: [-0.8, -0.5, 0.3],
        },
        {
          position: [270, -38, 0],
          rotation: [0, 0, Math.PI / 2],
          r: 27,
          arm: [-0.8, 0.45, 0.45],
          armLength: 1.8,
          mirror: !0,
        },
      ],
      vextent: [-172, 96],
      extent: [-412, 836],
      name: "AWM",
      type: "栓動狙擊步槍",
      kind: "sniper",
      action: "bolt",
      caliber: ".338 Lapua Magnum",
      capacity: 5,
      rpm: 0,
      modes: ["bolt"],
      length: "1230 mm",
      barrel: '686 mm (27")',
      weight: "6.9 kg",
      rarityTone: "red",
      accent: "#9bada5",
      scale: 0.0034,
      center: [120, 0],
      muzzle: [835, 0],
      eject: [-60, 8, 22],
      ejectVel: [-0.1, 0.9, 1.2],
      boltTravel: 112,
      magAxis: [0, -1],
      reload: { tactical: 2.9, empty: 2.9 },
      cycle: 1.05,
      recoil: { kick: 0.17, rise: 0.12, roll: 0.03, yaw: 0.02 },
      flash: {
        length: 0.8,
        width: 0.57,
        star: 0.81,
        intensity: 16,
        color: "#ffc36d",
        sparks: 10,
        brake: !0,
      },
      shell: { length: 0.3, radius: 0.026 },
      sound: { volume: 0.92, reverbMix: 0.16 },
    },
    {
      id: "deagle",
      fpsLength: 1.1,
      hands: [
        {
          position: [-88, -66, 0],
          rotation: [0, 0, -0.3],
          r: 16,
          pose: { index: [0.55, 0.85, 0.45] },
          arm: [-0.8, -0.5, 0.3],
        },
        {
          position: [-84, -78, -10],
          rotation: [0, 0, -0.3],
          r: 19,
          arm: [-0.8, -0.5, 0.3],
          mirror: !0,
        },
      ],
      fit: 0.66,
      vextent: [-148, 50],
      extent: [-122, 170],
      name: "Desert Eagle",
      type: ".50 AE 重型手槍",
      kind: "deagle",
      action: "deagle",
      caliber: ".50 Action Express",
      capacity: 7,
      rpm: 0,
      modes: ["semi"],
      length: "273 mm",
      barrel: '152 mm (6")',
      weight: "2.0 kg",
      rarityTone: "red",
      accent: "#d1ac74",
      scale: 0.0068,
      center: [25, -50],
      muzzle: [168, 17],
      eject: [-10, 26, 16],
      ejectVel: [-0.15, 1.45, 1.1],
      boltTravel: 38,
      magAxis: [-0.3, -1],
      reload: { tactical: 1.75, empty: 1.95 },
      cooldown: 0.28,
      recoil: { kick: 0.08, rise: 0.26, roll: 0.035, yaw: 0.02 },
      flash: {
        length: 0.72,
        width: 0.46,
        star: 0.6,
        intensity: 14,
        color: "#ffa94d",
        sparks: 9,
      },
      shell: { length: 0.22, radius: 0.06 },
      sound: { volume: 0.9 },
    },
    {
      id: "m7",
      fpsLength: 2.2,
      hands: [
        {
          position: [-48, -80, 0],
          rotation: [0, 0, -0.25],
          r: 15,
          pose: { index: [0.55, 0.85, 0.45] },
          arm: [-0.8, -0.5, 0.3],
        },
        {
          position: [255, -3, 0],
          rotation: [0, 0, Math.PI / 2],
          r: 29,
          arm: [-0.8, 0.45, 0.45],
          armLength: 1.8,
          mirror: !0,
        },
      ],
      vextent: [-205, 72],
      extent: [-390, 603],
      name: "M7",
      type: "戰鬥步槍 · 抑制器",
      kind: "battle",
      action: "ar",
      caliber: "6.8×51 mm",
      capacity: 20,
      rpm: 750,
      modes: ["auto", "semi"],
      length: "≈ 915 mm (含抑制器)",
      barrel: '330 mm (13")',
      weight: "3.8 kg",
      rarityTone: "gold",
      accent: "#b8a67c",
      scale: 0.0041,
      center: [100, -30],
      muzzle: [600, 0],
      eject: [-5, 6, 17],
      ejectVel: [-0.2, 1.15, 1.35],
      boltTravel: 36,
      handleTravel: 80,
      magAxis: [0.12, -1],
      reload: { tactical: 2.25, empty: 2.85 },
      suppressed: !0,
      recoil: { kick: 0.1, rise: 0.075, roll: 0.016, yaw: 0.015 },
      flash: {
        length: 0.17,
        width: 0.14,
        star: 0.13,
        intensity: 2.5,
        color: "#ffb86a",
        sparks: 0,
      },
      shell: { length: 0.22, radius: 0.021 },
      sound: { volume: 0.6, lowpass: 2600, reverbMix: 0.05 },
    },
    {
      id: "minigun",
      fpsLength: 1.95,
      hands: [
        {
          position: [-198, -94, 0],
          rotation: [0, 0, 0.1],
          r: 18,
          pose: { index: [0.55, 0.85, 0.45] },
          arm: [-0.8, -0.5, 0.3],
        },
        {
          position: [-125, 92, 0],
          rotation: [0, 0, -Math.PI / 2],
          spin: 0,
          r: 14,
          arm: [0.25, -0.45, 0.85],
        },
      ],
      fit: 0.86,
      vextent: [-300, 120],
      extent: [-300, 560],
      name: "M134 加特林",
      type: "六管轉輪機槍",
      kind: "rotary",
      action: "rotary",
      caliber: "7.62×51 mm NATO",
      capacity: 500,
      rpm: 3e3,
      modes: ["auto"],
      length: "801 mm",
      barrel: "559 mm ×6",
      weight: "18.8 kg (不含彈藥)",
      rarityTone: "red",
      accent: "#c99a5c",
      scale: 0.0036,
      muzzle: [545, 0],
      eject: [-40, -50, 40],
      ejectVel: [-0.3, -0.5, 1.6],
      boltTravel: 0,
      spinUp: 0.42,
      magAxis: [0, -1],
      reload: { tactical: 3.2, empty: 3.2 },
      recoil: { kick: 0.022, rise: 0.007, roll: 0.006, yaw: 0.008 },
      flash: {
        length: 1.1,
        width: 0.42,
        star: 0.55,
        intensity: 20,
        color: "#ffb052",
        sparks: 4,
      },
      shell: { length: 0.19, radius: 0.022 },
      sound: { volume: 0.42, clipDuration: 0.16, reverbMix: 0.05 },
    },
    {
      id: "folder",
      fpsLength: 0.85,
      hands: [
        {
          position: [-62, 0, 0],
          rotation: [0, 0, -Math.PI / 2],
          spin: Math.PI / 2,
          r: 13,
          arm: [0.7, -0.55, 0.45],
        },
      ],
      fit: 0.85,
      vextent: [-16, 16],
      extent: [-128, 99],
      name: "戰術折刀",
      type: "折疊刀 · 近戰",
      kind: "knife",
      action: "folder",
      caliber: "95 mm 刃長",
      capacity: 0,
      rpm: 0,
      modes: ["melee"],
      length: "220 mm (展開)",
      barrel: "—",
      weight: "0.14 kg",
      rarityTone: "gold",
      accent: "#b9c6c2",
      scale: 0.0105,
      center: [0, 0],
      cooldown: 0.42,
      swing: { duration: 0.42, color: "#d8f5eb" },
      sound: { volume: 0.7 },
    },
    {
      id: "combat-knife",
      fpsLength: 0.95,
      hands: [
        {
          position: [-64, 0, 0],
          rotation: [0, 0, -Math.PI / 2],
          spin: Math.PI / 2,
          r: 15,
          arm: [0.7, -0.55, 0.45],
        },
      ],
      fit: 0.85,
      vextent: [-36, 36],
      extent: [-132, 178],
      name: "軍用直刀",
      type: "直刀 · 近戰",
      kind: "saber",
      action: "fixed",
      caliber: "178 mm 刃長",
      capacity: 0,
      rpm: 0,
      modes: ["melee"],
      length: "305 mm",
      barrel: "—",
      weight: "0.32 kg",
      rarityTone: "red",
      accent: "#9caea2",
      scale: 0.0078,
      center: [20, 0],
      cooldown: 0.55,
      swing: { duration: 0.55, color: "#c9e4db" },
      sound: { volume: 0.75 },
    },
  ].map((s) => ({
    ...s,
    center: [
      (s.extent[0] + s.extent[1]) / 2,
      (s.vextent[0] + s.vextent[1]) / 2,
    ],
    melee: s.action === "folder" || s.action === "fixed",
    viewLength: (s.extent[1] - s.extent[0]) * s.scale,
    viewHeight: (s.vextent[1] - s.vextent[0]) * s.scale,
    iconPath: `./icons/weapons/${s.id}.png`,
  })),
  ys = { auto: "全自動", semi: "半自動", bolt: "栓動", melee: "近戰" },
  gs = "m4a1";
function yt(s) {
  return re.find((t) => t.id === s) ?? re[0];
}
let Re = null;
function ce() {
  if (Re) return Re;
  const s = (a, n, r, o = {}) =>
      new le({ color: a, metalness: n, roughness: r, ...o }),
    t = (a, n, r, o = {}) =>
      new Ke({ color: a, metalness: n, roughness: r, ...o });
  return (
    (Re = {
      anodized: s("#2b2e2e", 0.55, 0.42),
      phosphate: s("#33352f", 0.62, 0.55),
      blued: t("#26282c", 0.82, 0.34, {
        clearcoat: 0.25,
        clearcoatRoughness: 0.4,
      }),
      steel: t("#9aa0a2", 0.95, 0.22, { clearcoat: 0.3 }),
      steelDark: s("#4c5052", 0.9, 0.32),
      stainless: t("#6c6f70", 0.9, 0.36, {
        clearcoat: 0.3,
        clearcoatRoughness: 0.35,
      }),
      polymer: s("#1d1f1f", 0.05, 0.72),
      polymerTex: s("#232625", 0.05, 0.86),
      rubber: s("#151616", 0, 0.92),
      fde: s("#9b8564", 0.12, 0.7),
      fdeDark: s("#7b6a50", 0.12, 0.74),
      wood: t("#6e3d1f", 0.05, 0.46, {
        clearcoat: 0.45,
        clearcoatRoughness: 0.35,
      }),
      woodDark: t("#4f2a14", 0.05, 0.5, { clearcoat: 0.35 }),
      bakelite: t("#6b2c18", 0.05, 0.42, { clearcoat: 0.5 }),
      odGreen: s("#4b5638", 0.06, 0.8),
      brass: t("#c9a24a", 0.95, 0.28, { clearcoat: 0.4 }),
      interior: s("#0b0c0c", 0.2, 0.9),
      hole: new Se({ color: "#050505" }),
      glass: t("#1a3a46", 0.2, 0.05, {
        clearcoat: 1,
        emissive: "#0d2a33",
        emissiveIntensity: 0.35,
        envMapIntensity: 2,
      }),
      redDot: new Se({ color: "#ff3b2f", toneMapped: !1 }),
      blade: t("#b9c1c2", 1, 0.2, { clearcoat: 0.6, clearcoatRoughness: 0.15 }),
      bladeCoat: s("#26292a", 0.6, 0.5),
      g10: s("#2b322b", 0.05, 0.85),
      leather: s("#5d3b22", 0, 0.78),
      leatherDark: s("#3a2416", 0, 0.85),
    }),
    Re
  );
}
const et = (s) => {
  const t = new Bt();
  return (
    s.forEach(([a, n], r) => (r ? t.lineTo(a, n) : t.moveTo(a, n))),
    t.closePath(),
    t
  );
};
function E({
  pts: s,
  holes: t,
  depth: a,
  z: n = 0,
  bevel: r = 1.2,
  mat: o,
  position: l,
  rotation: i,
}) {
  const u = f.useMemo(() => {
    const y = et(s);
    t?.forEach((b) => y.holes.push(et(b)));
    const d = new Ot(y, {
      depth: a,
      bevelEnabled: r > 0,
      bevelThickness: r,
      bevelSize: r,
      bevelSegments: 2,
      curveSegments: 6,
    });
    return (d.translate(0, 0, -a / 2 + n), d.computeVertexNormals(), d);
  }, [JSON.stringify(s), JSON.stringify(t), a, n, r]);
  return e.jsx("mesh", {
    geometry: u,
    material: o,
    position: l,
    rotation: i,
    castShadow: !0,
    receiveShadow: !0,
  });
}
function A({
  x0: s,
  x1: t,
  y: a = 0,
  z: n = 0,
  r,
  r1: o,
  seg: l = 24,
  mat: i,
}) {
  const u = Math.abs(t - s);
  return e.jsx("mesh", {
    position: [(s + t) / 2, a, n],
    rotation: [0, 0, -Math.PI / 2],
    material: i,
    castShadow: !0,
    receiveShadow: !0,
    children: e.jsx("cylinderGeometry", { args: [o ?? r, r, u, l] }),
  });
}
function j({ p: s, s: t, mat: a, r: n }) {
  return e.jsx("mesh", {
    position: s,
    rotation: n,
    material: a,
    castShadow: !0,
    receiveShadow: !0,
    children: e.jsx("boxGeometry", { args: t }),
  });
}
function Xe({ x0: s, x1: t, y: a, width: n = 21, mat: r }) {
  const o = ce(),
    l = [];
  for (let i = s + 4; i < t - 3; i += 10) l.push(i);
  return e.jsxs("group", {
    children: [
      e.jsx(j, {
        p: [(s + t) / 2, a + 2.5, 0],
        s: [t - s, 5, n * 0.7],
        mat: r,
      }),
      l.map((i) =>
        e.jsx(j, { p: [i, a + 7, 0], s: [5.2, 4, n], mat: r ?? o.anodized }, i),
      ),
    ],
  });
}
function gt({ x: s = 0, y: t = 0, scale: a = 1 }) {
  const n = ce();
  return e.jsxs("group", {
    position: [s, t, 0],
    scale: a,
    children: [
      e.jsx(j, { p: [0, 6, 0], s: [44, 12, 22], mat: n.anodized }),
      e.jsx(j, { p: [0, 14, 0], s: [30, 10, 16], mat: n.anodized }),
      e.jsx(A, { x0: -36, x1: 30, y: 34, r: 17, mat: n.anodized }),
      e.jsx(A, { x0: 29, x1: 31, y: 34, r: 14, mat: n.glass }),
      e.jsx(A, { x0: -37, x1: -35, y: 34, r: 14, mat: n.glass }),
      e.jsx(j, { p: [-3, 54, 0], s: [16, 6, 16], mat: n.anodized }),
      e.jsx("mesh", {
        position: [-3, 34, 18],
        rotation: [Math.PI / 2, 0, 0],
        material: n.anodized,
        children: e.jsx("cylinderGeometry", { args: [8, 8, 8, 16] }),
      }),
      e.jsx("mesh", {
        position: [0, 34, 0],
        material: n.redDot,
        children: e.jsx("sphereGeometry", { args: [1.4, 8, 8] }),
      }),
    ],
  });
}
function Ae({ p: s = [0, 0, 0], length: t = 50, r: a = 4.8, tilt: n = 0 }) {
  const r = ce();
  return e.jsxs("group", {
    position: s,
    rotation: [0, 0, n],
    children: [
      e.jsx(A, { x0: -t / 2, x1: t * 0.18, r: a, mat: r.brass, seg: 12 }),
      e.jsx(A, {
        x0: t * 0.18,
        x1: t / 2,
        r: a * 0.82,
        r1: a * 0.25,
        mat: r.brass,
        seg: 12,
      }),
    ],
  });
}
const bt = new le({
  color: "#2f3132",
  metalness: 0.8,
  roughness: 0.38,
  emissive: "#ff4a12",
  emissiveIntensity: 0,
});
function jt({
  m: s,
  body: t,
  grip: a,
  reg: n,
  magPts: r,
  magOrigin: o,
  magMat: l,
  roundLen: i = 57,
  magRibs: u = !0,
}) {
  return e.jsxs(e.Fragment, {
    children: [
      e.jsx(E, {
        pts: [
          [-125, -6],
          [80, -6],
          [80, -38],
          [70, -50],
          [4, -50],
          [-4, -38],
          [-38, -31],
          [-125, -31],
        ],
        depth: 28,
        mat: t,
      }),
      e.jsx(E, {
        pts: [
          [-52, -30],
          [2, -30],
          [2, -37],
          [-4, -56],
          [-52, -56],
        ],
        holes: [
          [
            [-46, -35],
            [-5, -35],
            [-9, -51],
            [-46, -51],
          ],
        ],
        depth: 10,
        bevel: 0.8,
        mat: t,
      }),
      e.jsx(E, {
        pts: [
          [-24, -30],
          [-18, -30],
          [-19, -47],
          [-26, -44],
        ],
        depth: 5,
        bevel: 0.5,
        mat: s.steelDark,
      }),
      e.jsx(E, {
        pts: [
          [-52, -30],
          [-22, -30],
          [-36, -72],
          [-41, -78],
          [-37, -84],
          [-44, -126],
          [-76, -123],
          [-80, -108],
          [-64, -38],
        ],
        depth: 26,
        bevel: 2.5,
        mat: a,
      }),
      e.jsxs("group", {
        ref: n("selector"),
        position: [-62, -16, 16],
        children: [
          e.jsx(j, { p: [8, 0, 0], s: [18, 5, 2], mat: s.steelDark }),
          e.jsx("mesh", {
            rotation: [Math.PI / 2, 0, 0],
            material: s.steelDark,
            children: e.jsx("cylinderGeometry", { args: [5, 5, 3, 14] }),
          }),
        ],
      }),
      e.jsx("mesh", {
        position: [0, -22, 15.5],
        rotation: [Math.PI / 2, 0, 0],
        material: s.steelDark,
        children: e.jsx("cylinderGeometry", { args: [4.5, 4.5, 3, 12] }),
      }),
      e.jsxs("group", {
        ref: n("mag"),
        position: o,
        children: [
          e.jsx(E, { pts: r, depth: 22, bevel: 1.5, mat: l }),
          u &&
            [-50, -90, -130].map((y) =>
              e.jsx(
                j,
                { p: [3 + y * -0.12, y, 12.4], s: [36, 3, 1], mat: s.polymer },
                y,
              ),
            ),
          e.jsx(Ae, { p: [0, 4, 0], length: i, r: 4.6 }),
        ],
      }),
    ],
  });
}
function kt({ x: s, reg: t, m: a }) {
  return e.jsxs("group", {
    ref: t("handle"),
    children: [
      e.jsx(j, { p: [s, 17, 0], s: [22, 7, 16], mat: a.anodized }),
      e.jsx(j, { p: [s - 9, 17, 0], s: [8, 8, 44], mat: a.anodized }),
    ],
  });
}
function vt({ x: s, reg: t, m: a, mat: n }) {
  return e.jsxs(e.Fragment, {
    children: [
      e.jsx(j, { p: [s, 7, 0], s: [64, 16, 24], mat: a.interior }),
      e.jsxs("group", {
        ref: t("bolt"),
        children: [
          e.jsx(j, { p: [s, 7, 9], s: [58, 11, 5], mat: n }),
          e.jsx(j, { p: [s + 26, 7, 11], s: [6, 6, 3], mat: a.steel }),
        ],
      }),
    ],
  });
}
function bs({ reg: s }) {
  const t = ce(),
    a = [
      [-38, 0],
      [26, 0],
      [26, 14],
      [-38, 14],
    ];
  return e.jsxs("group", {
    children: [
      e.jsx(E, {
        pts: [
          [-135, -6],
          [95, -6],
          [95, 22],
          [-135, 22],
        ],
        holes: [a],
        depth: 30,
        mat: t.anodized,
      }),
      e.jsx(vt, { x: -6, reg: s, m: t, mat: t.steelDark }),
      e.jsx(j, { p: [-92, 6, 18], s: [20, 12, 8], mat: t.anodized }),
      e.jsx(Xe, { x0: -133, x1: 93, y: 22, mat: t.anodized }),
      e.jsx(kt, { x: -140, reg: s, m: t }),
      e.jsx(jt, {
        m: t,
        body: t.anodized,
        grip: t.polymer,
        reg: s,
        magOrigin: [36, -44, 0],
        magMat: t.anodized,
        magPts: [
          [-28, 0],
          [26, 0],
          [30, -58],
          [38, -116],
          [50, -176],
          [3, -184],
          [-7, -122],
          [-17, -62],
        ],
      }),
      e.jsx(A, { x0: -330, x1: -122, y: -3, r: 15, mat: t.anodized }),
      e.jsx(E, {
        pts: [
          [-346, 26],
          [-262, 22],
          [-228, 6],
          [-222, -18],
          [-254, -36],
          [-346, -74],
        ],
        holes: [
          [
            [-330, 12],
            [-268, 10],
            [-246, -10],
            [-268, -26],
            [-330, -50],
          ],
        ],
        depth: 34,
        bevel: 2,
        mat: t.polymer,
      }),
      e.jsx(j, { p: [-350, -24, 0], s: [10, 104, 38], mat: t.rubber }),
      e.jsx(A, { x0: 92, x1: 102, r: 29, mat: t.anodized }),
      e.jsx(E, {
        pts: [
          [102, -23],
          [282, -23],
          [288, -16],
          [288, 18],
          [282, 24],
          [102, 24],
        ],
        depth: 42,
        bevel: 3,
        mat: t.polymer,
      }),
      Array.from({ length: 9 }, (n, r) =>
        e.jsx(
          j,
          { p: [120 + r * 19, 0, 24.8], s: [8, 34, 1.5], mat: t.polymerTex },
          r,
        ),
      ),
      e.jsx(A, { x0: 282, x1: 296, r: 20, mat: t.anodized }),
      e.jsx(A, { x0: 95, x1: 470, r: 8.5, mat: t.phosphate }),
      e.jsx(E, {
        pts: [
          [296, -14],
          [328, -14],
          [328, 6],
          [320, 50],
          [315, 60],
          [309, 60],
          [304, 50],
          [296, 6],
        ],
        holes: [
          [
            [306, 12],
            [318, 12],
            [314, 40],
            [310, 40],
          ],
        ],
        depth: 16,
        bevel: 1,
        mat: t.phosphate,
      }),
      e.jsx(j, { p: [312, 66, 0], s: [3, 10, 3], mat: t.phosphate }),
      e.jsx(j, { p: [322, -20, 0], s: [22, 10, 10], mat: t.phosphate }),
      e.jsx(A, { x0: 468, x1: 520, r: 11, mat: t.phosphate }),
      [480, 494, 508].map((n) =>
        e.jsx(j, { p: [n, 0, 10.6], s: [9, 6, 2], mat: t.hole }, n),
      ),
      e.jsx(A, { x0: 519.5, x1: 521, r: 3, mat: t.hole }),
      e.jsx(j, { p: [-112, 33, 0], s: [18, 18, 20], mat: t.anodized }),
      e.jsx(gt, { x: -20, y: 31 }),
      e.jsx("mesh", {
        position: [0, -2, -17],
        rotation: [Math.PI / 2, 0, 0],
        material: t.steelDark,
        children: e.jsx("cylinderGeometry", { args: [4, 4, 3, 10] }),
      }),
    ],
  });
}
function js({ reg: s }) {
  const t = ce(),
    a = [
      [-44, 0],
      [22, 0],
      [22, 15],
      [-44, 15],
    ];
  return e.jsxs("group", {
    children: [
      e.jsx(E, {
        pts: [
          [-152, -6],
          [110, -6],
          [110, 24],
          [-152, 24],
        ],
        holes: [a],
        depth: 32,
        mat: t.fde,
      }),
      e.jsx(vt, { x: -11, reg: s, m: t, mat: t.steelDark }),
      e.jsx(Xe, { x0: -150, x1: 385, y: 24, mat: t.fdeDark }),
      e.jsx(kt, { x: -158, reg: s, m: t }),
      e.jsx(jt, {
        m: t,
        body: t.fde,
        grip: t.fdeDark,
        reg: s,
        magOrigin: [42, -46, 0],
        magMat: t.polymer,
        roundLen: 70,
        magPts: [
          [-30, 0],
          [30, 0],
          [33, -62],
          [40, -142],
          [-4, -148],
          [-12, -76],
        ],
      }),
      e.jsx(E, {
        pts: [
          [110, -30],
          [380, -30],
          [386, -24],
          [386, 18],
          [380, 24],
          [110, 24],
        ],
        depth: 46,
        bevel: 3,
        mat: t.fde,
      }),
      Array.from({ length: 7 }, (n, r) =>
        [-9, 9].map((o) =>
          e.jsx(
            j,
            { p: [140 + r * 33, o, 25.8], s: [22, 6, 1.2], mat: t.hole },
            `${r}-${o}`,
          ),
        ),
      ),
      e.jsx(A, { x0: 386, x1: 402, r: 10, mat: t.phosphate }),
      e.jsx(A, { x0: 398, x1: 412, r: 20, r1: 24, mat: t.steelDark }),
      e.jsx(A, { x0: 412, x1: 592, r: 24, mat: t.anodized }),
      [440, 470, 500, 530, 560].map((n) =>
        e.jsx(A, { x0: n, x1: n + 2, r: 24.4, mat: t.polymerTex }, n),
      ),
      e.jsx(A, { x0: 592, x1: 602, r: 24, r1: 19, mat: t.steelDark }),
      e.jsx(A, { x0: 601.5, x1: 603, r: 5, mat: t.hole }),
      e.jsx(j, { p: [-158, 2, 0], s: [14, 40, 30], mat: t.fdeDark }),
      e.jsx(E, {
        pts: [
          [-164, 22],
          [-370, 30],
          [-378, 20],
          [-380, -86],
          [-332, -82],
          [-206, -30],
          [-164, -30],
        ],
        holes: [
          [
            [-208, 6],
            [-338, 12],
            [-346, -52],
            [-220, -18],
          ],
        ],
        depth: 30,
        bevel: 2,
        mat: t.fde,
      }),
      e.jsx(j, { p: [-384, -28, 0], s: [10, 116, 36], mat: t.rubber }),
      e.jsx(gt, { x: -30, y: 33, scale: 1.05 }),
    ],
  });
}
function ks({ reg: s }) {
  const t = ce(),
    a = [
      [-6, -4],
      [82, -4],
      [82, 10],
      [-6, 10],
    ];
  return e.jsxs("group", {
    children: [
      e.jsx(E, {
        pts: [
          [-130, -38],
          [125, -38],
          [125, 10],
          [-130, 10],
        ],
        holes: [a],
        depth: 34,
        mat: t.blued,
      }),
      e.jsx(j, { p: [38, 3, 0], s: [92, 16, 28], mat: t.interior }),
      e.jsx(E, {
        pts: [
          [-136, 10],
          [112, 10],
          [108, 20],
          [96, 26],
          [-112, 27],
          [-136, 18],
        ],
        depth: 30,
        bevel: 2,
        mat: t.blued,
      }),
      e.jsxs("group", {
        ref: s("handle"),
        children: [
          e.jsx(j, { p: [38, 3, 11], s: [84, 10, 6], mat: t.steel }),
          e.jsx(j, { p: [86, 3, 16], s: [16, 9, 6], mat: t.steel }),
          e.jsx("mesh", {
            position: [94, 3, 25],
            rotation: [Math.PI / 2, 0, 0],
            material: t.steel,
            castShadow: !0,
            children: e.jsx("cylinderGeometry", { args: [6.5, 5.5, 20, 16] }),
          }),
        ],
      }),
      e.jsx("group", {
        ref: s("selector"),
        position: [-112, 6, 19],
        children: e.jsx(E, {
          pts: [
            [0, 2],
            [118, -6],
            [120, -13],
            [0, -5],
          ],
          depth: 2.5,
          bevel: 0.4,
          mat: t.blued,
        }),
      }),
      e.jsx(E, {
        pts: [
          [-128, 10],
          [-200, -4],
          [-420, -36],
          [-446, -38],
          [-450, -148],
          [-432, -152],
          [-300, -104],
          [-190, -64],
          [-128, -38],
        ],
        depth: 40,
        bevel: 3,
        mat: t.wood,
      }),
      e.jsx(j, { p: [-452, -93, 0], s: [6, 114, 44], mat: t.blued }),
      e.jsx(E, {
        pts: [
          [-96, -38],
          [-58, -38],
          [-80, -134],
          [-116, -128],
          [-112, -110],
        ],
        depth: 28,
        bevel: 3,
        mat: t.bakelite,
      }),
      e.jsx(E, {
        pts: [
          [-102, -38],
          [6, -38],
          [6, -45],
          [-14, -60],
          [-102, -60],
        ],
        holes: [
          [
            [-96, -42],
            [-12, -42],
            [-22, -55],
            [-96, -55],
          ],
        ],
        depth: 9,
        bevel: 0.8,
        mat: t.blued,
      }),
      e.jsx(E, {
        pts: [
          [-60, -38],
          [-54, -38],
          [-56, -54],
          [-63, -51],
        ],
        depth: 5,
        bevel: 0.5,
        mat: t.steelDark,
      }),
      e.jsxs("group", {
        ref: s("mag"),
        position: [42, -40, 0],
        children: [
          e.jsx(E, {
            pts: [
              [-30, 0],
              [32, 0],
              [42, -50],
              [62, -110],
              [92, -178],
              [108, -210],
              [56, -232],
              [40, -196],
              [12, -128],
              [-6, -66],
            ],
            depth: 26,
            bevel: 1.5,
            mat: t.bakelite,
          }),
          [-40, -90, -140].map((n, r) =>
            e.jsx(
              j,
              {
                p: [18 + r * 22, n, 14],
                s: [40, 4, 1.5],
                mat: t.woodDark,
                r: [0, 0, -0.35],
              },
              n,
            ),
          ),
          e.jsx(Ae, { p: [0, 4, 0], length: 56, r: 5.6 }),
        ],
      }),
      e.jsx(E, {
        pts: [
          [128, -34],
          [150, -38],
          [320, -36],
          [334, -28],
          [334, 2],
          [128, 2],
        ],
        depth: 44,
        bevel: 3,
        mat: t.wood,
      }),
      e.jsx(E, {
        pts: [
          [124, 6],
          [298, 6],
          [304, 20],
          [298, 32],
          [130, 32],
          [124, 20],
        ],
        depth: 30,
        bevel: 3,
        mat: t.wood,
      }),
      e.jsx(A, { x0: 296, x1: 344, y: 22, r: 10, mat: t.blued }),
      e.jsx(j, { p: [352, 12, 0], s: [28, 36, 24], mat: t.blued }),
      e.jsx(A, { x0: 125, x1: 545, r: 9, mat: t.blued }),
      e.jsx(A, { x0: 334, x1: 522, y: -16, r: 3, mat: t.steel }),
      e.jsx(E, {
        pts: [
          [478, -6],
          [510, -6],
          [508, 34],
          [500, 50],
          [490, 50],
          [482, 34],
        ],
        holes: [
          [
            [488, 22],
            [502, 22],
            [499, 42],
            [491, 42],
          ],
        ],
        depth: 18,
        bevel: 1,
        mat: t.blued,
      }),
      e.jsx(j, { p: [495, 32, 0], s: [3, 16, 3], mat: t.blued }),
      e.jsx(E, {
        pts: [
          [540, -11],
          [578, -11],
          [578, 4],
          [540, 11],
        ],
        depth: 20,
        bevel: 1.5,
        mat: t.blued,
      }),
      e.jsx(A, { x0: 577.5, x1: 579, r: 4, mat: t.hole }),
      e.jsx(E, {
        pts: [
          [108, 24],
          [176, 24],
          [176, 31],
          [122, 36],
        ],
        depth: 22,
        bevel: 1,
        mat: t.blued,
      }),
    ],
  });
}
function vs({ reg: s }) {
  const t = ce(),
    a = t.anodized;
  return e.jsxs("group", {
    children: [
      e.jsx(A, { x0: -20, x1: 95, y: 14, r: 6.5, mat: t.steelDark }),
      e.jsxs("group", {
        ref: s("slide"),
        children: [
          e.jsx(E, {
            pts: [
              [-92, 1],
              [94, 1],
              [94, 24],
              [90, 29],
              [-88, 29],
              [-92, 24],
            ],
            depth: 23,
            bevel: 1.8,
            mat: a,
          }),
          e.jsx(j, { p: [19, 22, 12.6], s: [42, 12, 1], mat: t.interior }),
          e.jsx(j, { p: [19, 29.6, 0], s: [42, 1.6, 15], mat: t.steelDark }),
          e.jsx(j, { p: [22, 24, 13.2], s: [34, 5, 1], mat: t.steelDark }),
          Array.from({ length: 8 }, (n, r) =>
            e.jsx(
              j,
              { p: [-84 + r * 4.2, 15, 13], s: [1.6, 22, 1], mat: t.polymer },
              r,
            ),
          ),
          e.jsx(j, { p: [86, 32, 0], s: [5, 5, 4], mat: a }),
          e.jsx(j, { p: [-82, 32, 0], s: [8, 6, 18], mat: a }),
          e.jsx(A, { x0: 93, x1: 96, y: 14, r: 4.6, mat: t.hole }),
        ],
      }),
      e.jsx(E, {
        pts: [
          [-92, 1],
          [92, 1],
          [92, -12],
          [-34, -12],
          [-42, -30],
          [-48, -48],
          [-52, -62],
          [-58, -78],
          [-62, -94],
          [-68, -118],
          [-116, -118],
          [-119, -108],
          [-100, -32],
          [-95, -14],
        ],
        depth: 28,
        bevel: 2,
        mat: t.polymer,
      }),
      Array.from({ length: 6 }, (n, r) =>
        e.jsx(
          j,
          {
            p: [-86 + r * 1.5 - r * 4.5, -50 - r * 11, 15],
            s: [34, 1.5, 1],
            mat: t.polymerTex,
            r: [0, 0, -0.35],
          },
          r,
        ),
      ),
      [35, 50, 65].map((n) =>
        e.jsx(j, { p: [n, -10, 0], s: [5, 4, 30], mat: t.polymerTex }, n),
      ),
      e.jsx(E, {
        pts: [
          [-36, -12],
          [20, -12],
          [22, -20],
          [14, -44],
          [-30, -44],
        ],
        holes: [
          [
            [-29, -17],
            [13, -17],
            [8, -38],
            [-26, -38],
          ],
        ],
        depth: 9,
        bevel: 0.8,
        mat: t.polymer,
      }),
      e.jsx(E, {
        pts: [
          [-14, -13],
          [-8, -13],
          [-10, -32],
          [-16, -30],
        ],
        depth: 6,
        bevel: 0.5,
        mat: t.polymer,
      }),
      e.jsxs("group", {
        ref: s("mag"),
        position: [-66, -14, 0],
        rotation: [0, 0, -0.27],
        children: [
          e.jsx(j, { p: [0, -114, 0], s: [30, 228, 22], mat: t.polymer }),
          e.jsx(j, { p: [0, -230, 0], s: [36, 8, 26], mat: t.polymer }),
          e.jsx(Ae, { p: [0, 4, 0], length: 29, r: 4.5 }),
        ],
      }),
    ],
  });
}
function Ms({ reg: s }) {
  const t = ce(),
    a = t.stainless;
  return e.jsxs("group", {
    children: [
      e.jsx(E, {
        pts: [
          [28, 0],
          [168, 0],
          [168, 36],
          [28, 36],
        ],
        depth: 24,
        bevel: 2,
        mat: a,
      }),
      e.jsx(j, { p: [98, 40, 0], s: [140, 5, 12], mat: a }),
      [50, 80, 110, 140].map((n) =>
        e.jsx(j, { p: [n, 40, 0], s: [10, 5.5, 12.4], mat: t.steelDark }, n),
      ),
      e.jsx(j, { p: [162, 46, 0], s: [6, 8, 4], mat: a }),
      e.jsx(A, { x0: 167, x1: 169.5, y: 17, r: 7, mat: t.hole }),
      e.jsxs("group", {
        ref: s("slide"),
        children: [
          e.jsx(E, {
            pts: [
              [-106, 4],
              [28, 4],
              [28, 36],
              [-100, 36],
              [-106, 30],
            ],
            holes: [
              [
                [-26, 20],
                [18, 20],
                [18, 34],
                [-26, 34],
              ],
            ],
            depth: 28,
            bevel: 2,
            mat: a,
          }),
          e.jsx(j, { p: [-4, 27, 0], s: [46, 14, 20], mat: t.interior }),
          Array.from({ length: 9 }, (n, r) =>
            e.jsx(
              j,
              { p: [-98 + r * 5, 20, 15.2], s: [2, 24, 1], mat: t.steelDark },
              r,
            ),
          ),
          e.jsx(j, { p: [-96, 40, 0], s: [10, 7, 22], mat: t.steelDark }),
        ],
      }),
      e.jsx(E, {
        pts: [
          [-108, 4],
          [162, 4],
          [162, -8],
          [18, -8],
          [12, -14],
          [-42, -14],
          [-50, -28],
          [-58, -60],
          [-64, -95],
          [-70, -122],
          [-120, -122],
          [-122, -110],
          [-112, -40],
          [-110, -14],
        ],
        depth: 26,
        bevel: 2,
        mat: a,
      }),
      e.jsx(E, {
        pts: [
          [-52, -26],
          [-60, -60],
          [-66, -96],
          [-71, -116],
          [-114, -116],
          [-116, -106],
          [-106, -40],
          [-100, -26],
        ],
        depth: 31,
        bevel: 2,
        mat: t.rubber,
      }),
      e.jsx(E, {
        pts: [
          [-44, -12],
          [20, -12],
          [20, -46],
          [-30, -48],
        ],
        holes: [
          [
            [-38, -16],
            [14, -16],
            [14, -41],
            [-28, -42],
          ],
        ],
        depth: 10,
        bevel: 0.8,
        mat: a,
      }),
      e.jsx(E, {
        pts: [
          [-16, -13],
          [-9, -13],
          [-11, -34],
          [-18, -32],
        ],
        depth: 6,
        bevel: 0.5,
        mat: t.steelDark,
      }),
      e.jsx("group", {
        ref: s("hammer"),
        position: [-110, 22, 0],
        children: e.jsx(E, {
          pts: [
            [-4, -6],
            [5, -6],
            [2, 18],
            [-8, 22],
            [-12, 18],
          ],
          depth: 9,
          bevel: 0.8,
          mat: t.steelDark,
        }),
      }),
      e.jsxs("group", {
        ref: s("mag"),
        position: [-88, -16, 0],
        rotation: [0, 0, -0.29],
        children: [
          e.jsx(j, { p: [0, -55, 0], s: [30, 110, 20], mat: t.steelDark }),
          e.jsx(j, { p: [0, -108, 0], s: [34, 7, 24], mat: t.polymer }),
          e.jsx(Ae, { p: [0, 4, 0], length: 40, r: 6.6 }),
        ],
      }),
    ],
  });
}
function ws({ reg: s }) {
  const t = ce(),
    a = t.odGreen;
  return e.jsxs("group", {
    children: [
      e.jsx(A, { x0: -150, x1: 60, r: 19, mat: t.anodized }),
      e.jsx(j, { p: [-58, 4, 18], s: [86, 18, 4], mat: t.interior }),
      e.jsx(Xe, { x0: -172, x1: 60, y: 17, mat: t.anodized }),
      e.jsxs("group", {
        ref: s("bolt"),
        children: [
          e.jsx(A, { x0: -182, x1: -30, r: 10.5, mat: t.steel }),
          e.jsx(A, { x0: -196, x1: -180, r: 14, mat: t.anodized }),
          e.jsxs("group", {
            ref: s("boltHandle"),
            position: [-162, 0, 0],
            children: [
              e.jsx("mesh", {
                position: [0, -12, 30],
                rotation: [-0.55, 0, 0],
                material: t.steel,
                castShadow: !0,
                children: e.jsx("cylinderGeometry", {
                  args: [4.5, 4.5, 50, 12],
                }),
              }),
              e.jsx("mesh", {
                position: [0, -26, 52],
                material: t.anodized,
                castShadow: !0,
                children: e.jsx("sphereGeometry", { args: [11, 18, 14] }),
              }),
            ],
          }),
        ],
      }),
      e.jsx(E, {
        pts: [
          [40, -18],
          [510, -16],
          [524, -26],
          [520, -46],
          [500, -54],
          [40, -62],
        ],
        depth: 52,
        bevel: 4,
        mat: a,
      }),
      e.jsx(E, {
        pts: [
          [-176, -16],
          [60, -16],
          [60, -62],
          [-176, -62],
        ],
        depth: 54,
        bevel: 3,
        mat: a,
      }),
      e.jsx(E, {
        pts: [
          [-176, -16],
          [-236, -8],
          [-392, 4],
          [-400, -2],
          [-402, -150],
          [-386, -156],
          [-300, -122],
          [-214, -118],
          [-176, -62],
        ],
        holes: [
          [
            [-214, -36],
            [-296, -30],
            [-300, -96],
            [-260, -104],
            [-222, -92],
            [-212, -66],
          ],
        ],
        depth: 46,
        bevel: 4,
        mat: a,
      }),
      e.jsx(E, {
        pts: [
          [-236, 2],
          [-374, 8],
          [-378, 24],
          [-246, 20],
        ],
        depth: 36,
        bevel: 3,
        mat: a,
      }),
      e.jsx(j, { p: [-406, -74, 0], s: [12, 156, 50], mat: t.rubber }),
      e.jsx(j, { p: [-350, -170, 0], s: [8, 34, 8], mat: t.steelDark }),
      e.jsx(E, {
        pts: [
          [-140, -62],
          [-80, -62],
          [-80, -70],
          [-96, -92],
          [-140, -92],
        ],
        holes: [
          [
            [-134, -66],
            [-88, -66],
            [-100, -86],
            [-134, -86],
          ],
        ],
        depth: 10,
        bevel: 1,
        mat: t.anodized,
      }),
      e.jsx(E, {
        pts: [
          [-116, -62],
          [-110, -62],
          [-112, -80],
          [-118, -78],
        ],
        depth: 5,
        bevel: 0.5,
        mat: t.steelDark,
      }),
      e.jsxs("group", {
        ref: s("mag"),
        position: [-34, -62, 0],
        children: [
          e.jsx(j, { p: [0, -28, 0], s: [96, 56, 30], mat: t.anodized }),
          e.jsx(j, { p: [0, -58, 0], s: [100, 6, 34], mat: t.polymer }),
          e.jsx(Ae, { p: [0, 6, 0], length: 93, r: 7.4 }),
        ],
      }),
      e.jsx(A, { x0: 60, x1: 748, r: 15, r1: 11, mat: t.anodized }),
      [-1, 1].map((n) =>
        e.jsx(
          j,
          { p: [300, n * 7, 11.5], s: [300, 2.5, 2], mat: t.polymer },
          n,
        ),
      ),
      e.jsx(A, { x0: 746, x1: 835, r: 17, mat: t.anodized }),
      [768, 792, 816].map((n) =>
        e.jsx(j, { p: [n, 0, 15], s: [12, 18, 5], mat: t.hole }, n),
      ),
      e.jsx(A, { x0: 834.5, x1: 836, r: 5, mat: t.hole }),
      e.jsx(j, { p: [488, -64, 0], s: [30, 16, 40], mat: t.anodized }),
      [-14, 14].map((n) =>
        e.jsx(j, { p: [380, -70, n], s: [220, 7, 6], mat: t.steelDark }, n),
      ),
      [-110, 24].map((n) =>
        e.jsx(j, { p: [n, 38, 0], s: [24, 34, 34], mat: t.anodized }, n),
      ),
      e.jsx(A, { x0: -200, x1: 130, y: 64, r: 15, mat: t.anodized }),
      e.jsx(A, { x0: 130, x1: 176, y: 64, r: 15, r1: 27, mat: t.anodized }),
      e.jsx(A, { x0: 176, x1: 240, y: 64, r: 27, mat: t.anodized }),
      e.jsx(A, { x0: 239, x1: 241, y: 64, r: 24, mat: t.glass }),
      e.jsx(A, { x0: -230, x1: -200, y: 64, r: 21, r1: 15, mat: t.anodized }),
      e.jsx(A, { x0: -262, x1: -230, y: 64, r: 21, mat: t.anodized }),
      e.jsx(A, { x0: -263, x1: -261, y: 64, r: 18, mat: t.glass }),
      e.jsx("mesh", {
        position: [-40, 88, 0],
        material: t.anodized,
        castShadow: !0,
        children: e.jsx("cylinderGeometry", { args: [14, 14, 22, 20] }),
      }),
      e.jsx("mesh", {
        position: [-40, 64, 26],
        rotation: [Math.PI / 2, 0, 0],
        material: t.anodized,
        castShadow: !0,
        children: e.jsx("cylinderGeometry", { args: [13, 13, 22, 20] }),
      }),
    ],
  });
}
function Ss({ reg: s }) {
  const t = ce();
  return e.jsxs("group", {
    children: [
      e.jsx(E, {
        pts: [
          [-125, -11],
          [-6, -11],
          [8, -5],
          [8, 9],
          [-4, 12],
          [-118, 12],
          [-128, 6],
        ],
        depth: 12,
        bevel: 1.5,
        mat: t.g10,
      }),
      Array.from({ length: 10 }, (a, n) =>
        e.jsx(
          j,
          {
            p: [-110 + n * 9, 0, 7.3],
            s: [2, 18, 0.8],
            mat: t.polymerTex,
            r: [0, 0, 0.6],
          },
          n,
        ),
      ),
      e.jsx(E, {
        pts: [
          [-124, -9],
          [-4, -9],
          [6, -4],
          [6, 8],
          [-4, 10],
          [-117, 10],
          [-126, 5],
        ],
        depth: 15,
        bevel: 0.4,
        mat: t.steelDark,
      }),
      e.jsx(j, { p: [-82, 4, 9], s: [72, 9, 1.5], mat: t.steelDark }),
      e.jsx("mesh", {
        position: [0, 2, 0],
        rotation: [Math.PI / 2, 0, 0],
        material: t.steel,
        children: e.jsx("cylinderGeometry", { args: [5, 5, 17, 16] }),
      }),
      e.jsxs("group", {
        ref: s("blade"),
        position: [0, 2, 0],
        children: [
          e.jsx(E, {
            pts: [
              [-2, -10],
              [70, -11],
              [88, -6],
              [99, 3],
              [82, 4],
              [62, 9],
              [-2, 9],
            ],
            depth: 3,
            bevel: 0.6,
            mat: t.blade,
          }),
          e.jsx(E, {
            pts: [
              [-2, -10],
              [70, -11],
              [88, -6],
              [99, 3],
              [80, -4],
              [-2, -4],
            ],
            depth: 3.4,
            bevel: 0.3,
            mat: t.steel,
          }),
          e.jsx("mesh", {
            position: [14, 5, 0],
            rotation: [Math.PI / 2, 0, 0],
            material: t.steelDark,
            children: e.jsx("cylinderGeometry", { args: [2.5, 2.5, 10, 10] }),
          }),
        ],
      }),
    ],
  });
}
function Cs() {
  const s = ce();
  return e.jsxs("group", {
    children: [
      e.jsx(E, {
        pts: [
          [0, -14],
          [150, -14],
          [172, -6],
          [178, 2],
          [160, 8],
          [130, 16],
          [0, 16],
        ],
        depth: 5,
        bevel: 0.6,
        mat: s.bladeCoat,
      }),
      e.jsx(E, {
        pts: [
          [0, -14],
          [150, -14],
          [172, -6],
          [178, 2],
          [150, -5],
          [0, -6],
        ],
        depth: 5.6,
        bevel: 0.3,
        mat: s.blade,
      }),
      e.jsx(j, { p: [70, 6, 0], s: [110, 3, 6.4], mat: s.polymer }),
      e.jsx(j, { p: [-3, 1, 0], s: [8, 64, 14], mat: s.steel }),
      e.jsx(A, { x0: -120, x1: -6, r: 14, r1: 13, mat: s.leather, seg: 18 }),
      Array.from({ length: 11 }, (t, a) =>
        e.jsx(
          A,
          {
            x0: -115 + a * 10,
            x1: -113.5 + a * 10,
            r: 14.3,
            mat: s.leatherDark,
            seg: 18,
          },
          a,
        ),
      ),
      e.jsx(A, { x0: -132, x1: -119, r: 15, r1: 14, mat: s.steel, seg: 18 }),
    ],
  });
}
function zs({ reg: s }) {
  const t = ce(),
    a = Array.from({ length: 6 }, (r, o) => (o / 6) * Math.PI * 2),
    n = Array.from({ length: 9 }, (r, o) => {
      const l = o / 8,
        i = -70 + 40 * l,
        u = -200 + 150 * l + Math.sin(l * Math.PI) * 30,
        y = -30 + Math.sin(l * Math.PI) * 18;
      return [i, u, y, -0.9 + l * 0.9];
    });
  return e.jsxs("group", {
    children: [
      e.jsx(A, { x0: -250, x1: -70, r: 44, mat: t.anodized }),
      e.jsx(A, { x0: -262, x1: -248, r: 38, mat: t.steelDark }),
      e.jsx(A, { x0: -70, x1: -14, r: 52, r1: 46, mat: t.steelDark }),
      e.jsx(A, { x0: -230, x1: -90, y: -62, r: 26, mat: t.anodized }),
      [-200, -170, -140, -110].map((r) =>
        e.jsx(A, { x0: r, x1: r + 6, y: -62, r: 27.5, mat: t.polymer }, r),
      ),
      e.jsx(j, { p: [-160, 0, 46], s: [140, 50, 6], mat: t.steelDark }),
      e.jsx(E, {
        pts: [
          [-80, -20],
          [-10, -20],
          [-20, -70],
          [-70, -70],
        ],
        depth: 24,
        z: 44,
        bevel: 1.5,
        mat: t.steelDark,
      }),
      e.jsxs("group", {
        ref: s("spin"),
        children: [
          e.jsx(A, { x0: -14, x1: 548, r: 11, mat: t.steelDark }),
          a.map((r) =>
            e.jsxs(
              "group",
              {
                position: [0, Math.cos(r) * 27, Math.sin(r) * 27],
                children: [
                  e.jsx(A, { x0: -14, x1: 548, r: 8, mat: bt, seg: 12 }),
                  e.jsx(A, { x0: 546, x1: 549, r: 4.6, mat: t.hole, seg: 10 }),
                ],
              },
              r,
            ),
          ),
          [140, 360].map((r) =>
            e.jsx(A, { x0: r, x1: r + 16, r: 40, mat: t.anodized, seg: 20 }, r),
          ),
          e.jsx(A, { x0: 524, x1: 540, r: 39, mat: t.anodized, seg: 20 }),
          e.jsx(j, { p: [150, 41, 0], s: [14, 6, 10], mat: t.steel }),
        ],
      }),
      e.jsx(E, {
        pts: [
          [-212, -40],
          [-178, -40],
          [-188, -148],
          [-226, -142],
        ],
        depth: 32,
        bevel: 3,
        mat: t.rubber,
      }),
      e.jsx(E, {
        pts: [
          [-180, -40],
          [-130, -40],
          [-130, -48],
          [-150, -82],
          [-180, -82],
        ],
        holes: [
          [
            [-175, -45],
            [-138, -45],
            [-154, -76],
            [-175, -76],
          ],
        ],
        depth: 10,
        bevel: 1,
        mat: t.anodized,
      }),
      e.jsx(E, {
        pts: [
          [-168, -40],
          [-161, -40],
          [-163, -62],
          [-170, -59],
        ],
        depth: 6,
        bevel: 0.5,
        mat: t.steelDark,
      }),
      [-210, -40].map((r) =>
        e.jsx(j, { p: [r, 64, 0], s: [16, 44, 18], mat: t.anodized }, r),
      ),
      e.jsx(A, { x0: -222, x1: -28, y: 92, r: 13, mat: t.rubber }),
      e.jsxs("group", {
        ref: s("mag"),
        position: [-110, -205, -30],
        children: [
          e.jsx(j, { p: [0, -45, 0], s: [200, 110, 90], mat: t.odGreen }),
          e.jsx(j, { p: [0, 12, 0], s: [206, 8, 96], mat: t.anodized }),
          e.jsx(j, { p: [-70, -45, 46], s: [30, 40, 4], mat: t.steelDark }),
        ],
      }),
      n.map(([r, o, l, i], u) =>
        e.jsx(
          "group",
          {
            position: [r, o, l],
            rotation: [0, 0, i],
            children: e.jsx(j, {
              p: [0, 0, 0],
              s: [50, 16, 46],
              mat: u % 2 ? t.anodized : t.steelDark,
            }),
          },
          u,
        ),
      ),
    ],
  });
}
const Es = {
    minigun: zs,
    m4a1: bs,
    akm: ks,
    g18: vs,
    awm: ws,
    deagle: Ms,
    m7: js,
    folder: Ss,
    "combat-knife": Cs,
  },
  Ts = "./",
  Mt = {
    right:
      (typeof window < "u" && window.__FA_HANDS_URL) ||
      `${Ts}models/hands/right.glb`,
  },
  wt = new Ke({
    color: "#d39a7a",
    roughness: 0.55,
    metalness: 0,
    sheen: 0.6,
    sheenRoughness: 0.5,
    sheenColor: new ht("#ffd2bd"),
    clearcoat: 0.08,
    clearcoatRoughness: 0.6,
  }),
  As = new le({ color: "#4d5140", roughness: 0.95, side: Ne }),
  Ps = new le({ color: "#3d4033", roughness: 0.95 }),
  Rs = wt,
  St = ["index-finger", "middle-finger", "ring-finger", "pinky-finger"],
  Ct = ["phalanx-proximal", "phalanx-intermediate", "phalanx-distal", "tip"],
  zt = [
    "thumb-metacarpal",
    "thumb-phalanx-proximal",
    "thumb-phalanx-distal",
    "thumb-tip",
  ],
  Ds = new pt().makeBasis(new B(-1, 0, 0), new B(0, 0, 1), new B(0, 1, 0)),
  Ls = new Ce().setFromRotationMatrix(Ds),
  Ns = new pt().makeBasis(new B(1, 0, 0), new B(0, 0, 1), new B(0, -1, 0));
new Ce().setFromRotationMatrix(Ns);
function Fs(s) {
  const t = {};
  s.traverse((r) => {
    r.isBone && (t[r.name] = r);
  });
  const a = t.wrist;
  if (!a) return null;
  const n = (r) => {
    let o = a;
    r.forEach((l) => {
      const i = t[l];
      i && (o.attach(i), (o = i));
    });
  };
  return (
    St.forEach((r) => {
      const o = t[`${r}-metacarpal`];
      o && a.attach(o);
      let l = o ?? a;
      Ct.forEach((i) => {
        const u = t[`${r}-${i}`];
        u && (l.attach(u), (l = u));
      });
    }),
    n(zt),
    t
  );
}
const tt = new Ce();
function qs(s, t) {
  const a = new Ce();
  let n = s;
  for (; n && n !== t; ) (a.premultiply(n.quaternion), (n = n.parent));
  return a;
}
function st(s, t, a, n) {
  if (!s) return;
  const r = qs(s.parent, n),
    o = t.clone().applyQuaternion(r.invert()).normalize();
  (tt.setFromAxisAngle(o, a),
    s.quaternion.premultiply(tt),
    s.updateMatrixWorld(!0));
}
function Et({
  position: s,
  rotation: t,
  r: a = 18,
  side: n = "right",
  spin: r,
  size: o = 1,
  pose: l = {},
  offset: i = [12, 0, 40],
  armLength: u = 2.6,
  arm: y,
}) {
  const { scene: d } = mt(Mt.right),
    b = f.useMemo(() => $t(d), [d]),
    c = f.useRef(null),
    w = f.useRef(null),
    D = y ? y.join(",") : "",
    [p, R] = f.useState(null),
    S = JSON.stringify(l),
    {
      curl: I,
      indexCurl: $,
      thumb: G,
    } = f.useMemo(() => {
      const z = l.curl ?? [1.3, 1.4, 0.8];
      return {
        curl: z,
        indexCurl: l.index ?? z,
        thumb: l.thumb ?? [0.4, 0.6, 0.5],
      };
    }, [S]),
    F = n === "left";
  f.useLayoutEffect(() => {
    const z = Fs(b);
    if (
      (b.traverse((M) => {
        M.isMesh &&
          ((M.material = wt), (M.castShadow = !0), (M.frustumCulled = !1));
      }),
      !z)
    )
      return;
    const x = new B(0, 0, 1),
      m = 1;
    St.forEach((M, k) => {
      const K = k === 0 ? $ : I;
      Ct.slice(0, 3).forEach((q, _) => st(z[`${M}-${q}`], x, -K[_] * m, b));
    });
    const v = new B(0.3 * m, 1 * m, 0.2).normalize();
    zt.slice(0, 3).forEach((M, k) => st(z[M], v, -G[k], b));
    const N = w.current;
    if (N) {
      N.updateMatrixWorld(!0);
      const M = N.matrixWorld.clone().invert(),
        k = new B().setFromMatrixPosition(z.wrist.matrixWorld).applyMatrix4(M),
        K = new B()
          .setFromMatrixPosition(z["middle-finger-metacarpal"].matrixWorld)
          .applyMatrix4(M),
        q = y ? new B(...y).normalize() : k.clone().sub(K).normalize();
      R((_) =>
        _ && _.wrist.distanceTo(k) < 0.01 && _.dir.distanceTo(q) < 0.001
          ? _
          : { wrist: k, dir: q },
      );
    }
  }, [b, I, $, G, F, D]);
  const P = f.useMemo(() => {
      if (!p) return null;
      const z = new Ce().setFromUnitVectors(new B(0, 1, 0), p.dir),
        x = (m) => p.wrist.clone().addScaledVector(p.dir, m).toArray();
      return {
        q: z,
        skin: x(40),
        sleeve: x(82 + 85 * u),
        fold: x(82),
        cuff: x(6),
      };
    }, [p, u]),
    h = r ?? -Math.PI / 2;
  return e.jsxs("group", {
    ref: w,
    position: s,
    rotation: t,
    scale: [o, o, F ? -o : o],
    children: [
      e.jsx("group", {
        ref: c,
        rotation: [0, h, 0],
        children: e.jsx("group", {
          position: [-a - 22 + i[0], i[1], i[2]],
          quaternion: Ls,
          scale: 1e3,
          children: e.jsx("primitive", {
            object: b,
            position: [-0.012, -0.012, 0],
          }),
        }),
      }),
      P &&
        e.jsxs(e.Fragment, {
          children: [
            e.jsx("mesh", {
              position: P.skin,
              quaternion: P.q,
              material: Rs,
              castShadow: !0,
              children: e.jsx("cylinderGeometry", { args: [30, 27, 80, 20] }),
            }),
            e.jsx("mesh", {
              position: P.sleeve,
              quaternion: P.q,
              material: As,
              castShadow: !0,
              children: e.jsx("cylinderGeometry", {
                args: [52, 40, 170 * u, 20, 1, !0],
              }),
            }),
            e.jsx("group", {
              position: P.fold,
              quaternion: P.q,
              children: e.jsx("mesh", {
                rotation: [Math.PI / 2, 0, 0],
                material: Ps,
                castShadow: !0,
                children: e.jsx("torusGeometry", { args: [42, 9, 8, 20] }),
              }),
            }),
          ],
        }),
    ],
  });
}
mt.preload(Mt.right);
new le({ color: "#3a3b32", roughness: 0.86, metalness: 0.02 });
new le({ color: "#25261f", roughness: 0.9, metalness: 0.02 });
new le({ color: "#4a4a3e", roughness: 0.65, metalness: 0.05 });
new le({ color: "#1b1c18", roughness: 0.6, metalness: 0.1 });
new Ke({
  color: "#c58b68",
  roughness: 0.62,
  metalness: 0,
  sheen: 0.4,
  sheenColor: new ht("#e9b9a0"),
  clearcoat: 0.05,
});
new le({ color: "#4d5140", roughness: 0.95, metalness: 0 });
new le({ color: "#3d4033", roughness: 0.95, metalness: 0 });
new B(0, 1, 0);
class FaSafe extends dt.Component {
  state = { f: !1 };
  static getDerivedStateFromError() {
    return { f: !0 };
  }
  componentDidCatch(t) {
    console.warn("hands failed:", t);
  }
  render() {
    return this.state.f ? null : this.props.children;
  }
}
function Is({ hands: s }) {
  return s
    ? e.jsx(FaSafe, { children: e.jsx(f.Suspense, {
        fallback: null,
        children: s.map(({ mirror: t, ...a }, n) =>
          e.jsx(Et, { side: t ? "left" : "right", ...a }, n),
        ),
      }) })
    : null;
}
const Gs = Object.freeze({ "combat-knife": "blackhawk", folder: "mercy" }),
  Vs = "./";
function Os(s) {
  const t = s.createBuffer(1, Math.ceil(s.sampleRate * 1.5), s.sampleRate),
    a = t.getChannelData(0);
  for (let n = 0; n < a.length; n += 1) a[n] = Math.random() * 2 - 1;
  return t;
}
function we(
  s,
  t,
  a,
  {
    startAt: n,
    duration: r,
    frequency: o,
    endFrequency: l,
    filterType: i = "bandpass",
    q: u = 0.7,
    gain: y = 0.5,
    attack: d = 0.0015,
    reverb: b,
    reverbMix: c = 0,
  },
) {
  const w = s.createBufferSource(),
    D = s.createBiquadFilter(),
    p = s.createGain();
  if (
    ((w.buffer = a),
    (w.loop = !0),
    (D.type = i),
    D.Q.setValueAtTime(u, n),
    D.frequency.setValueAtTime(Math.max(30, o), n),
    l && D.frequency.exponentialRampToValueAtTime(Math.max(30, l), n + r),
    p.gain.setValueAtTime(1e-4, n),
    p.gain.linearRampToValueAtTime(y, n + d),
    p.gain.exponentialRampToValueAtTime(1e-4, n + r),
    w.connect(D).connect(p).connect(t),
    b && c > 0)
  ) {
    const R = s.createGain();
    ((R.gain.value = c), p.connect(R).connect(b));
  }
  (w.start(n), w.stop(n + r + 0.006));
}
function Bs(s, t, a, n) {
  if (!a.bodyHz) return;
  const r = s.createOscillator(),
    o = s.createBiquadFilter(),
    l = s.createGain(),
    i = a.lowDuration ?? 0.13;
  ((r.type = "sine"),
    r.frequency.setValueAtTime(a.bodyHz, n),
    r.frequency.exponentialRampToValueAtTime(
      Math.max(22, a.bodyEndHz ?? 35),
      n + i * 0.72,
    ),
    (o.type = "lowpass"),
    (o.frequency.value = 180));
  const u = Math.min(0.22, (a.bodyGain ?? 0.45) * 0.28);
  (l.gain.setValueAtTime(1e-4, n),
    l.gain.linearRampToValueAtTime(u, n + 0.003),
    l.gain.exponentialRampToValueAtTime(1e-4, n + i),
    r.connect(o).connect(l).connect(t),
    r.start(n),
    r.stop(n + i + 0.005));
}
function $s(s, t, a, n, r = {}) {
  const o = s.currentTime + 0.004,
    l = r.family === "blade",
    i = Math.min(0.14, 0.035 + (r.echo ?? 0.08) * 0.32);
  if (l) {
    const u = r.duration ?? 0.25;
    (we(s, t, a, {
      startAt: o,
      duration: u,
      frequency: r.crackHz ?? 2400,
      endFrequency: Math.max(320, (r.crackHz ?? 2400) * 0.22),
      filterType: "bandpass",
      q: 0.42,
      gain: Math.min(0.52, r.noiseGain ?? 0.5),
      attack: 0.012,
      reverb: n,
      reverbMix: i,
    }),
      we(s, t, a, {
        startAt: o + u * 0.48,
        duration: 0.045,
        frequency: r.metalHz ?? 1400,
        filterType: "bandpass",
        q: 1.1,
        gain: Math.min(0.08, r.metalGain ?? 0.035),
        reverb: n,
        reverbMix: i * 0.3,
      }));
    return;
  }
  (we(s, t, a, {
    startAt: o,
    duration: r.crackDuration ?? 0.042,
    frequency: r.crackHz ?? 1700,
    filterType: "bandpass",
    q: 0.48,
    gain: Math.min(0.82, r.noiseGain ?? 0.62),
    attack: 9e-4,
    reverb: n,
    reverbMix: i,
  }),
    we(s, t, a, {
      startAt: o + 0.002,
      duration: r.duration ?? 0.16,
      frequency: r.bodyCutoff ?? 720,
      endFrequency: r.bodyEndCutoff ?? 240,
      filterType: "lowpass",
      q: 0.5,
      gain: Math.min(0.48, (r.bodyGain ?? 0.42) * 0.52),
      attack: 0.002,
      reverb: n,
      reverbMix: i * 0.75,
    }),
    Bs(s, t, r, o),
    r.metalHz &&
      r.metalGain &&
      we(s, t, a, {
        startAt: o + 0.014,
        duration: 0.027,
        frequency: r.metalHz,
        filterType: "bandpass",
        q: 1.15,
        gain: Math.min(0.055, r.metalGain * 0.36),
        attack: 0.001,
        reverb: n,
        reverbMix: i * 0.22,
      }));
}
class Ws {
  constructor() {
    ((this.context = null),
      (this.output = null),
      (this.convolver = null),
      (this.noiseBuffer = null),
      (this.buffers = new Map()),
      (this.bufferLoads = new Map()));
  }
  getContext() {
    if (
      (this.context?.state === "closed" && (this.context = null), this.context)
    )
      return this.context;
    const t = window.AudioContext || window.webkitAudioContext;
    if (!t) return null;
    const a = new t({ latencyHint: "interactive" }),
      n = a.createDynamicsCompressor();
    ((n.threshold.value = -8),
      (n.knee.value = 12),
      (n.ratio.value = 7),
      (n.attack.value = 0.004),
      (n.release.value = 0.16),
      n.connect(a.destination));
    const o = a.createBuffer(2, Math.ceil(a.sampleRate * 0.72), a.sampleRate);
    for (let i = 0; i < o.numberOfChannels; i += 1) {
      const u = o.getChannelData(i);
      for (let y = 0; y < u.length; y += 1) {
        const d = Math.exp(-y / (a.sampleRate * 0.16));
        u[y] = (Math.random() * 2 - 1) * d * d * 0.14;
      }
    }
    const l = a.createConvolver();
    return (
      (l.buffer = o),
      l.connect(n),
      (this.context = a),
      (this.output = n),
      (this.convolver = l),
      (this.noiseBuffer = Os(a)),
      a
    );
  }
  unlock() {
    const t = this.getContext();
    if (t)
      try {
        const a = t.createBufferSource();
        a.buffer = t.createBuffer(1, 1, t.sampleRate);
        const n = t.createGain();
        ((n.gain.value = 0),
          a.connect(n).connect(this.output),
          a.start(),
          t.state !== "running" && t.resume().catch(() => {}));
      } catch (a) {
        console.warn("Audio could not be unlocked:", a);
      }
  }
  async prepare(t) {
    if (this.buffers.has(t)) return this.buffers.get(t);
    if (this.bufferLoads.has(t)) return this.bufferLoads.get(t);
    const a = this.getContext();
    if (!a) return null;
    const n = Gs[t] || t,
      r = fetch(`${Vs}sounds/${n}.mp3`)
        .then(async (o) => {
          if (!o.ok) return null;
          const l = await o.arrayBuffer();
          return a.decodeAudioData(l);
        })
        .then((o) => (this.buffers.set(t, o), o))
        .catch(() => (this.buffers.set(t, null), null));
    return (this.bufferLoads.set(t, r), r);
  }
  playBuffer(t, a = {}) {
    const n = this.context;
    if (!n || !t) return;
    const r = n.createBufferSource(),
      o = n.createGain();
    r.buffer = t;
    const l = 0.992 + Math.random() * 0.016;
    if (
      (r.playbackRate.setValueAtTime(l, n.currentTime),
      (o.gain.value = a.volume ?? 0.82),
      a.lowpass)
    ) {
      const u = n.createBiquadFilter();
      ((u.type = "lowpass"),
        (u.frequency.value = a.lowpass),
        o.connect(u).connect(this.output));
    } else o.connect(this.output);
    const i = n.createStereoPanner?.();
    if (
      (i
        ? ((i.pan.value = (Math.random() - 0.5) * 0.08),
          r.connect(i).connect(o))
        : r.connect(o),
      a.reverb !== !1 && this.convolver)
    ) {
      const u = n.createGain();
      ((u.gain.value = a.reverbMix ?? 0.08),
        r.connect(u).connect(this.convolver));
    }
    r.start(0, 0, Math.min(t.duration, a.clipDuration ?? t.duration));
  }
  playCasing(t = 0.38) {
    const a = this.context;
    if (!a || a.state !== "running") return;
    const n = this.buffers.get("casing");
    if (n) {
      this.playBuffer(n, { volume: t, reverbMix: 0.025, clipDuration: 0.35 });
      return;
    }
    this.tick(2150, 0.048, t * 0.22);
  }
  tick(t, a, n, r = 0, o = 1.3, l = "bandpass") {
    const i = this.context;
    !i ||
      !this.noiseBuffer ||
      we(i, this.output, this.noiseBuffer, {
        startAt: i.currentTime + 0.004 + r,
        duration: a,
        frequency: t,
        filterType: l,
        q: o,
        gain: n,
        attack: 0.001,
        reverb: this.convolver,
        reverbMix: 0.03,
      });
  }
  playMech(t, a) {
    const n = this.getContext();
    if (!n || n.state !== "running") return;
    const r = a?.action === "bolt" || a?.action === "ak" ? 0.75 : 1;
    switch (t) {
      case "magOut":
        (this.tick(1500 * r, 0.05, 0.12),
          this.tick(520, 0.07, 0.08, 0.035, 0.8));
        break;
      case "magIn":
        (this.tick(900 * r, 0.04, 0.16),
          this.tick(2600, 0.03, 0.12, 0.05),
          this.tick(420, 0.08, 0.1, 0.05, 0.7));
        break;
      case "charge":
        (this.tick(1900 * r, 0.09, 0.07, 0, 0.9),
          this.tick(700, 0.05, 0.08, 0.08));
        break;
      case "chargeRelease":
        (this.tick(1200 * r, 0.05, 0.16),
          this.tick(3100, 0.035, 0.1, 0.02),
          this.tick(380, 0.09, 0.09, 0.01, 0.7));
        break;
      case "slideRelease":
        (this.tick(1500, 0.04, 0.18), this.tick(3400, 0.03, 0.1, 0.015));
        break;
      case "boltUp":
        this.tick(1300, 0.04, 0.11);
        break;
      case "boltBack":
        (this.tick(950, 0.1, 0.09, 0, 0.8), this.tick(2400, 0.03, 0.08, 0.09));
        break;
      case "boltFwd":
        (this.tick(1100, 0.08, 0.09, 0, 0.8),
          this.tick(2900, 0.03, 0.09, 0.07));
        break;
      case "boltDown":
        this.tick(1700, 0.035, 0.12);
        break;
      case "dry":
        (this.tick(3600, 0.022, 0.16, 0, 2.2),
          this.tick(1400, 0.03, 0.06, 0.004));
        break;
      case "selector":
        this.tick(4200, 0.018, 0.12, 0, 2.5);
        break;
      case "handling":
        this.tick(800, 0.12, 0.04, 0, 0.6);
        break;
      case "draw":
        (this.tick(2200, 0.16, 0.05, 0, 0.5),
          this.tick(1100, 0.04, 0.05, 0.12));
        break;
      case "knifeOpen":
        (this.tick(2600, 0.04, 0.12), this.tick(5200, 0.02, 0.1, 0.03, 3));
        break;
      case "knifeClose":
        (this.tick(2100, 0.04, 0.1), this.tick(4300, 0.02, 0.08, 0.02, 3));
        break;
    }
  }
  spinUp() {
    const t = this.getContext();
    if (!t || t.state !== "running") return;
    if (!this.spin) {
      const i = t.createOscillator(),
        u = t.createOscillator(),
        y = t.createBiquadFilter(),
        d = t.createGain();
      ((i.type = "sawtooth"),
        (u.type = "square"),
        (y.type = "bandpass"),
        (y.Q.value = 1.2),
        (y.frequency.value = 600),
        (d.gain.value = 0),
        i.connect(y),
        u.connect(y),
        y.connect(d).connect(this.output),
        (i.frequency.value = 40),
        (u.frequency.value = 20),
        i.start(),
        u.start(),
        (this.spin = { osc: i, osc2: u, filter: y, gain: d }));
    }
    const a = t.currentTime,
      { osc: n, osc2: r, gain: o, filter: l } = this.spin;
    for (const [i, u, y] of [
      [n.frequency, 310, 0.45],
      [r.frequency, 155, 0.45],
      [l.frequency, 1500, 0.45],
      [o.gain, 0.07, 0.25],
    ])
      (i.cancelScheduledValues(a),
        i.setValueAtTime(i.value, a),
        i.linearRampToValueAtTime(u, a + y));
  }
  spinDown() {
    const t = this.context;
    if (!t || !this.spin) return;
    const a = t.currentTime,
      { osc: n, osc2: r, gain: o, filter: l } = this.spin;
    for (const [i, u, y] of [
      [n.frequency, 40, 1.6],
      [r.frequency, 20, 1.6],
      [l.frequency, 400, 1.6],
      [o.gain, 0, 1.7],
    ])
      (i.cancelScheduledValues(a),
        i.setValueAtTime(i.value, a),
        i.linearRampToValueAtTime(u, a + y));
  }
  playFire(t) {
    if (t.action === "rotary") {
      if (!this.getContext()) return;
      this.rotaryCount = (this.rotaryCount ?? 0) + 1;
      const i = this.buffers.get("m4a1") ?? this.buffers.get("akm");
      (i &&
        this.rotaryCount % 3 === 0 &&
        this.playBuffer(i, {
          volume: 0.5,
          clipDuration: 0.22,
          reverbMix: 0.06,
        }),
        this.tick(180, 0.03, 0.22, 0, 0.7, "lowpass"),
        this.tick(1800, 0.012, 0.05, 0.004, 1.4));
      return;
    }
    const a = this.getContext();
    if (!a) return;
    const r = {
        ...{
          family: t.melee ? "blade" : t.action === "bolt" ? "sniper" : "rifle",
        },
        ...(t.sound ?? {}),
      },
      o = this.buffers.get(t.id);
    (o
      ? this.playBuffer(o, r)
      : $s(a, this.output, this.noiseBuffer, this.convolver, r),
      !t.melee &&
        a.state === "running" &&
        (t.action === "pistol" || t.action === "deagle"
          ? this.tick(3e3, 0.02, 0.07, 0.01, 1.8)
          : t.action !== "bolt" &&
            this.tick(
              t.action === "ak" ? 1400 : 2100,
              0.025,
              0.05,
              0.012,
              1.6,
            )));
  }
}
const J = new Ws(),
  Hs = (s) => Math.max(0, Math.min(1, s)),
  W = (s, t, a) => Hs((s - t) / (a - t)),
  ee = (s) => s * s * (3 - 2 * s),
  xe = (s) => 1 - (1 - s) ** 3,
  _s = (s) => s * s * s,
  de = (s, t, a, n, r) => ee(W(s, t, a)) * (1 - ee(W(s, n, r))),
  ke = (s, t, a) => {
    const n = (s - t) / a;
    return n > 0 && n < 1 ? Math.sin(n * Math.PI) * (1 - n) : 0;
  },
  je = () => ({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 }),
  at = (s, t, a = 1) => {
    for (const n in t) s[n] += t[n] * a;
    return s;
  },
  Us = (s, t, a) => {
    const n = {};
    for (const r in s) n[r] = s[r] + (t[r] - s[r]) * a;
    return n;
  };
function Qs(s, t) {
  switch (t.type) {
    case "draw":
      return s.melee ? 0.6 : 0.65;
    case "reload":
      return t.empty ? s.reload.empty : s.reload.tactical;
    case "inspect":
      return s.melee ? 2.6 : s.action === "bolt" ? 3.8 : 3.4;
    case "cycle":
      return s.cycle ?? 1;
    case "melee":
      return s.swing.duration;
    case "mode":
      return 0.32;
    default:
      return 0;
  }
}
function Ks(s, t) {
  const a = s.action;
  if (t.type === "draw")
    return a === "folder"
      ? [[0.22, "knifeOpen"]]
      : s.melee
        ? [[0.12, "draw"]]
        : [
            [0.08, "draw"],
            [0.4, "handling"],
          ];
  if (t.type === "mode") return [[0.05, "selector"]];
  if (t.type === "cycle")
    return [
      [0.32, "boltUp"],
      [0.45, "boltBack"],
      [0.68, "boltFwd"],
      [0.82, "boltDown"],
    ];
  if (t.type === "melee") return [];
  if (t.type === "inspect")
    return a === "folder"
      ? [
          [0.4, "knifeClose"],
          [1.3, "knifeOpen"],
        ]
      : s.melee
        ? [[0.3, "draw"]]
        : a === "bolt"
          ? [
              [0.75, "boltUp"],
              [0.95, "boltBack"],
              [1.35, "boltFwd"],
              [1.5, "boltDown"],
            ]
          : a === "pistol" || a === "deagle"
            ? [
                [0.8, "handling"],
                [1.2, "chargeRelease"],
              ]
            : [
                [0.75, "charge"],
                [1.2, "chargeRelease"],
                [2.2, "handling"],
              ];
  if (t.type === "reload") {
    if (a === "bolt")
      return [
        [0.2, "boltUp"],
        [0.38, "boltBack"],
        [0.62, "magOut"],
        [1.6, "magIn"],
        [1.98, "boltFwd"],
        [2.16, "boltDown"],
      ];
    if (a === "pistol" || a === "deagle") {
      const r = [
        [0.2, "magOut"],
        [0.94, "magIn"],
      ];
      return (t.empty && r.push([1.14, "slideRelease"]), r);
    }
    const n = [
      [0.3, "magOut"],
      [1.2, "magIn"],
    ];
    return (t.empty && n.push([1.45, "charge"], [1.86, "chargeRelease"]), n);
  }
  return [];
}
function Xs(s, t, a, n) {
  const r = je(),
    o = {},
    l = s.action,
    i = t.duration,
    u = l === "ar" || l === "ak",
    y = l === "pistol" || l === "deagle";
  if (t.type === "draw") {
    const d = 1 - xe(W(a, 0, i));
    return (
      (r.y = -1.1 * d),
      (r.rx = -0.9 * d),
      (r.rz = -0.45 * d),
      (r.x = 0.3 * d),
      l === "folder" && (o.blade = Math.PI * 0.96 * (1 - xe(W(a, 0.18, 0.3)))),
      l === "fixed" && (r.x -= 0.8 * d),
      { pose: r, parts: o }
    );
  }
  if (t.type === "mode") {
    const d = ke(a, 0, i);
    return ((r.rx = -0.12 * d), (r.ry = 0.06 * d), { pose: r, parts: o });
  }
  if (t.type === "melee") {
    const d = t.variant % 2 ? -1 : 1,
      b = xe(W(a, 0, i * 0.2)),
      c = W(a, i * 0.2, i * 0.58),
      w = ee(W(a, i * 0.62, i)),
      D = xe(c),
      p = 1 - w;
    return (
      (r.rz = (-0.4 * b + 1.55 * D * (c > 0 ? 1 : 0)) * d * p),
      (r.ry = (0.25 * b - 0.75 * D) * p),
      (r.x = (0.12 * b - 0.45 * D) * p),
      (r.y = (-0.08 * b + 0.32 * D) * d * p),
      (r.rx = 0.6 * D * d * p),
      (o.trail = c > 0 && c < 1 ? Math.sin(c * Math.PI) ** 0.7 : 0),
      (o.trailDir = d),
      (o.trailT = c),
      { pose: r, parts: o }
    );
  }
  if (t.type === "cycle") {
    const d = de(a, 0.24, 0.36, 0.86, i);
    return (
      (r.rx = -0.16 * d),
      (r.ry = -0.1 * d),
      (r.y = 0.04 * d),
      (o.boltRot = 1.05 * (ee(W(a, 0.32, 0.44)) - ee(W(a, 0.8, 0.9)))),
      (o.bolt = s.boltTravel * (xe(W(a, 0.44, 0.58)) - ee(W(a, 0.66, 0.8)))),
      { pose: r, parts: o }
    );
  }
  if (t.type === "inspect") {
    if (s.melee) {
      const c = de(a, 0, 0.35, 2.1, 2.6);
      return (
        (r.ry = -0.7 * c),
        (r.rx = Math.PI * 2 * ee(W(a, 0.9, 1.7)) + 0.4 * c),
        (r.y = 0.15 * c),
        (r.z = 0.6 * de(a, 0.8, 1.1, 1.5, 1.9)),
        l === "folder" &&
          (o.blade =
            Math.PI * 0.96 * (ee(W(a, 0.35, 0.6)) - xe(W(a, 1.25, 1.36)))),
        { pose: r, parts: o }
      );
    }
    const d = de(a, 0, 0.55, 1.45, 1.85),
      b = de(a, 1.65, 2.2, 2.75, i - 0.05);
    if (
      ((r.ry = -0.8 * d + 2.5 * b),
      (r.rx = -0.35 * d + 0.25 * b),
      (r.y = 0.12 * d + 0.08 * b),
      (r.z = 0.4 * d),
      u)
    ) {
      const c = de(a, 0.72, 0.9, 1.1, 1.22);
      ((o.handle = (s.handleTravel ?? 0) * 0.42 * c),
        (o.bolt = (s.boltTravel ?? 0) * 0.5 * c),
        (o.magTap = ke(a, 2.15, 0.25)));
    } else
      y
        ? (o.slide = 14 * de(a, 0.78, 0.92, 1.1, 1.2))
        : l === "bolt" &&
          ((o.boltRot = 1.05 * (ee(W(a, 0.72, 0.85)) - ee(W(a, 1.45, 1.55)))),
          (o.bolt = 45 * (ee(W(a, 0.9, 1.05)) - ee(W(a, 1.25, 1.4)))));
    return { pose: r, parts: o };
  }
  if (t.type === "reload") {
    const d = de(a, 0, y ? 0.18 : 0.28, i - (y ? 0.32 : 0.42), i - 0.04);
    y
      ? ((r.rx = -0.4 * d),
        (r.rz = 0.28 * d),
        (r.y = 0.14 * d),
        (r.ry = -0.2 * d))
      : l === "bolt"
        ? ((r.rx = -0.38 * d),
          (r.rz = 0.07 * d),
          (r.ry = -0.25 * d),
          (r.y = 0.08 * d))
        : ((r.rx = -0.5 * d),
          (r.rz = 0.13 * d),
          (r.ry = -0.15 * d),
          (r.y = 0.14 * d),
          (r.x = -0.04 * d));
    const b = y
      ? { out0: 0.18, out1: 0.44, in0: 0.56, in1: 0.94, seat: 1.02 }
      : l === "bolt"
        ? { out0: 0.62, out1: 0.98, in0: 1.12, in1: 1.6, seat: 1.72 }
        : { out0: 0.3, out1: 0.64, in0: 0.76, in1: 1.2, seat: 1.32 };
    if (
      (a < b.out1
        ? ((o.mag = 280 * _s(W(a, b.out0, b.out1))), (o.magVisible = !0))
        : a < b.in0
          ? (o.magVisible = !1)
          : ((o.mag =
              250 * (1 - xe(W(a, b.in0, b.in1))) +
              (a < b.seat ? 18 * (1 - W(a, b.in1, b.seat)) : 0)),
            (o.magVisible = !0)),
      (r.y -= 0.035 * ke(a, b.seat - 0.06, 0.18)),
      (r.rz -= 0.03 * ke(a, b.seat - 0.06, 0.18)),
      u && t.empty)
    ) {
      const c = ee(W(a, 1.45, 1.68)),
        w = W(a, 1.86, 1.91);
      ((o.handle = (s.handleTravel ?? 0) * c * (1 - w)),
        (o.bolt = (s.boltTravel ?? 0) * (1 - w)),
        (r.ry += 0.22 * de(a, 1.36, 1.55, 1.9, 2.15)),
        (r.rx -= 0.12 * de(a, 1.36, 1.55, 1.9, 2.15)),
        (r.x -= 0.03 * ke(a, 1.86, 0.15)));
    }
    return (
      y &&
        (t.empty && (o.slide = s.boltTravel * (1 - W(a, 1.14, 1.19))),
        (r.x -= 0.03 * ke(a, 1.14, 0.15))),
      l === "bolt" &&
        ((o.boltRot = 1.05 * (ee(W(a, 0.15, 0.32)) - ee(W(a, 2.14, 2.3)))),
        (o.bolt =
          s.boltTravel * (xe(W(a, 0.34, 0.52)) - ee(W(a, 1.94, 2.12))))),
      { pose: r, parts: o }
    );
  }
  return { pose: r, parts: o };
}
function rt({
  weapon: s,
  bus: t,
  fx: a,
  baseYaw: n = 0,
  still: r = !1,
  anchor: o = "center",
  showHands: l = !0,
}) {
  const i = Es[s.id],
    u = f.useRef(null),
    y = f.useRef(null),
    d = f.useRef(null),
    b = f.useRef(null),
    c = f.useRef(null),
    w = f.useRef({}),
    D = f.useRef(null),
    p = f.useCallback(
      (G) => (F) => {
        F &&
          ((F.userData.restPos = F.userData.restPos ?? F.position.clone()),
          (F.userData.restRot = F.userData.restRot ?? F.rotation.clone()),
          (w.current[G] = F));
      },
      [],
    );
  D.current ||
    (D.current = {
      clip: null,
      seen: { ...t.current.seq },
      cuesFired: new Set(),
      spring: { p: je(), v: je() },
      shot: -1,
      shotEmpty: !1,
      locked: !1,
      blendFrom: null,
      blendAt: -1,
      lastPose: je(),
      pendingEject: [],
      startClip: r ? null : "draw",
      modeFlip: 0,
      spinVel: 0,
      heat: 0,
      lastShot: -9,
    });
  const R = f.useMemo(() => {
    const [G, F] = s.magAxis ?? [0, -1],
      P = Math.hypot(G, F);
    return [G / P, F / P];
  }, [s]);
  (f.useEffect(() => {
    a.current?.clear?.();
  }, [s.id, a]),
    qe(({ clock: G }, F) => {
      const P = G.elapsedTime,
        h = D.current,
        z = t.current,
        x = Math.min(F, 1 / 30),
        m = () => w.current,
        v = (T, U = {}) => {
          ((h.blendFrom = { ...h.lastPose }), (h.blendAt = P));
          const H = { type: T, start: P, ...U };
          ((H.duration = Qs(s, H)),
            (H.cues = Ks(s, H)),
            (h.clip = H),
            (h.cuesFired = new Set()));
        };
      if (
        (h.startClip && (v(h.startClip), (h.startClip = null)),
        z.seq.reload !== h.seen.reload &&
          ((h.seen.reload = z.seq.reload),
          v("reload", { empty: z.reloadEmpty })),
        z.seq.inspect !== h.seen.inspect &&
          ((h.seen.inspect = z.seq.inspect), v("inspect")),
        z.seq.mode !== h.seen.mode &&
          ((h.seen.mode = z.seq.mode),
          (h.modeFlip = 1 - h.modeFlip),
          (!h.clip || h.clip.type === "inspect") && v("mode")),
        z.seq.fire !== h.seen.fire)
      ) {
        const T = Math.max(1, Math.min(4, z.seq.fire - h.seen.fire));
        if (((h.seen.fire = z.seq.fire), s.melee))
          v("melee", { variant: z.seq.fire });
        else {
          (h.clip &&
            (h.clip.type === "inspect" ||
              h.clip.type === "draw" ||
              h.clip.type === "mode") &&
            ((h.blendFrom = { ...h.lastPose }),
            (h.blendAt = P),
            (h.clip = null)),
            (h.shot = P),
            (h.lastShot = P),
            (h.shotEmpty = z.fireEmpty));
          const U = s.recoil,
            H = h.spring.v;
          if (
            ((H.x -= U.kick * 38 * T),
            (H.rz += U.rise * 38 * T),
            (H.rx += (Math.random() - 0.5) * U.roll * 60),
            (H.ry += (Math.random() - 0.5) * U.yaw * 60),
            (H.y += U.rise * 4),
            d.current && a.current?.shot(P, s, d.current),
            s.action === "rotary")
          )
            for (let ue = 0; ue < T; ue += 1)
              h.pendingEject.push(P + 0.01 + ue * 0.01);
          else
            s.action === "bolt"
              ? (v("cycle"), h.pendingEject.push(P + 0.56))
              : h.pendingEject.push(P + 0.012);
          h.shotEmpty &&
            (s.action === "pistol" ||
              s.action === "deagle" ||
              s.action === "ar") &&
            (h.locked = !0);
        }
      }
      h.pendingEject = h.pendingEject.filter((T) =>
        P < T ? !0 : (b.current && a.current?.eject(P, s, b.current), !1),
      );
      let N = je(),
        M = {};
      const k = h.clip;
      if (k) {
        const T = P - k.start;
        for (const [U, H] of k.cues)
          T >= U &&
            !h.cuesFired.has(U) &&
            (h.cuesFired.add(U), J.playMech(H, s));
        T >= k.duration
          ? (k.type === "reload" && (h.locked = !1),
            (h.blendFrom = { ...h.lastPose }),
            (h.blendAt = P),
            (h.clip = null))
          : (({ pose: N, parts: M } = Xs(s, k, T)),
            k.type === "reload" && k.empty && T > 1.2 && (h.locked = !1));
      }
      const K = h.spring,
        q = 260,
        _ = 2 * Math.sqrt(q) * 0.72;
      for (const T in K.p) {
        const U = -q * K.p[T] - _ * K.v[T];
        ((K.v[T] += U * x), (K.p[T] += K.v[T] * x));
      }
      const X = je();
      if (
        ((X.y = Math.sin(P * 1.25) * 0.012),
        (X.rz = Math.sin(P * 0.85 + 1) * 0.006),
        (X.rx = Math.sin(P * 0.6) * 0.01),
        (X.ry = Math.sin(P * 0.45) * 0.012),
        s.action === "rotary")
      ) {
        const T = z.trigger ? 1 : 0,
          U = T ? 2.6 : 0.9;
        ((h.spinVel += (T - h.spinVel) * Math.min(1, x * U)),
          m().spin && (m().spin.rotation.x += h.spinVel * x * 26));
        const H = P - h.lastShot < 0.08;
        ((h.heat = Math.max(
          0,
          Math.min(1, h.heat + (H ? x * 0.15 : -x * 0.1)),
        )),
          (bt.emissiveIntensity = h.heat ** 1.8 * 1.8),
          H
            ? ((X.x += (Math.random() - 0.5) * 0.018),
              (X.y += (Math.random() - 0.5) * 0.022),
              (X.rz += (Math.random() - 0.5) * 0.01),
              (X.ry += (Math.random() - 0.5) * 0.008))
            : h.spinVel > 0.05 &&
              (X.y += (Math.random() - 0.5) * 0.004 * h.spinVel));
      }
      let se = at(at(r ? je() : X, N), K.p);
      if (h.blendFrom) {
        const T = ee(W(P, h.blendAt, h.blendAt + 0.16));
        ((se = Us(h.blendFrom, se, T)), T >= 1 && (h.blendFrom = null));
      }
      h.lastPose = se;
      const ae = y.current;
      ae &&
        (ae.position.set(se.x, se.y, se.z),
        ae.rotation.set(se.rx, se.ry + n, se.rz));
      const V = w.current,
        Q = P - h.shot,
        Z =
          s.action === "pistol" ? 0.045 : s.action === "deagle" ? 0.09 : 0.065,
        ye =
          Q >= 0 && Q < Z
            ? Q / Z < 0.35
              ? Q / Z / 0.35
              : 1 - (Q / Z - 0.35) / 0.65
            : 0,
        te = h.locked && Q >= Z * 0.35 ? 1 : ye;
      if (V.slide) {
        const T = M.slide ?? s.boltTravel * te;
        V.slide.position.x = V.slide.userData.restPos.x - T;
      }
      if (V.hammer) {
        const T = Q >= 0 && Q < 0.03 ? 1 : 0,
          U = M.slide ?? s.boltTravel * te;
        V.hammer.rotation.z = -0.95 * T + 0.25 * (U / s.boltTravel);
      }
      if (V.bolt) {
        let T = M.bolt;
        (T === void 0 && (T = s.action === "bolt" ? 0 : s.boltTravel * te),
          (V.bolt.position.x = V.bolt.userData.restPos.x - T));
      }
      if (V.handle) {
        let T = M.handle;
        (T === void 0 && (T = s.action === "ak" ? s.handleTravel * ye : 0),
          (V.handle.position.x = V.handle.userData.restPos.x - T));
      }
      if (
        (V.boltHandle && (V.boltHandle.rotation.x = M.boltRot ?? 0),
        V.blade && (V.blade.rotation.z = M.blade ?? 0),
        V.selector)
      ) {
        const T = h.modeFlip ? (s.action === "ak" ? -0.09 : 0.9) : 0;
        V.selector.rotation.z +=
          (T - V.selector.rotation.z) * Math.min(1, x * 18);
      }
      if (V.mag) {
        const T = (M.mag ?? 0) - (M.magTap ?? 0) * 6;
        ((V.mag.position.x = V.mag.userData.restPos.x + R[0] * T),
          (V.mag.position.y = V.mag.userData.restPos.y + R[1] * T),
          (V.mag.rotation.z =
            V.mag.userData.restRot.z +
            (M.mag ? (Math.min(M.mag, 250) / 250) * 0.25 : 0)),
          (V.mag.visible = M.magVisible ?? !0));
      }
      if (c.current) {
        const T = M.trail ?? 0;
        ((c.current.visible = T > 0.02),
          (c.current.material.opacity = T * 0.75),
          c.current.rotation.set(
            0.3 * (M.trailDir ?? 1),
            -0.3,
            -0.9 * (M.trailDir ?? 1) +
              (M.trailT ?? 0) * 1.6 * (M.trailDir ?? 1),
          ));
      }
    }));
  const S = s.scale,
    [I, $] = s.center;
  return e.jsx("group", {
    ref: u,
    position: o === "grip" ? [0, 0, 0] : [-I * S, -$ * S, 0],
    children: e.jsxs("group", {
      ref: y,
      children: [
        e.jsxs("group", {
          scale: S,
          children: [
            i && e.jsx(i, { reg: p }),
            l && e.jsx(Is, { hands: s.hands }),
            s.muzzle &&
              e.jsx("group", {
                ref: d,
                position: [s.muzzle[0], s.muzzle[1], 0],
              }),
            s.eject && e.jsx("group", { ref: b, position: s.eject }),
          ],
        }),
        s.melee &&
          e.jsxs("mesh", {
            ref: c,
            visible: !1,
            position: [0.4, 0, 0.1],
            children: [
              e.jsx("torusGeometry", {
                args: [0.95, 0.025, 4, 36, Math.PI * 0.75],
              }),
              e.jsx("meshBasicMaterial", {
                color: s.swing.color,
                transparent: !0,
                opacity: 0,
                toneMapped: !1,
                depthWrite: !1,
                blending: Me,
              }),
            ],
          }),
      ],
    }),
  });
}
function ze(s, t) {
  const a = document.createElement("canvas");
  ((a.width = s[0]), (a.height = s[1]), t(a.getContext("2d"), s[0], s[1]));
  const n = new Xt(a);
  return ((n.colorSpace = Yt), n);
}
function Ys() {
  return ze([256, 64], (s, t, a) => {
    s.globalCompositeOperation = "lighter";
    const n = (r, o, l, i) => {
      const u = s.createRadialGradient(r, a / 2, 1, r, a / 2, o);
      (u.addColorStop(0, `rgba(255,250,225,${i})`),
        u.addColorStop(0.25, `rgba(255,205,110,${i * 0.85})`),
        u.addColorStop(0.6, `rgba(255,120,30,${i * 0.35})`),
        u.addColorStop(1, "rgba(255,80,0,0)"),
        s.save(),
        s.translate(r, a / 2),
        s.scale(1, l / o),
        s.translate(-r, -a / 2),
        (s.fillStyle = u),
        s.fillRect(0, 0, t, a),
        s.restore());
    };
    (n(10, 90, 26, 1),
      n(70, 80, 18, 0.75),
      n(140, 70, 12, 0.55),
      n(200, 50, 8, 0.35));
  });
}
function Zs() {
  return ze([128, 128], (s, t, a) => {
    ((s.globalCompositeOperation = "lighter"), s.translate(t / 2, a / 2));
    for (let r = 0; r < 5; r += 1) {
      (s.save(), s.rotate((r / 5) * Math.PI * 2));
      const o = s.createLinearGradient(0, 0, 0, -60);
      (o.addColorStop(0, "rgba(255,245,210,0.95)"),
        o.addColorStop(0.4, "rgba(255,170,70,0.6)"),
        o.addColorStop(1, "rgba(255,90,10,0)"),
        (s.fillStyle = o),
        s.beginPath(),
        s.moveTo(-9, 0),
        s.quadraticCurveTo(-5, -34, 0, -60),
        s.quadraticCurveTo(5, -34, 9, 0),
        s.fill(),
        s.restore());
    }
    const n = s.createRadialGradient(0, 0, 0, 0, 0, 26);
    (n.addColorStop(0, "rgba(255,255,240,1)"),
      n.addColorStop(1, "rgba(255,190,90,0)"),
      (s.fillStyle = n),
      s.fillRect(-64, -64, 128, 128));
  });
}
function Js() {
  return ze([256, 256], (s, t, a) => {
    const n = s.createRadialGradient(t / 2, a / 2, 0, t / 2, a / 2, t / 2);
    (n.addColorStop(0, "rgba(235,235,230,0.22)"),
      n.addColorStop(0.45, "rgba(225,225,220,0.1)"),
      n.addColorStop(1, "rgba(210,210,205,0)"),
      (s.fillStyle = n),
      s.fillRect(0, 0, t, a));
    for (let r = 0; r < 70; r += 1) {
      const o = Math.random() * Math.PI * 2,
        l = Math.random() * t * 0.32,
        i = t / 2 + Math.cos(o) * l,
        u = a / 2 + Math.sin(o) * l,
        y = 10 + Math.random() * 34,
        d = s.createRadialGradient(i, u, 0, i, u, y);
      (d.addColorStop(0, `rgba(245,245,240,${0.12 + Math.random() * 0.16})`),
        d.addColorStop(1, "rgba(220,220,215,0)"),
        (s.fillStyle = d),
        s.fillRect(0, 0, t, a));
    }
  });
}
function ea(s) {
  let t = s * 9301 + 49297;
  const a = () => ((t = (t * 9301 + 49297) % 233280), t / 233280);
  return ze([256, 256], (n, r, o) => {
    const l = r / 2,
      i = o / 2,
      u = n.createRadialGradient(l, i, 8, l, i, 70);
    (u.addColorStop(0, "rgba(40,34,28,0.55)"),
      u.addColorStop(0.45, "rgba(70,62,52,0.25)"),
      u.addColorStop(1, "rgba(90,80,70,0)"),
      (n.fillStyle = u),
      n.fillRect(0, 0, r, o),
      (n.lineCap = "round"));
    const y = (c, w, D, p, R, S) => {
        let I = c,
          $ = w;
        (n.beginPath(), n.moveTo(I, $));
        const G = 5 + Math.floor(a() * 4);
        for (let F = 0; F < G; F += 1) {
          D += (a() - 0.5) * 0.7;
          const P = p / G;
          ((I += Math.cos(D) * P),
            ($ += Math.sin(D) * P),
            n.lineTo(I, $),
            S > 0 &&
              a() < 0.3 &&
              (n.stroke(),
              y(I, $, D + (a() - 0.5) * 1.6, p * 0.45, R * 0.6, S - 1),
              n.beginPath(),
              n.moveTo(I, $)));
        }
        ((n.strokeStyle = "rgba(10,9,8,0.95)"),
          (n.lineWidth = R * 1.5),
          n.stroke(),
          (n.strokeStyle = "rgba(255,250,240,0.35)"),
          (n.lineWidth = Math.max(0.6, R * 0.35)),
          n.stroke());
      },
      d = 7 + Math.floor(a() * 6);
    for (let c = 0; c < d; c += 1)
      y(
        l,
        i,
        (c / d) * Math.PI * 2 + a() * 0.5,
        50 + a() * 70,
        2.2 + a() * 1.4,
        2,
      );
    n.beginPath();
    for (let c = 0; c <= 16; c += 1) {
      const w = (c / 16) * Math.PI * 2,
        D = 15 + a() * 9,
        p = l + Math.cos(w) * D,
        R = i + Math.sin(w) * D;
      c ? n.lineTo(p, R) : n.moveTo(p, R);
    }
    n.closePath();
    const b = n.createRadialGradient(l, i, 2, l, i, 24);
    (b.addColorStop(0, "rgba(150,140,126,1)"),
      b.addColorStop(1, "rgba(205,195,180,0.95)"),
      (n.fillStyle = b),
      n.fill(),
      n.beginPath());
    for (let c = 0; c <= 12; c += 1) {
      const w = (c / 12) * Math.PI * 2,
        D = 7 + a() * 3,
        p = l + Math.cos(w) * D,
        R = i + Math.sin(w) * D;
      c ? n.lineTo(p, R) : n.moveTo(p, R);
    }
    (n.closePath(), (n.fillStyle = "rgba(6,5,4,1)"), n.fill());
  });
}
function ta() {
  return ze([128, 128], (s, t, a) => {
    const n = s.createRadialGradient(t / 2, a / 2, 0, t / 2, a / 2, t / 2);
    (n.addColorStop(0, "rgba(255,230,170,0.9)"),
      n.addColorStop(0.3, "rgba(255,160,60,0.35)"),
      n.addColorStop(1, "rgba(255,120,30,0)"),
      (s.fillStyle = n),
      s.fillRect(0, 0, t, a));
  });
}
function sa() {
  return ze([32, 32], (s) => {
    const t = s.createRadialGradient(16, 16, 0, 16, 16, 16);
    (t.addColorStop(0, "rgba(255,250,220,1)"),
      t.addColorStop(0.3, "rgba(255,190,90,0.9)"),
      t.addColorStop(1, "rgba(255,120,20,0)"),
      (s.fillStyle = t),
      s.fillRect(0, 0, 32, 32));
  });
}
const Be = 72,
  Te = (navigator.hardwareConcurrency || 4) < 4 ? 32 : 64,
  $e = 96;
let We = -1.15;
const ve = 48,
  nt = 48,
  He = 2,
  aa = -12,
  me = new B(),
  oe = new Ce(),
  he = new B(),
  _e = new B(),
  De = new B(),
  ie = new Wt(),
  ra = f.forwardRef(function ({ floor: t = -1.15, impacts: a = !1 }, n) {
    We = t;
    const r = f.useMemo(() => {
        const c = Ys(),
          w = Zs(),
          D = Js(),
          p = sa(),
          R = new Ye({
            map: ta(),
            transparent: !0,
            opacity: 0,
            blending: Me,
            depthWrite: !1,
            toneMapped: !1,
          }),
          S = (q) =>
            new Se({
              map: q,
              transparent: !0,
              opacity: 0,
              blending: Me,
              depthWrite: !1,
              toneMapped: !1,
              side: Ne,
            }),
          I = new Ve(1, 1).translate(0.5, 0, 0),
          $ = new Ht(1, 1, 1, 10).rotateZ(Math.PI / 2),
          G = new le({ color: "#d4a84c", metalness: 0.95, roughness: 0.25 }),
          F = new Ze();
        F.setAttribute("position", new Oe(new Float32Array($e * 3), 3));
        const P = new _t({
            map: p,
            size: 0.08,
            transparent: !0,
            blending: Me,
            depthWrite: !1,
            toneMapped: !1,
            color: "#ffd08a",
          }),
          h = Array.from({ length: Te }, () => {
            const q = new Ut(
              new Ye({
                map: D,
                transparent: !0,
                opacity: 0,
                depthWrite: !1,
                color: "#e2e0d8",
              }),
            );
            return ((q.visible = !1), q);
          }),
          z = new Ve(1, 1).translate(0.5, 0, 0),
          x = new Se({
            color: "#ffd9a0",
            transparent: !0,
            opacity: 0,
            blending: Me,
            depthWrite: !1,
            toneMapped: !1,
            side: Ne,
          }),
          m = [1, 2, 3].map(
            (q) =>
              new Se({
                map: ea(q),
                transparent: !0,
                opacity: 0,
                depthWrite: !1,
                toneMapped: !1,
              }),
          ),
          v = Array.from({ length: nt }, (q, _) => {
            const X = new Qt(new Ve(1, 1), m[_ % 3].clone());
            return ((X.visible = !1), (X.renderOrder = -1), X);
          }),
          N = D,
          M = new Ze();
        (M.setAttribute("position", new Oe(new Float32Array(ve * 4 * 3), 3)),
          M.setAttribute("color", new Oe(new Float32Array(ve * 4 * 3), 3)));
        const k = [];
        for (let q = 0; q < ve; q += 1) {
          const _ = q * 4;
          k.push(_, _ + 1, _ + 2, _ + 2, _ + 1, _ + 3);
        }
        M.setIndex(k);
        const K = new Se({
          vertexColors: !0,
          transparent: !0,
          blending: Me,
          depthWrite: !1,
          toneMapped: !1,
          side: Ne,
        });
        return {
          streakGeo: M,
          streakMat: K,
          holes: v,
          dustTex: N,
          glowMat: R,
          flameSide: S(c),
          flameTop: S(c),
          star: S(w),
          flameGeo: I,
          shellGeo: $,
          shellMat: G,
          sparkGeo: F,
          sparkMat: P,
          smokeSprites: h,
          tracerGeo: z,
          tracerMat: x,
        };
      }, []),
      o = f.useRef(null),
      l = f.useRef(null),
      i = f.useRef(null),
      u = f.useRef(null),
      y = f.useRef(null);
    f.useRef([]);
    const d = f.useRef(a);
    d.current = a;
    const b = f.useRef({
      flashAt: -1,
      flash: null,
      shells: [],
      smoke: [],
      sparks: [],
      tracers: [],
      streaks: [],
      holes: [],
      holeIndex: 0,
      recentShots: [],
      shellIndex: 0,
      lastCasingSound: 0,
      shotCount: 0,
    });
    return (
      f.useImperativeHandle(
        n,
        () => ({
          shot(c, w, D) {
            const p = b.current,
              R = w.flash;
            (D.getWorldPosition(me),
              D.getWorldQuaternion(oe),
              he.set(1, 0, 0).applyQuaternion(oe),
              (p.flashAt = c),
              (p.shotCount += 1),
              (p.flash = {
                f: R,
                len: R.length * (0.75 + Math.random() * 0.45),
                width: R.width * (0.85 + Math.random() * 0.3),
                star: R.star * (0.8 + Math.random() * 0.4),
                spin: Math.random() * Math.PI * 2,
              }));
            const S = o.current;
            (S.position.copy(me),
              S.quaternion.copy(oe),
              l.current.rotation.set(0, Math.PI / 2, p.flash.spin),
              i.current && i.current.color.set(R.color));
            for (let h = 0; h < (R.sparks ?? 0); h += 1) {
              const z = new B(
                  (Math.random() - 0.5) * 0.6,
                  (Math.random() - 0.5) * 0.6,
                  (Math.random() - 0.5) * 0.6,
                ),
                x = he
                  .clone()
                  .multiplyScalar(3 + Math.random() * 5)
                  .add(z.applyQuaternion(oe));
              (R.brake &&
                x.add(
                  new B(
                    0,
                    0,
                    (Math.random() > 0.5 ? 1 : -1) * 2,
                  ).applyQuaternion(oe),
                ),
                p.sparks.push({
                  start: c,
                  life: 0.06 + Math.random() * 0.1,
                  p: me.clone(),
                  v: x,
                }));
            }
            p.sparks.length > $e && p.sparks.splice(0, p.sparks.length - $e);
            const I = w.suppressed,
              $ = (R.length ?? 0.8) + (R.brake ? 0.6 : 0),
              G =
                w.action === "rotary"
                  ? p.shotCount % 2
                    ? 2
                    : 1
                  : I
                    ? 2
                    : R.brake
                      ? 7
                      : 5;
            for (let h = 0; h < G; h += 1) {
              const z =
                  0.4 + (h / G) * 2.2 * Math.min(1.4, $) + Math.random() * 0.4,
                x = he.clone().multiplyScalar(z);
              (R.brake &&
                x.add(
                  new B(
                    0,
                    0.15,
                    (h % 2 ? 1 : -1) * (0.9 + Math.random() * 0.8),
                  ).applyQuaternion(oe),
                ),
                (x.x += (Math.random() - 0.5) * 0.35),
                (x.y += 0.15 + Math.random() * 0.3),
                (x.z += (Math.random() - 0.5) * 0.35),
                p.smoke.push({
                  start: c,
                  life: 1.6 + Math.random() * 1.4,
                  p: me.clone().addScaledVector(he, 0.04 + (h / G) * 0.35),
                  v: x,
                  size: (0.22 + Math.random() * 0.26) * (0.75 + $ * 0.35),
                  grow: 3.4 + Math.random() * 1.8,
                  spin: (Math.random() - 0.5) * 1.4,
                  opacity:
                    (w.action === "rotary" || I ? 0.3 : 0.62) *
                    (d.current ? 0.32 : 1),
                  warm: 1,
                }));
            }
            ((p.wispUntil = c + (I ? 2.2 : 1.6) * (d.current ? 0.6 : 1)),
              (p.wispFrom = { p: me.clone(), dir: he.clone() }),
              p.smoke.length > Te && p.smoke.splice(0, p.smoke.length - Te));
            let F = null;
            if (d.current) {
              ((p.recentShots = p.recentShots.filter((v) => c - v < 0.6)),
                p.recentShots.push(c));
              const h = Math.min(
                  0.55,
                  0.02 +
                    p.recentShots.length *
                      (w.action === "rotary" ? 0.018 : 0.035),
                ),
                z = Math.random() * Math.PI * 2,
                x = Math.sqrt(Math.random()) * h;
              F = new B(
                Math.cos(z) * x * 2.4,
                (Math.sin(z) * x + p.recentShots.length * 0.015) * 2.4,
                aa,
              );
              const m =
                w.action === "rotary" ||
                w.action === "bolt" ||
                w.action === "deagle"
                  ? 1.35
                  : 1;
              ((p.holes[p.holeIndex % nt] = {
                start: c + 0.04,
                p: F.clone(),
                size: (1.45 + Math.random() * 0.6) * m,
                rot: Math.random() * Math.PI * 2,
              }),
                (p.holeIndex += 1),
                window.__fxDebug && (window.__holes = p.holes),
                p.smoke.push({
                  start: c + 0.04,
                  life: 0.9,
                  p: F.clone().add(new B(0, 0, 0.1)),
                  v: new B((Math.random() - 0.5) * 0.9, 0.8, 1.1),
                  size: 0.5 * m,
                  grow: 3,
                  spin: 1,
                  opacity: 0.4,
                  warm: 0,
                  dust: !0,
                }));
              for (let v = 0; v < 5; v += 1)
                p.sparks.push({
                  start: c + 0.04,
                  life: 0.2 + Math.random() * 0.15,
                  p: F.clone(),
                  v: new B(
                    (Math.random() - 0.5) * 7,
                    Math.random() * 6,
                    2 + Math.random() * 4,
                  ),
                });
            }
            if (!w.melee) {
              const h =
                  w.action === "rotary"
                    ? 2
                    : w.action === "pistol" || w.action === "deagle"
                      ? 0
                      : 3,
                z = h > 0 && p.shotCount % h === 0,
                x = new B(
                  (Math.random() - 0.5) * 0.02,
                  (Math.random() - 0.5) * 0.02,
                  (Math.random() - 0.5) * 0.02,
                ),
                m = me.clone();
              w.action === "rotary" &&
                m.add(
                  new B(
                    0,
                    (Math.random() - 0.5) * 0.12,
                    (Math.random() - 0.5) * 0.12,
                  ).applyQuaternion(oe),
                );
              const v = F
                ? F.clone()
                : m.clone().addScaledVector(he.clone().add(x).normalize(), 40);
              (p.streaks.push({
                start: c,
                from: m,
                to: v,
                len: m.distanceTo(v),
                speed: (z ? 110 : 190) / (window.__fxSlow || 1),
                tail: z ? 5 : 7,
                width: z ? (w.action === "rotary" ? 0.06 : 0.045) : 0.022,
                color: z ? [1, 0.6, 0.2] : [0.6, 0.58, 0.52],
                life: (z ? 0.16 : 0.1) * (window.__fxSlow || 1),
              }),
                p.streaks.length > ve &&
                  p.streaks.splice(0, p.streaks.length - ve));
            }
          },
          eject(c, w, D) {
            const p = b.current;
            (D.getWorldPosition(me), D.getWorldQuaternion(oe));
            const [R, S, I] = w.ejectVel;
            (he.set(1, 0, 0).applyQuaternion(oe),
              _e.set(0, 1, 0).applyQuaternion(oe),
              De.set(0, 0, 1).applyQuaternion(oe));
            const $ = new B()
                .addScaledVector(he, R * (0.8 + Math.random() * 0.4))
                .addScaledVector(_e, S * (0.85 + Math.random() * 0.3))
                .addScaledVector(De, I * (0.85 + Math.random() * 0.3)),
              G = {
                start: c,
                p: me.clone(),
                v: $,
                q: oe.clone(),
                spin: new B(
                  (Math.random() - 0.5) * 30,
                  18 + Math.random() * 20,
                  (Math.random() - 0.5) * 30,
                ),
                rot: new Kt(),
                size: w.shell,
                bounced: 0,
                rest: !1,
              };
            ((p.shells[p.shellIndex % Be] = G),
              (p.shellIndex += 1),
              (!w.suppressed || Math.random() > 0.4) &&
                p.smoke.push({
                  start: c,
                  life: 1.1,
                  p: me.clone(),
                  v: new B(0, 0.35, 0).addScaledVector(De, 0.3),
                  size: 0.16,
                  grow: 2.6,
                  spin: 0.5,
                  opacity: w.suppressed ? 0.32 : 0.22,
                  warm: 0,
                }));
          },
          clear() {
            const c = b.current;
            ((c.sparks = []),
              (c.smoke = []),
              (c.tracers = []),
              (c.streaks = []));
          },
        }),
        [],
      ),
      qe((c, w) => {
        const { clock: D } = c,
          p = D.elapsedTime,
          R = Math.min(w, 1 / 30),
          S = b.current,
          I = p - S.flashAt,
          $ = window.__fxHold || 0.06,
          G = S.flash && I >= 0 && I < $,
          F = o.current;
        if (F)
          if (((F.visible = !!G), G)) {
            const x = window.__fxHold ? 0.9 : 1 - I / $,
              { len: m, width: v, star: N, f: M } = S.flash,
              k = 0.75 + (1 - x) * 0.5;
            (F.children[0].scale.set(m * k, v, 1),
              F.children[1].scale.set(m * k, v, 1),
              l.current.scale.setScalar(N * k),
              (r.flameSide.opacity = x),
              (r.flameTop.opacity = x),
              (r.star.opacity = x * 0.95),
              i.current && (i.current.intensity = M.intensity * 1.6 * x),
              u.current &&
                ((u.current.visible = !0),
                u.current.scale.setScalar((M.star * 2.4 + 0.3) * k),
                (r.glowMat.opacity = 0.85 * x)));
          } else
            (i.current && (i.current.intensity = 0),
              u.current && (u.current.visible = !1));
        const P = r.sparkGeo.attributes.position.array;
        let h = 0;
        S.sparks = S.sparks.filter((x) => p - x.start < x.life);
        for (const x of S.sparks) {
          const m = p - x.start;
          m < 0 ||
            ((P[h * 3] = x.p.x + x.v.x * m),
            (P[h * 3 + 1] = x.p.y + x.v.y * m - 2 * m * m),
            (P[h * 3 + 2] = x.p.z + x.v.z * m),
            (h += 1));
        }
        if (
          (r.sparkGeo.setDrawRange(0, h),
          (r.sparkGeo.attributes.position.needsUpdate = !0),
          S.wispFrom && p < S.wispUntil && p - (S.lastWisp ?? 0) > 0.07)
        ) {
          S.lastWisp = p;
          const x = S.wispUntil - p;
          (S.smoke.push({
            start: p,
            life: 1.8,
            p: S.wispFrom.p.clone().addScaledVector(S.wispFrom.dir, 0.02),
            v: new B(
              (Math.random() - 0.5) * 0.06,
              0.32 + Math.random() * 0.12,
              (Math.random() - 0.5) * 0.06,
            ),
            size: 0.07,
            grow: 3.4,
            spin: Math.random() - 0.5,
            opacity: 0.16 * Math.min(1, x),
            warm: 0,
          }),
            S.smoke.length > Te && S.smoke.splice(0, S.smoke.length - Te));
        }
        ((S.smoke = S.smoke.filter((x) => p - x.start < x.life)),
          r.smokeSprites.forEach((x, m) => {
            const v = S.smoke[m];
            if (!v) {
              x.visible = !1;
              return;
            }
            const N = p - v.start;
            if (N < 0) {
              x.visible = !1;
              return;
            }
            const M = N / v.life;
            x.visible = !0;
            const k = (1 - Math.exp(-N * 2.6)) / 2.6;
            x.position.set(
              v.p.x + v.v.x * k + Math.sin(N * 1.7 + m) * 0.03 * N,
              v.p.y + v.v.y * k + N * N * 0.06,
              v.p.z + v.v.z * k,
            );
            const K = v.size * (0.5 + (1 - Math.exp(-N * 2.2)) * (v.grow ?? 3));
            (x.scale.set(K, K, 1),
              (x.material.opacity =
                v.opacity * Math.min(1, N / 0.04) * (1 - M) ** 1.3),
              (x.material.rotation = v.spin * N));
            const q = v.warm ? Math.max(0, 1 - N / 0.25) : 0;
            v.dust
              ? x.material.color.setRGB(0.72, 0.66, 0.58)
              : x.material.color.setRGB(
                  0.88 + 0.12 * q,
                  0.87 + 0.03 * q,
                  0.84 - 0.2 * q,
                );
          }));
        {
          const x = r.streakGeo.attributes.position.array,
            m = r.streakGeo.attributes.color.array,
            v = c.camera.position;
          S.streaks = S.streaks.filter(
            (N) => p - N.start < N.life + N.len / N.speed,
          );
          for (let N = 0; N < ve; N += 1) {
            const M = S.streaks[N],
              k = N * 12;
            if (!M) {
              (x.fill(0, k, k + 12), m.fill(0, k, k + 12));
              continue;
            }
            const K = p - M.start,
              q = he.copy(M.to).sub(M.from).normalize(),
              _ = Math.min(M.len, K * M.speed),
              X = Math.max(0, _ - M.tail),
              se = Math.max(0, K - M.len / M.speed),
              ae = Math.max(0, 1 - se / M.life),
              V = Math.min(_, X + se * M.speed),
              Q = me.copy(M.from).addScaledVector(q, _),
              Z = _e.copy(M.from).addScaledVector(q, V),
              ne = De.copy(Q)
                .sub(v)
                .normalize()
                .cross(q)
                .normalize()
                .multiplyScalar(M.width),
              te = ne.clone().multiplyScalar(0.35);
            ((x[k] = Z.x - te.x),
              (x[k + 1] = Z.y - te.y),
              (x[k + 2] = Z.z - te.z),
              (x[k + 3] = Z.x + te.x),
              (x[k + 4] = Z.y + te.y),
              (x[k + 5] = Z.z + te.z),
              (x[k + 6] = Q.x - ne.x),
              (x[k + 7] = Q.y - ne.y),
              (x[k + 8] = Q.z - ne.z),
              (x[k + 9] = Q.x + ne.x),
              (x[k + 10] = Q.y + ne.y),
              (x[k + 11] = Q.z + ne.z));
            const [T, U, H] = M.color;
            ((m[k] = 0),
              (m[k + 1] = 0),
              (m[k + 2] = 0),
              (m[k + 3] = 0),
              (m[k + 4] = 0),
              (m[k + 5] = 0),
              (m[k + 6] = T * ae),
              (m[k + 7] = U * ae),
              (m[k + 8] = H * ae),
              (m[k + 9] = T * ae),
              (m[k + 10] = U * ae),
              (m[k + 11] = H * ae));
          }
          ((r.streakGeo.attributes.position.needsUpdate = !0),
            (r.streakGeo.attributes.color.needsUpdate = !0));
        }
        r.holes.forEach((x, m) => {
          const v = S.holes[m],
            N = v ? p - v.start : -1;
          if (!v || N < 0 || N > He) {
            x.visible = !1;
            return;
          }
          ((x.visible = !0), x.position.copy(v.p), x.rotation.set(0, 0, v.rot));
          const M = Math.min(1, N / 0.05);
          (x.scale.setScalar(v.size * (0.8 + 0.2 * M)),
            (x.material.opacity = N > He - 0.4 ? (He - N) / 0.4 : 1));
        });
        const z = y.current;
        if (z) {
          for (let x = 0; x < Be; x += 1) {
            const m = S.shells[x],
              v = m ? p - m.start : 99;
            if (!m || v > 2.4) {
              (ie.position.set(0, -999, 0),
                ie.scale.setScalar(0),
                ie.updateMatrix(),
                z.setMatrixAt(x, ie.matrix));
              continue;
            }
            m.rest ||
              ((m.v.y -= 9.8 * 0.9 * R),
              m.p.addScaledVector(m.v, R),
              (m.rot.x += m.spin.x * R),
              (m.rot.y += m.spin.y * R),
              (m.rot.z += m.spin.z * R),
              m.p.y < We &&
                m.v.y < 0 &&
                ((m.p.y = We),
                (m.v.y *= -0.38),
                (m.v.x *= 0.55),
                (m.v.z *= 0.55),
                m.spin.multiplyScalar(0.5),
                (m.bounced += 1),
                m.bounced === 1 &&
                  p - S.lastCasingSound > 0.05 &&
                  ((S.lastCasingSound = p),
                  J.playCasing(m.size.radius > 0.04 ? 0.5 : 0.36)),
                (m.bounced > 3 || Math.abs(m.v.y) < 0.25) &&
                  ((m.rest = !0),
                  (m.rot.x =
                    (Math.PI / 2) * Math.round(m.rot.x / (Math.PI / 2))))));
            const N = v > 1.9 ? Math.max(0, 1 - (v - 1.9) / 0.5) : 1;
            (ie.position.copy(m.p),
              ie.quaternion.copy(m.q),
              ie.rotateX(m.rot.x),
              ie.rotateY(m.rot.y),
              ie.rotateZ(m.rot.z),
              ie.scale.set(
                m.size.length * N,
                m.size.radius * N,
                m.size.radius * N,
              ),
              ie.updateMatrix(),
              z.setMatrixAt(x, ie.matrix));
          }
          z.instanceMatrix.needsUpdate = !0;
        }
      }),
      e.jsxs("group", {
        children: [
          e.jsxs("group", {
            ref: o,
            visible: !1,
            children: [
              e.jsx("mesh", { geometry: r.flameGeo, material: r.flameSide }),
              e.jsx("mesh", {
                geometry: r.flameGeo,
                material: r.flameTop,
                rotation: [Math.PI / 2, 0, 0],
              }),
              e.jsx("mesh", {
                ref: l,
                material: r.star,
                children: e.jsx("planeGeometry", { args: [1, 1] }),
              }),
              e.jsx("sprite", {
                ref: u,
                material: r.glowMat,
                visible: !1,
                position: [0.05, 0, 0],
              }),
              e.jsx("pointLight", {
                ref: i,
                intensity: 0,
                distance: 4,
                decay: 2,
                position: [0.15, 0, 0],
              }),
            ],
          }),
          e.jsx("points", {
            geometry: r.sparkGeo,
            material: r.sparkMat,
            frustumCulled: !1,
          }),
          r.smokeSprites.map((c, w) => e.jsx("primitive", { object: c }, w)),
          r.holes.map((c, w) => e.jsx("primitive", { object: c }, `h${w}`)),
          e.jsx("mesh", {
            geometry: r.streakGeo,
            material: r.streakMat,
            frustumCulled: !1,
          }),
          e.jsx("instancedMesh", {
            ref: y,
            args: [r.shellGeo, r.shellMat, Be],
            frustumCulled: !1,
          }),
        ],
      })
    );
  }),
  Tt = typeof window < "u" && matchMedia("(pointer: coarse)").matches,
  Fe = (() => {
    const s = navigator.hardwareConcurrency || 4,
      t = navigator.deviceMemory || 4,
      a = window.devicePixelRatio || 1,
      n =
        /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
      r = s >= 6 && t >= 4 ? "high" : s >= 4 ? "mid" : "low",
      o = n ? "high" : r;
    return {
      cores: s,
      memory: t,
      dpr: a,
      isIOS: n,
      level: o,
      maxDpr: Math.min(a, o === "high" ? 1.75 : o === "mid" ? 1.5 : 1.15),
    };
  })();
function Le() {
  const s = window.visualViewport,
    t = s?.width || window.innerWidth,
    a = s?.height || window.innerHeight,
    n = Math.min(t, a),
    r = Math.max(0.82, Math.min(1.35, n / 390)),
    o = document.documentElement.style;
  (o.setProperty("--ui-scale", r.toFixed(3)),
    o.setProperty("--app-w", `${t}px`),
    o.setProperty("--app-h", `${a}px`));
}
typeof window < "u" &&
  (Le(),
  window.addEventListener("resize", Le),
  window.visualViewport?.addEventListener("resize", Le),
  window.addEventListener("orientationchange", () => setTimeout(Le, 250)));
function na() {
  return e.jsxs("div", {
    className: "simulated-room",
    "aria-label": "深灰色網格室內模擬背景",
    children: [
      e.jsx("div", { className: "room-glow" }),
      e.jsx("div", { className: "room-grid" }),
      e.jsx("div", { className: "room-horizon" }),
      e.jsx("div", { className: "room-marker marker-left" }),
      e.jsx("div", { className: "room-marker marker-right" }),
    ],
  });
}
function oa({ onStatus: s, onRetryReady: t }) {
  const a = f.useRef(null),
    n = f.useRef(null),
    r = f.useRef(0),
    [o, l] = f.useState(!1),
    i = f.useCallback(() => {
      ((r.current += 1),
        n.current?.getTracks().forEach((y) => y.stop()),
        (n.current = null),
        a.current && (a.current.srcObject = null),
        l(!1));
    }, []),
    u = f.useCallback(async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        s("模擬環境 · 目前瀏覽器無法存取相機");
        return;
      }
      try {
        const d = document.permissionsPolicy || document.featurePolicy;
        if (d?.allowsFeature && !d.allowsFeature("camera")) {
          s("模擬環境 · 此頁面不允許相機");
          return;
        }
      } catch {}
      const y = ++r.current;
      s("正在連線後置鏡頭…");
      try {
        (n.current?.getTracks().forEach((b) => b.stop()),
          (n.current = null),
          l(!1));
        const d = await navigator.mediaDevices.getUserMedia({
          audio: !1,
          video: {
            facingMode: { ideal: "environment" },
            width: { ideal: 1280 },
            height: { ideal: 720 },
            frameRate: { ideal: 60, max: 60 },
          },
        });
        if (y !== r.current) {
          d.getTracks().forEach((b) => b.stop());
          return;
        }
        if (((n.current = d), !a.current))
          throw new Error("Camera preview is unavailable");
        if (
          ((a.current.srcObject = d), await a.current.play(), y !== r.current)
        ) {
          d.getTracks().forEach((b) => b.stop());
          return;
        }
        (d.getVideoTracks()[0]?.addEventListener(
          "ended",
          () => {
            y === r.current && (i(), s("模擬環境 · 相機連線已中斷"));
          },
          { once: !0 },
        ),
          l(!0),
          s("相機透視 · 即時影像已連線"));
      } catch (d) {
        if (y !== r.current) return;
        (i(),
          s(
            `模擬環境 · ${d?.name === "NotAllowedError" ? "相機權限未開啟" : "找不到可用鏡頭"}`,
          ));
      }
    }, [s, i]);
  return (
    f.useEffect(
      () => (
        t(u),
        u(),
        () => {
          ((r.current += 1),
            n.current?.getTracks().forEach((y) => y.stop()),
            (n.current = null));
        }
      ),
      [t, u],
    ),
    e.jsxs(e.Fragment, {
      children: [
        !o && e.jsx(na, {}),
        e.jsx("video", {
          ref: a,
          className: `camera-feed ${o ? "is-active" : ""}`,
          autoPlay: !0,
          muted: !0,
          playsInline: !0,
        }),
      ],
    })
  );
}
function ia({ weapon: s, selected: t, onSelect: a }) {
  return e.jsxs("button", {
    type: "button",
    className: `weapon-card ${t ? "selected" : ""}`,
    onClick: () => a(s),
    "aria-pressed": t,
    "aria-label": `選擇 ${s.name} ${s.type}`,
    children: [
      e.jsx("span", {
        className: "weapon-number",
        children: String(re.indexOf(s) + 1).padStart(2, "0"),
      }),
      t &&
        e.jsx("span", {
          className: "weapon-check",
          children: e.jsx(as, { size: 12, strokeWidth: 2.5 }),
        }),
      e.jsx("span", {
        className: "weapon-thumbnail-grid",
        "aria-hidden": "true",
      }),
      e.jsx("img", {
        className: "weapon-card-image",
        src: s.iconPath,
        alt: "",
        loading: "lazy",
        draggable: "false",
      }),
      e.jsxs("span", {
        className: "weapon-card-copy",
        children: [
          e.jsx("strong", { children: s.name }),
          e.jsx("small", { children: s.type }),
          e.jsx("em", { children: s.caliber }),
        ],
      }),
      e.jsx("span", { className: `weapon-rarity ${s.rarityTone}` }),
    ],
  });
}
function la({
  selectedWeapon: s,
  onSelect: t,
  open: a,
  collapsed: n,
  onClose: r,
  onCollapse: o,
  onExpand: l,
}) {
  return a
    ? n
      ? e.jsxs("div", {
          className: "weapon-collapsed",
          children: [
            e.jsxs("button", {
              type: "button",
              className: "collapsed-main",
              onClick: l,
              children: [
                e.jsx(xt, { size: 15 }),
                e.jsx("span", { children: "武器裝備" }),
                e.jsx("b", { children: s.name }),
              ],
            }),
            e.jsx("button", {
              type: "button",
              className: "collapsed-expand",
              onClick: l,
              "aria-label": "展開武器選單",
              children: e.jsx(is, { size: 17 }),
            }),
            e.jsx("button", {
              type: "button",
              className: "collapsed-close",
              onClick: r,
              "aria-label": "關閉武器選單",
              children: e.jsx(Ue, { size: 15 }),
            }),
          ],
        })
      : e.jsxs("section", {
          className: "weapon-panel",
          "aria-label": "切換武器選單",
          children: [
            e.jsxs("header", {
              className: "weapon-panel-header",
              children: [
                e.jsxs("div", {
                  className: "weapon-panel-title",
                  children: [
                    e.jsx("span", { className: "title-slash", children: "|" }),
                    " 切換武器 ",
                    e.jsx("small", { children: "WEAPON SELECT" }),
                  ],
                }),
                e.jsx("button", {
                  type: "button",
                  onClick: r,
                  className: "panel-close",
                  "aria-label": "關閉武器選單",
                  children: e.jsx(Ue, { size: 17 }),
                }),
              ],
            }),
            e.jsx("div", {
              className: "weapon-grid",
              children: re.map((i) =>
                e.jsx(
                  ia,
                  { weapon: i, selected: s.id === i.id, onSelect: t },
                  i.id,
                ),
              ),
            }),
            e.jsxs("footer", {
              className: "weapon-panel-footer",
              children: [
                e.jsxs("div", {
                  children: [
                    e.jsx("span", { className: "footer-live-dot" }),
                    " 已選擇 ",
                    e.jsx("b", { children: s.name }),
                    e.jsx("span", {
                      className: "footer-model-tag",
                      children: s.caliber,
                    }),
                  ],
                }),
                e.jsx("button", {
                  type: "button",
                  onClick: o,
                  "aria-label": "收合武器選單",
                  children: e.jsx(rs, { size: 17 }),
                }),
              ],
            }),
          ],
        })
    : null;
}
function ca() {
  const [s, t] = f.useState("--");
  return (
    f.useEffect(() => {
      let a = 0,
        n = 0,
        r = performance.now();
      const o = (l) => {
        ((n += 1),
          l - r >= 1e3 &&
            (t(String(Math.round((n * 1e3) / (l - r)))), (r = l), (n = 0)),
          (a = requestAnimationFrame(o)));
      };
      return ((a = requestAnimationFrame(o)), () => cancelAnimationFrame(a));
    }, []),
    e.jsxs(e.Fragment, {
      children: [
        e.jsx("div", { className: "tactical-reticle reticle-top-left" }),
        e.jsx("div", { className: "tactical-reticle reticle-top-right" }),
        e.jsx("div", { className: "tactical-reticle reticle-bottom-left" }),
        e.jsx("div", { className: "tactical-reticle reticle-bottom-right" }),
        e.jsxs("div", {
          className: "hud-telemetry",
          children: [
            e.jsx("b", { children: "SYS // AR-TACTICAL VIEW" }),
            e.jsxs("span", { children: ["FPS ", s] }),
          ],
        }),
      ],
    })
  );
}
const At = 40;
function da(s, t, a) {
  return a
    ? { left: 10, right: s - 10, top: Math.max(64, t * 0.1), bottom: t * 0.53 }
    : t <= 500
      ? {
          left: 72,
          right: s - 240,
          top: Math.max(56, t * 0.16),
          bottom: t * 0.8,
        }
      : { left: 100, right: s - 270, top: t * 0.13, bottom: t * 0.74 };
}
function ma({ weapon: s, portrait: t, controls: a, baseYaw: n }) {
  const { camera: r, size: o } = Qe(),
    l = f.useRef(null),
    i = f.useRef(0);
  return (
    f.useEffect(() => {
      const u = o.width,
        y = Math.max(1, o.height),
        d = (At * Math.PI) / 360,
        b = da(u, y, t),
        c = Math.max(120, b.right - b.left),
        w = Math.max(120, b.bottom - b.top),
        D = s.viewLength * (Math.abs(Math.cos(n)) + 0.04),
        p = s.viewHeight,
        R = (D * y) / (2 * Math.tan(d) * c * 0.92),
        S = (p * y) / (2 * Math.tan(d) * w * 0.9),
        I = Math.max(1.2, R, S) / (s.fit ?? 1),
        $ = (2 * I * Math.tan(d)) / y,
        G = (b.left + b.right) / 2,
        F = (b.top + b.bottom) / 2,
        P = [-(G - u / 2) * $, (F - y / 2) * $, 0],
        h = [P[0], P[1] + I * 0.08, I];
      ((l.current = { target: P, pos: h, d: I }),
        r.position.set(...h),
        r.lookAt(...P),
        r.updateProjectionMatrix());
      const z = a.current;
      z &&
        (z.target.set(...P),
        (z.minDistance = I * 0.55),
        (z.maxDistance = I * 1.5),
        z.update());
    }, [s, t, n, o.width, o.height, r, a]),
    f.useEffect(() => {
      const u = a.current;
      if (!u) return;
      const y = () => {
          i.current = -1;
        },
        d = () => {
          i.current = performance.now();
        };
      return (
        u.addEventListener("start", y),
        u.addEventListener("end", d),
        () => {
          (u.removeEventListener("start", y), u.removeEventListener("end", d));
        }
      );
    }, [a]),
    qe((u, y) => {
      const d = a.current,
        b = l.current;
      !d || !b || i.current <= 0;
    }),
    null
  );
}
const Pt = 56,
  ua = {
    landscape: { x: 0.36, y: 0.46, width: 0.58, yaw: 0.42, mx: 0.35, my: 0.35 },
    portrait: { x: 0.34, y: 0.2, width: 1.1, yaw: 0.34, mx: 0.35, my: 0.08 },
  };
const faBgS = { els: [], at: 0, tf: "" };
function faBg(FA) {
  const now = performance.now();
  (now - faBgS.at > 1e3 || !faBgS.els.length) &&
    ((faBgS.at = now),
    (faBgS.els = [
      ...document.querySelectorAll(".camera-feed, .simulated-room"),
    ]));
  const v = FA.vfx || { z: 1, x: 0, y: 0 },
    camTf =
      v.z === 1 && !v.x && !v.y
        ? "none"
        : `translate3d(${v.x.toFixed(1)}px,${v.y.toFixed(1)}px,0) scale(${v.z.toFixed(3)})`,
    roomTf = `translate3d(${(-O.x * 14 + v.x).toFixed(1)}px,${(-O.y * 10 + v.y).toFixed(1)}px,0) scale(${(1.06 * v.z).toFixed(3)})`,
    tf = camTf + roomTf;
  if (tf !== faBgS.tf) {
    faBgS.tf = tf;
    for (const el of faBgS.els)
      el.style.transform = el.tagName === "VIDEO" ? camTf : roomTf;
  }
  FA.fpsAt = now;
}
function ha({ weapon: s, children: t }) {
  const a = f.useRef(null),
    { size: n } = Qe(),
    r = f.useRef(null);
  (f.useEffect(() => {
    const l = document.querySelector(".scene-canvas");
    if (!l) return;
    const i = (d) => {
        r.current = { x: d.clientX, y: d.clientY };
      },
      u = (d) => {
        r.current &&
          ((O.tx = Math.max(-1, Math.min(1, (d.clientX - r.current.x) / 140))),
          (O.ty = Math.max(-1, Math.min(1, (d.clientY - r.current.y) / 140))));
      },
      y = () => {
        ((r.current = null), O.gyro || ((O.tx = 0), (O.ty = 0)));
      };
    return (
      l.addEventListener("pointerdown", i),
      window.addEventListener("pointermove", u),
      window.addEventListener("pointerup", y),
      window.addEventListener("pointercancel", y),
      () => {
        ((faBgS.tf = ""),
          document
            .querySelectorAll(".camera-feed, .simulated-room")
            .forEach((el) => (el.style.transform = "")));
        (l.removeEventListener("pointerdown", i),
          window.removeEventListener("pointermove", u),
          window.removeEventListener("pointerup", y),
          window.removeEventListener("pointercancel", y));
      }
    );
  }, []),
    qe((l, i) => {
      const u = a.current;
      if (!u) return;
      const y = l.clock.elapsedTime,
        d = Math.min(1, i * 7);
      const dt = Math.min(0.05, i);
      if (O.cur && !r.current) {
        const C = O.cur,
          kb = 1 - Math.exp(-dt * 2.4);
        O.bF || (O.bF = C.F.slice());
        for (let q = 0; q < 3; q += 1) O.bF[q] += (C.F[q] - O.bF[q]) * kb;
        const bl = Math.hypot(O.bF[0], O.bF[1], O.bF[2]) || 1;
        for (let q = 0; q < 3; q += 1) O.bF[q] /= bl;
        const fz =
            O.bF[0] * C.F[0] + O.bF[1] * C.F[1] + O.bF[2] * C.F[2],
          fx = O.bF[0] * C.R[0] + O.bF[1] * C.R[1] + O.bF[2] * C.R[2],
          fy = O.bF[0] * C.U[0] + O.bF[1] * C.U[1] + O.bF[2] * C.U[2],
          rg = 0.3;
        ((O.tx = Math.tanh(-Math.atan2(fx, fz) / rg)),
          (O.ty = Math.tanh(Math.atan2(fy, fz) / rg)));
      }
      ((O.vx = (O.vx || 0) + ((O.tx - O.x) * 160 - (O.vx || 0) * 24) * dt),
        (O.vy = (O.vy || 0) + ((O.ty - O.y) * 160 - (O.vy || 0) * 24) * dt),
        (O.x += O.vx * dt),
        (O.y += O.vy * dt));
      const FA = window.__FA || {},
        aimT = FA.aim && !s.melee ? 1 : 0;
      O.aim = (O.aim || 0) + (aimT - (O.aim || 0)) * Math.min(1, i * 12);
      const AM = O.aim < 0.002 ? 0 : O.aim,
        zf = 1 + ((FA.zoom || 1) - 1) * AM,
        tfov = (2 * Math.atan(Math.tan((Pt * Math.PI) / 360) / zf) * 180) / Math.PI;
      Math.abs(l.camera.fov - tfov) > 0.01 &&
        ((l.camera.fov = tfov), l.camera.updateProjectionMatrix());
      const b = n.width / Math.max(1, n.height),
        c = 2.2,
        w = c * Math.tan((l.camera.fov * Math.PI) / 360),
        D = w * b,
        p = s.melee,
        R = b < 1,
        S = ua[R ? "portrait" : "landscape"],
        I = D * (p ? S.mx : S.x),
        $ = -w * (p ? S.my : S.y);
      u.scale.setScalar((2 * D * S.width) / 2.1);
      const G = Math.sin(y * 1.6) * 0.008 * (1 - AM * 0.8),
        sw = 1 - AM * 0.7,
        AX = I + (D * 0.1 - I) * AM,
        AY = $ + (-w * (R ? 0.42 : 0.52) - $) * AM;
      (u.position.set(
        AX - O.x * 0.045 * sw,
        AY + G + O.y * 0.035 * sw,
        -c - Math.abs(O.x) * 0.03 * sw,
      ),
        u.rotation.set(
          (p ? 0.05 : 0.1 - AM * 0.06) + O.y * 0.1 * sw,
          Math.PI / 2 + (p ? 0.75 : S.yaw * (1 - AM * 0.85)) - O.x * 0.07 * sw,
          (p ? 0.5 : 0.06 * (1 - AM)) + O.x * 0.04 * sw,
        ));
      faBg(FA);
    }));
  const o = s.fpsLength / s.viewLength;
  return e.jsx("group", {
    ref: a,
    children: e.jsx("group", { scale: o, children: t }),
  });
}
function pa() {
  const { camera: s, size: t } = Qe();
  return (
    f.useEffect(() => {
      ((s.fov = Pt),
        s.position.set(0, 0, 0),
        s.rotation.set(0, 0, 0),
        s.updateProjectionMatrix());
    }, [s, t.width, t.height]),
    null
  );
}
class ot extends dt.Component {
  state = { failed: !1 };
  static getDerivedStateFromError() {
    return { failed: !0 };
  }
  componentDidCatch(t) {
    console.warn("3D view failed:", t);
  }
  render() {
    return this.state.failed
      ? e.jsxs("div", {
          className: "scene-error",
          children: [
            e.jsx("b", { children: "3D 畫面無法啟動" }),
            e.jsx("span", {
              children:
                "這個瀏覽器目前無法使用 WebGL。請用 Chrome 或 Safari 直接開啟網址，或關閉省電模式後重新整理。",
            }),
            e.jsx("button", {
              type: "button",
              onClick: () => location.reload(),
              children: "重新整理",
            }),
          ],
        })
      : this.props.children;
  }
}
function fa() {
  try {
    const s = document.createElement("canvas");
    return !!(s.getContext("webgl2") || s.getContext("webgl"));
  } catch {
    return !1;
  }
}
function xa(s) {
  const [t] = f.useState(fa);
  return t
    ? e.jsx(ot, { children: e.jsx(Rt, { ...s }) })
    : e.jsx(ot, { children: e.jsx(ya, {}) });
}
function ya() {
  throw new Error("WebGL unavailable");
}
const faXa = f.memo(xa);
function Rt({
  weapon: s,
  bus: t,
  portrait: a,
  thumb: n = !1,
  view: r = "show",
}) {
  const o = n ? 0 : a ? -0.22 : -0.12,
    l = f.useRef(null),
    i = f.useRef(null),
    [u, y] = f.useState(() => Fe.maxDpr);
  return e.jsxs(ut, {
    className: "scene-canvas",
    dpr: u,
    camera: { position: [0, 0.6, 7], fov: At, near: 0.05, far: 60 },
    gl: {
      alpha: !0,
      antialias: Fe.level !== "low",
      powerPreference: "high-performance",
      stencil: !1,
    },
    children: [
      e.jsx(It, {
        flipflops: 2,
        onDecline: () => y((d) => Math.max(1, d - 0.25)),
      }),
      r === "fps"
        ? e.jsx(pa, {})
        : e.jsx(ma, { weapon: s, portrait: a, controls: i, baseYaw: o }),
      e.jsx("ambientLight", { intensity: 0.55 }),
      e.jsx("hemisphereLight", { args: ["#f4efe2", "#2a2f2c", 0.9] }),
      e.jsx("directionalLight", {
        position: [3.5, 5, 6],
        intensity: 2.6,
        color: "#fff2d7",
      }),
      e.jsx("directionalLight", {
        position: [-4, 2, -3],
        intensity: 1.6,
        color: "#a4c7c1",
      }),
      e.jsx(f.Suspense, {
        fallback: null,
        children: e.jsxs(Gt, {
          resolution: 64,
          background: !1,
          frames: 1,
          children: [
            e.jsx(Pe, {
              form: "rect",
              intensity: 3,
              color: "#fff2d6",
              scale: [6, 2, 1],
              position: [0, 4, 0],
              rotation: [Math.PI / 2, 0, 0],
            }),
            e.jsx(Pe, {
              form: "rect",
              intensity: 1.6,
              color: "#b7d7d0",
              scale: [4, 2, 1],
              position: [-4, 1, -1],
              rotation: [0, Math.PI / 2, 0],
            }),
            e.jsx(Pe, {
              form: "rect",
              intensity: 2.2,
              color: "#ffffff",
              scale: [3, 2, 1],
              position: [4, 1, 2],
              rotation: [0, -Math.PI / 2, 0],
            }),
            e.jsx(Pe, {
              form: "rect",
              intensity: 1.2,
              color: "#ffffff",
              scale: [8, 3, 1],
              position: [0, 0, 6],
            }),
          ],
        }),
      }),
      r === "fps"
        ? e.jsx(ha, {
            weapon: s,
            children: e.jsx(
              rt,
              { weapon: s, bus: t, fx: l, anchor: "grip" },
              `fps-${s.id}`,
            ),
          })
        : e.jsx(
            rt,
            { weapon: s, bus: t, fx: l, baseYaw: o, still: n, showHands: !n },
            s.id,
          ),
      e.jsx(ra, {
        ref: l,
        floor: r === "fps" ? -1.7 : -1.15,
        impacts: r === "fps",
      }),
      r !== "fps" &&
        e.jsx(Vt, {
          ref: i,
          makeDefault: !0,
          enableDamping: !0,
          dampingFactor: 0.12,
          enablePan: !1,
          enableZoom: !0,
          minPolarAngle: 0.05,
          maxPolarAngle: Math.PI - 0.05,
          rotateSpeed: Tt ? 0.85 : 1,
          zoomSpeed: 0.7,
        }),
    ],
  });
}
const it = () => Object.fromEntries(re.map((s) => [s.id, s.capacity])),
  ga = () => Object.fromEntries(re.map((s) => [s.id, 0])),
  lt = (s) => {
    try {
      navigator.vibrate?.(s);
    } catch {}
  };
function ba() {
  const s = "(orientation: portrait)",
    [t, a] = f.useState(() => matchMedia(s).matches);
  return (
    f.useEffect(() => {
      const n = matchMedia(s),
        r = () => a(n.matches);
      return (
        n.addEventListener("change", r),
        () => n.removeEventListener("change", r)
      );
    }, []),
    t
  );
}
const O = { x: 0, y: 0, tx: 0, ty: 0, gyro: !1, base: null };
function faBasis(al, be, ga) {
  const D = Math.PI / 180,
    a = al * D,
    b = be * D,
    g = ga * D,
    ca = Math.cos(a),
    sa = Math.sin(a),
    cb = Math.cos(b),
    sb = Math.sin(b),
    cg = Math.cos(g),
    sg = Math.sin(g),
    M0 = [ca * cg - sa * sb * sg, -sa * cb, ca * sg + sa * sb * cg],
    M1 = [sa * cg + ca * sb * sg, ca * cb, sa * sg - ca * sb * cg],
    M2 = [-cb * sg, sb, cb * cg],
    th =
      ((Number(screen.orientation?.angle ?? window.orientation ?? 0) || 0) *
        Math.PI) /
      180,
    mul = (v) => [
      M0[0] * v[0] + M0[1] * v[1] + M0[2] * v[2],
      M1[0] * v[0] + M1[1] * v[1] + M1[2] * v[2],
      M2[0] * v[0] + M2[1] * v[1] + M2[2] * v[2],
    ];
  return {
    F: mul([0, 0, -1]),
    U: mul([Math.sin(th), Math.cos(th), 0]),
    R: mul([Math.cos(th), -Math.sin(th), 0]),
  };
}
function ja() {
  if (O.gyro) return;
  const s = () => {
    ((O.gyro = !0),
      window.addEventListener("deviceorientation", (t) => {
        if (t.alpha == null || t.gamma == null || t.beta == null) return;
        O.cur = faBasis(t.alpha, t.beta, t.gamma);
      }));
  };
  try {
    const t = window.DeviceOrientationEvent;
    t && typeof t.requestPermission == "function"
      ? t
          .requestPermission()
          .then((a) => {
            a === "granted" && s();
          })
          .catch(() => {})
      : t && s();
  } catch {}
}
const ka =
    typeof document < "u" &&
    !!(document.fullscreenEnabled || document.webkitFullscreenEnabled),
  va =
    typeof window < "u" &&
    (matchMedia("(display-mode: standalone)").matches ||
      matchMedia("(display-mode: fullscreen)").matches ||
      navigator.standalone);
function Ma() {
  const s = document.documentElement,
    t = document.fullscreenElement || document.webkitFullscreenElement;
  try {
    t
      ? (document.exitFullscreen || document.webkitExitFullscreen)?.call(
          document,
        )
      : (s.requestFullscreen || s.webkitRequestFullscreen)?.call(s, {
          navigationUI: "hide",
        });
  } catch {}
}
const faShot = (g) => {
  try {
    window.dispatchEvent(
      new CustomEvent("fa:shot", {
        detail: { id: g.id, melee: !!g.melee, action: g.action },
      }),
    );
  } catch {}
};
function wa() {
  const s = ba(),
    [t, a] = f.useState(() => {
      if (!Fe.isIOS || va) return !1;
      try {
        return localStorage.getItem("fa-home-hint") !== "1";
      } catch {
        return !0;
      }
    }),
    n = () => {
      a(!1);
      try {
        localStorage.setItem("fa-home-hint", "1");
      } catch {}
    },
    [r, o] = f.useState("正在準備相機…"),
    [l, i] = f.useState(!1),
    [u, y] = f.useState(!1),
    [d, b] = f.useState(!0),
    [c, w] = f.useState(yt(gs)),
    [D, p] = f.useState(it),
    [R, S] = f.useState(ga),
    [I, $] = f.useState(!1),
    [G, F] = f.useState(0),
    [P, h] = f.useState(0),
    [z, x] = f.useState(() => () => {}),
    m = f.useRef({
      seq: { fire: 0, reload: 0, inspect: 0, mode: 0 },
      fireEmpty: !1,
      reloadEmpty: !1,
    }),
    v = f.useRef({
      ammo: it(),
      busyUntil: 0,
      nextShotAt: 0,
      holding: !1,
      raf: 0,
      timers: [],
      uiAt: 0,
      spinning: !1,
      releasedAt: 0,
    }),
    [N, M] = f.useState(!1),
    [k, K] = f.useState("fps"),
    q = f.useRef(c);
  q.current = c;
  window.__FA = window.__FA || {};
  window.__FA.weapon = c;
  window.__FA.view = k;
  window.__FA.setView = K;
  const _ = f.useRef(R);
  _.current = R;
  const X = f.useCallback((g) => x(() => g), []);
  f.useEffect(() => {
    (re.filter((g) => g.id !== "minigun").forEach((g) => J.prepare(g.id)),
      J.prepare("casing"),
      re.forEach((g) => {
        const C = new Image();
        C.src = g.iconPath;
      }));
  }, []);
  const se = () => {
      (v.current.timers.forEach(clearTimeout), (v.current.timers = []));
    },
    ae = (g, C) => {
      v.current.timers.push(setTimeout(g, C));
    },
    V = (g = q.current) => g.modes[_.current[g.id] % g.modes.length],
    Q = f.useCallback((g = !1) => {
      const C = q.current,
        L = v.current;
      if (C.melee) return;
      const ge = performance.now();
      if (ge < L.busyUntil && !g) return;
      const pe = L.ammo[C.id];
      if (pe >= C.capacity) return;
      const fe = pe === 0,
        be = (fe ? C.reload.empty : C.reload.tactical) * 1e3;
      ((L.busyUntil = ge + be),
        (L.holding = !1),
        (m.current.reloadEmpty = fe),
        (m.current.seq.reload += 1),
        $(!0),
        ae(() => {
          q.current.id === C.id &&
            ((L.ammo[C.id] = C.capacity), p({ ...L.ammo }));
        }, be * 0.58),
        ae(() => {
          q.current.id === C.id && $(!1);
        }, be));
    }, []),
    Z = f.useCallback(() => {
      const g = q.current,
        C = v.current,
        L = performance.now();
      if (L < C.busyUntil || L < C.nextShotAt) return !1;
      if (g.melee)
        return (
          (C.nextShotAt = L + g.cooldown * 1e3),
          (m.current.seq.fire += 1),
          J.playFire(g),
          F((be) => be + 1),
          lt(10),
          faShot(g),
          !0
        );
      if (C.ammo[g.id] <= 0)
        return (
          J.playMech("dry", g),
          (C.nextShotAt = L + 250),
          (C.holding = !1),
          ae(() => Q(!0), 220),
          !1
        );
      const ge = V(g),
        pe =
          ge === "auto"
            ? 6e4 / g.rpm
            : ge === "bolt"
              ? (g.cycle ?? 1) * 1e3
              : g.cooldown
                ? g.cooldown * 1e3
                : 85;
      ((C.nextShotAt =
        (L - C.nextShotAt < pe * 1.5 && C.nextShotAt > 0 ? C.nextShotAt : L) +
        pe),
        (C.ammo[g.id] -= 1));
      const fe = C.ammo[g.id] === 0;
      return (
        (m.current.fireEmpty = fe),
        (m.current.seq.fire += 1),
        J.playFire(g),
        (g.action !== "rotary" || fe || L - C.uiAt > 70) &&
          ((C.uiAt = L), p({ ...C.ammo })),
        g.action !== "rotary" && F((be) => be + 1),
        (g.action !== "rotary" || m.current.seq.fire % 4 === 0) &&
          lt(
            g.action === "bolt" || g.action === "deagle"
              ? 28
              : g.action === "rotary"
                ? 18
                : 12,
          ),
        fe &&
          ((C.holding = !1),
          m.current.trigger &&
            ((m.current.trigger = !1), (C.releasedAt = L), J.spinDown(), M(!1)),
          ae(() => Q(!0), g.action === "bolt" ? 1150 : 420)),
        faShot(g),
        !0
      );
    }, [Q]),
    ye = f.useCallback(() => {
      const g = v.current;
      if (!g.holding) {
        g.raf = 0;
        return;
      }
      const C = performance.now();
      for (let L = 0; L < 4 && g.holding && C >= g.nextShotAt && Z(); L += 1);
      g.raf = requestAnimationFrame(ye);
    }, [Z]),
    ne = f.useCallback(
      (g) => {
        (g?.preventDefault?.(), J.unlock());
        const C = v.current,
          L = q.current;
        if (
          L.action === "rotary" &&
          C.ammo[L.id] > 0 &&
          performance.now() >= C.busyUntil
        ) {
          const pe = performance.now(),
            fe = pe - C.releasedAt < 500;
          ((C.nextShotAt = Math.max(
            C.nextShotAt,
            pe + (fe ? 60 : L.spinUp * 1e3),
          )),
            (m.current.trigger = !0),
            J.spinUp(),
            M(!0));
        }
        const ge = Z();
        if (!L.melee && V(L) === "auto") {
          if (!ge && C.ammo[L.id] <= 0) return;
          ((C.holding = !0), C.raf || (C.raf = requestAnimationFrame(ye)));
        }
      },
      [ye, Z],
    ),
    te = f.useCallback(() => {
      const g = v.current;
      ((g.holding = !1),
        m.current.trigger &&
          ((m.current.trigger = !1),
          (g.releasedAt = performance.now()),
          J.spinDown(),
          M(!1),
          p({ ...g.ammo })));
    }, []),
    T = f.useCallback(() => {
      performance.now() < v.current.busyUntil ||
        (J.unlock(), (m.current.seq.inspect += 1));
    }, []),
    U = f.useCallback(() => {
      const g = q.current;
      g.modes.length < 2 ||
        (J.unlock(),
        S((C) => ({ ...C, [g.id]: (C[g.id] + 1) % g.modes.length })),
        (m.current.seq.mode += 1));
    }, []),
    H = f.useCallback((g) => {
      (J.unlock(),
        y(!1),
        g.id !== q.current.id &&
          (se(),
          (v.current.holding = !1),
          m.current.trigger && ((m.current.trigger = !1), J.spinDown(), M(!1)),
          (v.current.busyUntil = performance.now() + 450),
          (v.current.nextShotAt = 0),
          $(!1),
          w(g),
          h((C) => C + 1)));
    }, []),
    ue = f.useCallback(
      (g) => {
        const C = re.findIndex((L) => L.id === q.current.id);
        H(re[(C + g + re.length) % re.length]);
      },
      [H],
    );
  (f.useEffect(() => {
    const g = (L) => {
        L.repeat ||
          (L.code === "Space"
            ? ne(L)
            : L.key === "r" || L.key === "R"
              ? (J.unlock(), Q())
              : L.key === "f" || L.key === "F"
                ? T()
                : L.key === "b" || L.key === "B"
                  ? U()
                  : L.key === "q" || L.key === "Q"
                    ? ue(-1)
                    : L.key === "e" || L.key === "E"
                      ? ue(1)
                      : /^[1-9]$/.test(L.key) && H(re[Number(L.key) - 1]));
      },
      C = (L) => {
        L.code === "Space" && te();
      };
    return (
      window.addEventListener("keydown", g),
      window.addEventListener("keyup", C),
      () => {
        (window.removeEventListener("keydown", g),
          window.removeEventListener("keyup", C));
      }
    );
  }, [ue, T, Q, H, ne, te, U]),
    f.useEffect(() => () => se(), []));
  const Ie = c.modes[R[c.id] % c.modes.length],
    Ee = D[c.id],
    Dt = !c.melee && Ee <= Math.max(1, Math.floor(c.capacity * 0.2)),
    Ge = Math.min(c.capacity, 33),
    Lt = f.useMemo(() => Array.from({ length: Ge }, (g, C) => C), [Ge]),
    Nt = c.capacity > 33 ? Math.ceil((Ee / c.capacity) * Ge) : Ee,
    Ft = re.indexOf(c);
  return e.jsxs("main", {
    className: `app-shell ${s ? "is-portrait" : "is-landscape"} ${N ? "heavy-fire" : ""} view-${k}`,
    onPointerDown: () => {
      (J.unlock(), ja());
    },
    onClick: () => l && i(!1),
    children: [
      e.jsx(oa, { onStatus: o, onRetryReady: X }),
      e.jsx("div", {
        className: "scene-layer",
        children: e.jsx(faXa, { weapon: c, bus: m, portrait: s, view: k }),
      }),
      e.jsx("div", { className: "weapon-switch-sweep" }, P),
      e.jsx("div", { className: "vignette" }),
      G > 0 &&
        !c.suppressed &&
        e.jsx(
          "div",
          {
            className: `shot-feedback ${c.melee ? "melee" : ""}`,
            "aria-hidden": "true",
          },
          `shot-${G}`,
        ),
      e.jsxs("div", {
        className: `ui-layer ${l ? "ui-hidden" : ""}`,
        onClick: (g) => g.stopPropagation(),
        children: [
          e.jsx(ca, {}),
          e.jsx("header", {
            className: "topbar",
            children: e.jsxs("div", {
              className: "brand-lockup",
              children: [
                e.jsx("div", {
                  className: "brand-mark",
                  children: e.jsx(ts, { size: 18, strokeWidth: 1.5 }),
                }),
                e.jsxs("div", {
                  children: [
                    e.jsxs("div", {
                      className: "brand-title",
                      children: [
                        "FIELD ARMORY ",
                        e.jsx("span", { children: "//" }),
                        " AR",
                      ],
                    }),
                    e.jsxs("div", {
                      className: "brand-subtitle",
                      children: [
                        "戰術武器擴增實境 ",
                        e.jsx("span", { children: "·" }),
                        " BUILD 02",
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
          e.jsxs("aside", {
            className: "tool-rail",
            "aria-label": "槍械檢視工具",
            children: [
              e.jsx("button", {
                type: "button",
                onClick: () => {
                  (y((g) => !g), b(!1));
                },
                "aria-label": "開啟武器選單",
                title: "武器選單",
                children: e.jsx(xt, { size: 18 }),
              }),
              e.jsx("button", {
                type: "button",
                className: "rail-combat",
                onClick: (g) => {
                  (g.stopPropagation(), window.FA_COMBAT?.open());
                },
                "aria-label": "對戰模式",
                title: "對戰模式",
                children: e.jsxs("svg", {
                  width: 18,
                  height: 18,
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: 1.7,
                  strokeLinecap: "round",
                  children: [
                    e.jsx("circle", { cx: 12, cy: 12, r: 7.5 }),
                    e.jsx("circle", { cx: 12, cy: 12, r: 2.2, fill: "currentColor" }),
                    e.jsx("path", { d: "M12 1.8v4M12 18.2v4M1.8 12h4M18.2 12h4" }),
                  ],
                }),
              }),
              e.jsx("i", { className: "rail-divider" }),
              e.jsx("button", {
                type: "button",
                className: k === "fps" ? "rail-active" : "",
                onClick: () => K((g) => (g === "fps" ? "show" : "fps")),
                "aria-label":
                  k === "fps" ? "切換到 360° 展示模式" : "切換到第一人稱模式",
                title: k === "fps" ? "360° 展示" : "第一人稱",
                children:
                  k === "fps"
                    ? e.jsx(ds, { size: 18 })
                    : e.jsx(hs, { size: 18 }),
              }),
              e.jsx("button", {
                type: "button",
                onClick: T,
                "aria-label": "檢視動作",
                title: "檢視 (F)",
                children: e.jsx(us, { size: 18 }),
              }),
              e.jsx("button", {
                type: "button",
                onClick: () => i(!0),
                "aria-label": "隱藏介面",
                title: "隱藏介面",
                children: e.jsx(ls, { size: 18 }),
              }),
              e.jsx("button", {
                type: "button",
                onClick: z,
                "aria-label": "重新連接相機",
                title: "重新連接相機",
                children: e.jsx(ss, { size: 17, strokeWidth: 1.7 }),
              }),
              ka &&
                e.jsx("button", {
                  type: "button",
                  onClick: Ma,
                  "aria-label": "全螢幕",
                  title: "全螢幕",
                  children: e.jsx(cs, { size: 16 }),
                }),
            ],
          }),
          e.jsx("section", {
            className: "model-caption",
            "aria-label": "武器資訊",
            children: e.jsxs("div", {
              className: "caption-row",
              children: [
                e.jsx("button", {
                  type: "button",
                  className: "cycle-btn",
                  onClick: () => ue(-1),
                  "aria-label": "上一把武器",
                  children: e.jsx(ns, { size: 20 }),
                }),
                e.jsxs("div", {
                  className: "caption-copy",
                  children: [
                    e.jsxs("div", {
                      className: "model-eyebrow",
                      children: [
                        e.jsx("span", {}),
                        " ",
                        String(Ft + 1).padStart(2, "0"),
                        " / ",
                        String(re.length).padStart(2, "0"),
                      ],
                    }),
                    e.jsxs("h1", {
                      children: [
                        c.name,
                        " ",
                        e.jsx("span", { children: "／" }),
                        " ",
                        c.type,
                      ],
                    }),
                    e.jsxs("p", {
                      children: [
                        c.caliber,
                        " · ",
                        c.melee
                          ? c.length
                          : `${c.capacity} 發 · ${c.rpm ? `${c.rpm} RPM` : c.action === "bolt" ? "手動槍機" : "半自動"}`,
                      ],
                    }),
                  ],
                }),
                e.jsx("button", {
                  type: "button",
                  className: "cycle-btn",
                  onClick: () => ue(1),
                  "aria-label": "下一把武器",
                  children: e.jsx(os, { size: 20 }),
                }),
              ],
            }),
          }),
          e.jsxs("div", {
            className: "combat-cluster",
            children: [
              !c.melee &&
                e.jsxs("div", {
                  className: `ammo-readout ${Dt ? "low" : ""} ${I ? "reloading" : ""}`,
                  "aria-live": "polite",
                  children: [
                    e.jsxs("div", {
                      className: "ammo-count",
                      children: [
                        e.jsx("b", { children: I ? "--" : Ee }),
                        e.jsxs("span", { children: ["/ ", c.capacity] }),
                      ],
                    }),
                    e.jsx("div", {
                      className: "ammo-pips",
                      children: Lt.map((g) =>
                        e.jsx("i", { className: g < Nt ? "on" : "" }, g),
                      ),
                    }),
                    e.jsx("div", {
                      className: "ammo-mode",
                      children: I ? "裝填中…" : ys[Ie],
                    }),
                  ],
                }),
              e.jsxs("div", {
                className: "action-buttons",
                children: [
                  !c.melee &&
                    c.modes.length > 1 &&
                    e.jsxs("button", {
                      type: "button",
                      className: "mini-btn",
                      onClick: U,
                      "aria-label": "切換射擊模式",
                      children: [
                        e.jsx("span", {
                          children: Ie === "auto" ? "AUTO" : "SEMI",
                        }),
                        e.jsx("small", { children: "模式" }),
                      ],
                    }),
                  !c.melee &&
                    e.jsxs("button", {
                      type: "button",
                      className: "mini-btn",
                      onClick: () => Q(),
                      disabled: I || Ee >= c.capacity,
                      "aria-label": "換彈",
                      children: [
                        e.jsx(ms, { size: 16 }),
                        e.jsx("small", { children: "換彈" }),
                      ],
                    }),
                ],
              }),
              e.jsxs("button", {
                className: `fire-button-floating ${c.melee ? "melee" : ""}`,
                type: "button",
                onPointerDown: ne,
                onPointerUp: te,
                onPointerCancel: te,
                onPointerLeave: te,
                onContextMenu: (g) => g.preventDefault(),
                "aria-label": c.melee
                  ? "揮刀"
                  : Ie === "auto"
                    ? `${c.name} 按住連發`
                    : `${c.name} 開火`,
                children: [
                  c.melee
                    ? e.jsx(xs, { size: 24, strokeWidth: 1.7 })
                    : e.jsx(fs, { size: 24, strokeWidth: 1.7 }),
                  e.jsx("span", { children: c.melee ? "SLASH" : "FIRE" }),
                ],
              }),
            ],
          }),
          u &&
            e.jsx("div", { className: "menu-backdrop", onClick: () => y(!1) }),
          e.jsx(la, {
            selectedWeapon: c,
            onSelect: H,
            open: u,
            collapsed: d,
            onClose: () => y(!1),
            onCollapse: () => b(!0),
            onExpand: () => b(!1),
          }),
          t &&
            e.jsxs("div", {
              className: "home-hint",
              children: [
                e.jsxs("span", {
                  children: [
                    "想要全螢幕玩？點 Safari 下方的 ",
                    e.jsx("b", { children: "分享" }),
                    " →「",
                    e.jsx("b", { children: "加入主畫面" }),
                    "」，之後從主畫面開啟就是全螢幕。",
                  ],
                }),
                e.jsx("button", {
                  type: "button",
                  onClick: n,
                  "aria-label": "關閉提示",
                  children: e.jsx(Ue, { size: 14 }),
                }),
              ],
            }),
          e.jsxs("footer", {
            className: "bottom-panel",
            children: [
              e.jsxs("div", {
                className: "camera-state",
                children: [
                  e.jsx("span", {
                    className: `status-icon ${r.startsWith("相機透視") ? "connected" : ""}`,
                    children: e.jsx(ps, { size: 14 }),
                  }),
                  e.jsx("span", {
                    className: "camera-status-text",
                    children: r,
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "key-hint",
                children: [
                  k === "fps"
                    ? "拖曳或傾斜手機晃動視角"
                    : "拖曳旋轉 · 雙指縮放",
                  Tt ? "" : " · 空白鍵開火 R 換彈 F 檢視 B 模式 Q/E 切槍",
                ],
              }),
            ],
          }),
          e.jsxs(
            "div",
            {
              className: `aim-reticle ${G > 0 ? "is-firing" : ""} ${c.melee ? "is-melee" : ""}`,
              style: {
                "--reticle-kick": `${Math.min(9, (c.recoil?.kick ?? 0.05) * 60)}px`,
              },
              "aria-hidden": "true",
              children: [
                e.jsx("i", { className: "reticle-arm top" }),
                e.jsx("i", { className: "reticle-arm right" }),
                e.jsx("i", { className: "reticle-arm bottom" }),
                e.jsx("i", { className: "reticle-arm left" }),
                e.jsx("span", { className: "reticle-center-ring" }),
                e.jsx("b", { className: "reticle-center-dot" }),
              ],
            },
            `reticle-${G}`,
          ),
        ],
      }),
    ],
  });
}
function Sa({ id: s }) {
  const t = f.useRef({ seq: { fire: 0, reload: 0, inspect: 0, mode: 0 } });
  return (
    f.useEffect(() => {
      ((document.body.style.background = "transparent"),
        (document.documentElement.style.background = "transparent"));
    }, []),
    e.jsx("div", {
      style: { position: "fixed", inset: 0 },
      children: e.jsx(Rt, { weapon: yt(s), bus: t, portrait: !1, thumb: !0 }),
    })
  );
}
(() => {
  const s = (a) => a.preventDefault();
  (document.addEventListener("gesturestart", s, { passive: !1 }),
    document.addEventListener("gesturechange", s, { passive: !1 }),
    document.addEventListener("dblclick", s, { passive: !1 }));
  let t = 0;
  (document.addEventListener(
    "touchend",
    (a) => {
      const n = Date.now();
      (n - t < 320 &&
        !(a.target instanceof HTMLCanvasElement) &&
        a.preventDefault(),
        (t = n));
    },
    { passive: !1 },
  ),
    document.addEventListener(
      "touchmove",
      (a) => {
        a.touches.length > 1 &&
          !(a.target instanceof HTMLCanvasElement) &&
          a.preventDefault();
      },
      { passive: !1 },
    ));
})();
function Ca() {
  const s = [
    [0, 0, 600],
    [-600, 150, 0],
    [-350, 350, 350],
    [0, 600, 50],
  ];
  return e.jsx("div", {
    style: { position: "fixed", inset: 0, display: "flex", background: "#555" },
    children: s.map((t, a) =>
      e.jsx(
        "div",
        {
          style: { flex: 1, height: "100%" },
          children: e.jsxs(ut, {
            camera: { position: t, fov: 35, near: 1, far: 5e3 },
            onCreated: ({ camera: n }) => n.lookAt(0, 0, 0),
            children: [
              e.jsx("ambientLight", { intensity: 0.7 }),
              e.jsx("directionalLight", {
                position: [300, 500, 400],
                intensity: 2.5,
              }),
              e.jsx(f.Suspense, {
                fallback: null,
                children: e.jsx(Et, { r: 18, side: window.__side || "right" }),
              }),
              e.jsx("mesh", {
                material: new le({ color: "#222" }),
                children: e.jsx("cylinderGeometry", {
                  args: [18, 18, 160, 20],
                }),
              }),
            ],
          }),
        },
        a,
      ),
    ),
  });
}
const za = new URLSearchParams(location.search).has("handtest"),
  ct = new URLSearchParams(location.search).get("thumb");
qt.createRoot(document.getElementById("root")).render(
  e.jsx(dt.StrictMode, {
    children: za ? e.jsx(Ca, {}) : ct ? e.jsx(Sa, { id: ct }) : e.jsx(wa, {}),
  }),
);
try {
  "serviceWorker" in navigator &&
    navigator.serviceWorker
      .getRegistrations?.()
      .then((s) => s.forEach((t) => t.unregister()))
      .catch(() => {});
} catch {}

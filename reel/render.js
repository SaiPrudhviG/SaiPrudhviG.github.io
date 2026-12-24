/* ============================================================
   Portfolio Reel — 1080x1920, 30fps, 42s
   Renders frames with Skia canvas and encodes with ffmpeg.
   Run: node render.js
   ============================================================ */

const fs = require("fs");
const path = require("path");
const { once } = require("events");
const { spawn } = require("child_process");
const { createCanvas, GlobalFonts, loadImage } = require("@napi-rs/canvas");
const ffmpegPath = require("ffmpeg-static");

const W = 1080;
const H = 1920;
const FPS = 30;
const DUR = 42;
const TOTAL = Math.round(FPS * DUR);

const OUT = path.join(__dirname, "reel.mp4");
const COVER = path.join(__dirname, "reel-cover.png");
const WAV = path.join(__dirname, "assets", "bed.wav");

/* ---------------- fonts ---------------- */
const font = (file, alias) =>
  GlobalFonts.registerFromPath(path.join(__dirname, "assets", file), alias);

font("sg-400.woff2", "SGReg");
font("sg-500.woff2", "SGMed");
font("sg-600.woff2", "SGSemi");
font("sg-700.woff2", "SGBold");
font("inter-400.woff2", "IReg");
font("inter-500.woff2", "IMed");
font("inter-600.woff2", "ISemi");
font("inter-700.woff2", "IBold");

/* ---------------- palette ---------------- */
const C = {
  bg: "#07080b",
  green: "#3ddc84",
  greenSoft: "#a7f3c9",
  blue: "#5b8cff",
  violet: "#a78bfa",
  text: "#eef1f6",
  muted: "#9aa3b2",
  dim: "#6d7686",
  line: "rgba(255,255,255,0.10)",
};

const canvas = createCanvas(W, H);
const ctx = canvas.getContext("2d");

/* ---------------- math helpers ---------------- */
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

function smoothstep(a, b, x) {
  if (a === b) return x < a ? 0 : 1;
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function enter(t, at, dur = 0.8) {
  return easeOutCubic(clamp((t - at) / dur));
}

function win(t, start, end, fadeIn = 0.7, fadeOut = 0.7) {
  if (t < start || t > end) return 0;
  return smoothstep(start, start + fadeIn, t) * (1 - smoothstep(end - fadeOut, end, t));
}

/* ---------------- draw helpers ---------------- */
function roundRect(x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function fillRound(x, y, w, h, r, fill) {
  roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function strokeRound(x, y, w, h, r, stroke, lw = 1) {
  roundRect(x, y, w, h, r);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.stroke();
}

function T(text, x, y, size, face, color, align = "left", maxWidth) {
  ctx.font = `${size}px ${face}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  if (maxWidth) ctx.fillText(text, x, y, maxWidth);
  else ctx.fillText(text, x, y);
}

function spaced(text, x, y, spacing, size, face, color, align = "left") {
  ctx.font = `${size}px ${face}`;
  const chars = [...text];
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
  let cx = align === "center" ? x - total / 2 : align === "right" ? x - total : x;
  ctx.fillStyle = color;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  chars.forEach((ch, i) => {
    ctx.fillText(ch, cx, y);
    cx += widths[i] + spacing;
  });
  return total;
}

function greenGrad(y1, y2) {
  const g = ctx.createLinearGradient(0, y1, 0, y2);
  g.addColorStop(0, "#6ee7b7");
  g.addColorStop(0.45, "#3ddc84");
  g.addColorStop(1, "#5b8cff");
  return g;
}

function arrow(x, y, s, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(x - s / 2, y + s / 2);
  ctx.lineTo(x + s / 2, y - s / 2);
  ctx.moveTo(x - s / 6, y - s / 2);
  ctx.lineTo(x + s / 2, y - s / 2);
  ctx.lineTo(x + s / 2, y + s / 6);
  ctx.stroke();
}

function dot(x, y, r, color, glow = 0) {
  if (glow) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = glow;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/* ---------------- grain tiles ---------------- */
function makeGrain(seed) {
  const c = createCanvas(270, 480);
  const g = c.getContext("2d");
  let s = seed;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = 0; i < 5200; i++) {
    const a = rnd() * 0.5;
    g.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`;
    g.fillRect(rnd() * 270, rnd() * 480, 1, 1);
  }
  return c;
}
const grains = [makeGrain(11), makeGrain(29), makeGrain(53)];

/* ---------------- background ---------------- */
function orb(x, y, r, rgb, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${alpha})`);
  g.addColorStop(0.55, `rgba(${rgb},${alpha * 0.35})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawBG(t) {
  ctx.globalAlpha = 1;
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);

  orb(820 + Math.sin(t * 0.22) * 150, 380 + Math.cos(t * 0.18) * 120, 640, "61,220,132", 0.16);
  orb(180 + Math.cos(t * 0.17) * 170, 1380 + Math.sin(t * 0.21) * 130, 720, "91,140,255", 0.14);
  orb(900 + Math.sin(t * 0.11 + 2) * 180, 1500 + Math.cos(t * 0.15) * 100, 480, "167,139,250", 0.07);

  ctx.strokeStyle = "rgba(255,255,255,0.022)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y <= H; y += 90) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  const v = ctx.createRadialGradient(W / 2, H / 2, 280, W / 2, H / 2, 1150);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(0.7, "rgba(0,0,0,0.22)");
  v.addColorStop(1, "rgba(0,0,0,0.72)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}

function drawGrain(t) {
  const g = grains[Math.floor(t * 12) % grains.length];
  ctx.globalAlpha = 0.045;
  ctx.drawImage(g, 0, 0, W, H);
  ctx.globalAlpha = 1;
}

/* ---------------- shared components ---------------- */
function kicker(text, y, alpha, color = C.green) {
  if (alpha <= 0) return;
  ctx.globalAlpha = alpha;
  spaced(text, W / 2, y, 7, 24, "IMed", color, "center");
  ctx.globalAlpha = 1;
}

function chip(text, count, x, y, color, alpha = 1) {
  ctx.font = `28px IMed`;
  const tw = ctx.measureText(text).width;
  const cw = count ? 26 : 0;
  const w = tw + cw + 76;
  const h = 66;
  ctx.globalAlpha = alpha;
  fillRound(x, y - h / 2, w, h, h / 2, "rgba(255,255,255,0.04)");
  strokeRound(x, y - h / 2, w, h, h / 2, "rgba(255,255,255,0.10)", 1);
  dot(x + 26, y, 6, color, 10);
  T(text, x + 42, y + 1, 28, "IMed", "#cfd6e2");
  if (count) T(String(count), x + w - 26, y + 1, 24, "IReg", C.dim, "right");
  ctx.globalAlpha = 1;
  return w;
}

function chipWidth(text, count) {
  ctx.font = `28px IMed`;
  return ctx.measureText(text).width + (count ? 26 : 0) + 76;
}

/* ============================================================
   SCENE 1 — intro
   ============================================================ */
let avatar;
function drawIntro(t) {
  const a = win(t, 0, 5.9, 0.5, 0.65);
  if (a <= 0) return;

  const eAv = enter(t, 0.05, 1.1);
  const sc = 0.86 + 0.14 * eAv;
  ctx.save();
  ctx.globalAlpha = a * eAv;
  ctx.translate(W / 2, 500 + (1 - eAv) * 40);
  ctx.scale(sc, sc);

  const ring = ctx.createLinearGradient(-160, -160, 160, 160);
  ring.addColorStop(0, C.green);
  ring.addColorStop(0.55, "#6ee7b7");
  ring.addColorStop(1, C.blue);
  ctx.strokeStyle = ring;
  ctx.lineWidth = 6;
  ctx.shadowColor = "rgba(61,220,132,0.55)";
  ctx.shadowBlur = 55;
  ctx.beginPath();
  ctx.arc(0, 0, 154, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;

  if (avatar) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, 140, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(avatar, -140, -140, 280, 280);
    ctx.restore();
  }
  ctx.restore();

  kicker("PORTFOLIO · 2026", 800, a * enter(t, 0.55));

  const eName = enter(t, 0.7, 0.9);
  ctx.globalAlpha = a * eName;
  T("G SAI PRUDHVI", W / 2, 900 + (1 - eName) * 46, 82, "SGBold", C.text, "center", 920);

  const eReddy = enter(t, 0.95, 0.9);
  ctx.globalAlpha = a * eReddy;
  T("REDDY", W / 2, 1002 + (1 - eReddy) * 46, 82, "SGBold", greenGrad(950, 1040), "center");

  const eRole = enter(t, 1.25);
  ctx.globalAlpha = a * eRole;
  T("Software Developer · AI Evaluation Researcher", W / 2, 1110 + (1 - eRole) * 30, 38, "IReg", C.muted, "center");

  const ePill = enter(t, 1.55);
  if (ePill > 0) {
    ctx.globalAlpha = a * ePill;
    const label = "github.com/SaiPrudhviG";
    ctx.font = `30px IMed`;
    const w = ctx.measureText(label).width + 110;
    fillRound(W / 2 - w / 2, 1280 - 34, w, 68, 34, "rgba(61,220,132,0.07)");
    strokeRound(W / 2 - w / 2, 1280 - 34, w, 68, 34, "rgba(61,220,132,0.28)", 1);
    dot(W / 2 - w / 2 + 34, 1280, 6, C.green, 12);
    T(label, W / 2 - w / 2 + 54, 1282, 30, "IMed", C.greenSoft);
    arrow(W / 2 + w / 2 - 40, 1280, 15, C.green);
    ctx.globalAlpha = 1;
  }
}

/* ============================================================
   SCENE 2 — the archive / numbers
   ============================================================ */
function drawArchive(t) {
  const a = win(t, 4.95, 11.55, 0.65, 0.65);
  if (a <= 0) return;
  const lt = t - 5.3;

  kicker("THE ARCHIVE", 340, a * enter(t, 5.45));

  const count = Math.round(24 * easeOutCubic(clamp(lt / 1.5)));
  ctx.globalAlpha = a * enter(t, 5.4, 0.9);
  ctx.font = `300px SGBold`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = greenGrad(470, 760);
  ctx.fillText(String(count), W / 2, 640);
  ctx.globalAlpha = 1;

  const eLabel = enter(t, 5.9);
  ctx.globalAlpha = a * eLabel;
  spaced("PUBLIC REPOSITORIES", W / 2, 790, 7, 24, "IMed", C.muted, "center");
  ctx.globalAlpha = 1;

  const eLine = enter(t, 6.1);
  ctx.globalAlpha = a * eLine * 0.7;
  ctx.strokeStyle = C.line;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(140, 872);
  ctx.lineTo(W - 140, 872);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const stats = [
    ["6", "LANGUAGES"],
    ["8", "YEARS"],
    ["3", "FAT-A-FOT APPS"],
  ];
  stats.forEach(([num, label], i) => {
    const e = enter(t, 6.2 + i * 0.16);
    const cx = W / 2 + (i - 1) * 300;
    ctx.globalAlpha = a * e;
    T(num, cx, 985 + (1 - e) * 26, 78, "SGBold", greenGrad(930, 1020), "center");
    spaced(label, cx, 1055, 4, 18, "IMed", C.dim, "center");
    ctx.globalAlpha = 1;
  });

  const items = [
    ["Java", 16, "#f89820"],
    ["HTML", 3, "#e34c26"],
    ["C#", 1, "#178600"],
    ["R", 1, "#198ce7"],
    ["C++", 1, "#f34b7d"],
  ];
  const gap = 18;
  const widths = items.map(([label, n]) => chipWidth(label, n));
  const total = widths.reduce((x, y) => x + y, 0) + gap * (items.length - 1);
  let x = (W - total) / 2;
  items.forEach(([label, n, color], i) => {
    const e = enter(t, 6.7 + i * 0.12);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(0, (1 - e) * 24);
    ctx.globalAlpha = a * e;
    chip(label, n, x, 1180, color);
    ctx.restore();
    x += widths[i] + gap;
  });

  const eFoot = enter(t, 7.6);
  ctx.globalAlpha = a * eFoot;
  T("Every project public on GitHub.", W / 2, 1360, 30, "IReg", C.dim, "center");
  ctx.globalAlpha = 1;
}

/* ============================================================
   SCENE 3 — FAT-A-FOT
   ============================================================ */
const fatApps = [
  ["01", "Customer App", "Browse, order & track"],
  ["02", "Shopkeeper Console", "Menus, pricing & fulfilment"],
  ["03", "Delivery Partner App", "Assignments & delivery status"],
];

function drawFat(t) {
  const a = win(t, 10.55, 20.35, 0.65, 0.65);
  if (a <= 0) return;
  const lt = t - 10.9;

  kicker("FLAGSHIP PROJECT · 2019", 330, a * enter(t, 11.05));

  const eT = enter(t, 11.15, 0.9);
  ctx.globalAlpha = a * eT;
  ctx.font = `150px SGBold`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = greenGrad(380, 520);
  ctx.shadowColor = "rgba(61,220,132,0.35)";
  ctx.shadowBlur = 60;
  ctx.fillText("FAT-A-FOT", W / 2, 470 + (1 - eT) * 40, 940);
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;

  const eS = enter(t, 11.4);
  ctx.globalAlpha = a * eS;
  T("A three-app food ordering platform", W / 2, 570, 36, "IReg", C.muted, "center");
  ctx.globalAlpha = 1;

  const eD = enter(t, 11.6);
  ctx.globalAlpha = a * eD;
  T("A Zomato-style system built as one product,", W / 2, 650, 27, "IReg", C.dim, "center");
  T("split across three focused Android apps.", W / 2, 690, 27, "IReg", C.dim, "center");
  ctx.globalAlpha = 1;

  fatApps.forEach(([num, title, sub], i) => {
    const e = enter(t, 11.9 + i * 0.35, 0.85);
    if (e <= 0) return;
    const y = 790 + i * 222;
    ctx.save();
    ctx.globalAlpha = a * e;
    ctx.translate(0, (1 - e) * 60);

    fillRound(90, y, 900, 196, 26, "rgba(255,255,255,0.035)");
    strokeRound(90, y, 900, 196, 26, "rgba(255,255,255,0.09)", 1);

    // number badge
    const bg = ctx.createLinearGradient(0, y, 0, y + 196);
    bg.addColorStop(0, "rgba(61,220,132,0.16)");
    bg.addColorStop(1, "rgba(61,220,132,0.04)");
    fillRound(126, y + 52, 92, 92, 24, bg);
    strokeRound(126, y + 52, 92, 92, 24, "rgba(61,220,132,0.28)", 1);
    T(num, 172, y + 100, 32, "SGBold", C.green, "center");

    T(title, 258, y + 80, 37, "SGSemi", C.text);
    T(sub, 258, y + 128, 25, "IReg", C.muted);

    arrow(936, y + 98, 17, "rgba(255,255,255,0.45)");
    ctx.restore();
  });

  const eTags = enter(t, 13.2);
  const tags = ["Java", "Android", "SQLite"];
  const tws = tags.map((tg) => chipWidth(tg, 0));
  const gap = 14;
  const total = tws.reduce((x, y) => x + y, 0) + gap * (tags.length - 1);
  let x = (W - total) / 2;
  tags.forEach((tg, i) => {
    ctx.save();
    ctx.globalAlpha = a * eTags;
    ctx.translate(0, (1 - eTags) * 20);
    chip(tg, 0, x, 1540, C.green);
    ctx.restore();
    x += tws[i] + gap;
  });
}

/* ============================================================
   SCENE 4 — more work
   ============================================================ */
const moreWork = [
  ["C#", "#178600", "Food Ordering Management System", "Restaurant menu, ordering and billing on Windows.", ".NET · DESKTOP"],
  ["R", "#198ce7", "WhatsApp Data Analyser", "Chat exports turned into monthly message charts.", "DATA VIZ"],
  ["HTML", "#e34c26", "Banking Management System", "Manager and customer logins with transactions.", "WEB · TWO ROLES"],
];

function drawMore(t) {
  const a = win(t, 19.35, 28.35, 0.65, 0.65);
  if (a <= 0) return;

  kicker("MORE WORK", 330, a * enter(t, 19.85));

  const eT = enter(t, 19.95, 0.9);
  ctx.globalAlpha = a * eT;
  T("Beyond Android.", 90, 450 + (1 - eT) * 40, 86, "SGBold", C.text);
  ctx.globalAlpha = 1;

  moreWork.forEach(([lang, color, title, desc, meta], i) => {
    const e = enter(t, 20.3 + i * 0.3, 0.85);
    if (e <= 0) return;
    const y = 580 + i * 282;
    ctx.save();
    ctx.globalAlpha = a * e;
    ctx.translate((1 - e) * 90, 0);

    fillRound(90, y, 900, 250, 26, "rgba(255,255,255,0.032)");
    strokeRound(90, y, 900, 250, 26, "rgba(255,255,255,0.085)", 1);

    dot(130, y + 50, 7, color, 12);
    spaced(meta, 148, y + 50, 4, 19, "IMed", C.dim);
    T(lang, 960, y + 50, 22, "IMed", color, "right");

    T(title, 126, y + 118, 38, "SGSemi", C.text, "left", 780);
    T(desc, 126, y + 170, 26, "IReg", C.muted, "left", 790);

    arrow(936, y + 205, 16, "rgba(255,255,255,0.4)");
    ctx.restore();
  });

  const eF = enter(t, 21.5);
  ctx.globalAlpha = a * eF;
  T("24 public repositories in total", W / 2, 1480, 28, "IReg", C.dim, "center");
  ctx.globalAlpha = 1;
}

/* ============================================================
   SCENE 5 — how I build
   ============================================================ */
const steps = [
  ["01", "Learn", "Start with the docs, then break things."],
  ["02", "Build", "Ship a working version, not a perfect plan."],
  ["03", "Evaluate", "Test it, measure it, then make it better."],
];

function drawProcess(t) {
  const a = win(t, 27.35, 34.95, 0.65, 0.65);
  if (a <= 0) return;

  kicker("HOW I BUILD & EVALUATE", 340, a * enter(t, 27.85));

  const eT = enter(t, 27.95, 0.9);
  ctx.globalAlpha = a * eT;
  T("Learn. Build.", 90, 460 + (1 - eT) * 40, 84, "SGBold", C.text);
  T("Evaluate.", 90, 556 + (1 - eT) * 40, 84, "SGBold", greenGrad(510, 600));
  ctx.globalAlpha = 1;

  steps.forEach(([num, title, desc], i) => {
    const e = enter(t, 28.4 + i * 0.35, 0.85);
    if (e <= 0) return;
    const y = 720 + i * 210;
    ctx.save();
    ctx.globalAlpha = a * e;
    ctx.translate((1 - e) * 50, 0);

    T(num, 96, y, 66, "SGBold", "rgba(255,255,255,0.12)");
    T(title, 240, y - 4, 44, "SGSemi", C.text);
    T(desc, 240, y + 52, 26, "IReg", C.muted, "left", 700);

    if (i < steps.length - 1) {
      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(96, y + 108);
      ctx.lineTo(960, y + 108);
      ctx.stroke();
    }
    ctx.restore();
  });

  const eF = enter(t, 29.9);
  ctx.globalAlpha = a * eF;
  const label = "Idea  →  app  →  evaluated";
  ctx.font = `34px SGMed`;
  const w = ctx.measureText(label).width + 96;
  fillRound(W / 2 - w / 2, 1430, w, 92, 46, "rgba(61,220,132,0.06)");
  strokeRound(W / 2 - w / 2, 1430, w, 92, 46, "rgba(61,220,132,0.25)", 1);
  T(label, W / 2, 1478, 34, "SGMed", C.greenSoft, "center");
  ctx.globalAlpha = 1;
}

/* ============================================================
   SCENE 6 — CTA
   ============================================================ */
function drawCTA(t) {
  const a = win(t, 33.95, 42.2, 0.7, 0.9);
  if (a <= 0) return;

  const eAv = enter(t, 34.45, 1.0);
  ctx.save();
  ctx.globalAlpha = a * eAv;
  ctx.translate(W / 2, 520 + (1 - eAv) * 30);
  const ring = ctx.createLinearGradient(-100, -100, 100, 100);
  ring.addColorStop(0, C.green);
  ring.addColorStop(1, C.blue);
  ctx.strokeStyle = ring;
  ctx.lineWidth = 4;
  ctx.shadowColor = "rgba(61,220,132,0.5)";
  ctx.shadowBlur = 40;
  ctx.beginPath();
  ctx.arc(0, 0, 104, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  if (avatar) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(avatar, -96, -96, 192, 192);
    ctx.restore();
  }
  ctx.restore();

  kicker("OPEN TO PHD PROGRAMS & SOFTWARE ROLES", 660, a * enter(t, 34.7));

  const e1 = enter(t, 34.85, 0.9);
  ctx.globalAlpha = a * e1;
  T("Let's build", W / 2, 800 + (1 - e1) * 40, 92, "SGBold", C.text, "center");

  const e2 = enter(t, 35.05, 0.9);
  ctx.globalAlpha = a * e2;
  ctx.font = `92px SGBold`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = greenGrad(850, 960);
  ctx.shadowColor = "rgba(61,220,132,0.3)";
  ctx.shadowBlur = 50;
  ctx.fillText("something real.", W / 2, 900 + (1 - e2) * 40, 940);
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;

  const e3 = enter(t, 35.35);
  ctx.globalAlpha = a * e3;
  T("PhD programs · software & AI-evaluation roles", W / 2, 1010, 30, "IReg", C.muted, "center");
  ctx.globalAlpha = 1;

  const e4 = enter(t, 35.6);
  if (e4 > 0) {
    const label = "saiprudhvireddyg69@gmail.com";
    ctx.font = `32px IMed`;
    const w = ctx.measureText(label).width + 130;
    ctx.globalAlpha = a * e4;
    fillRound(W / 2 - w / 2, 1076, w, 84, 42, "rgba(61,220,132,0.10)");
    strokeRound(W / 2 - w / 2, 1076, w, 84, 42, "rgba(61,220,132,0.38)", 1.5);
    dot(W / 2 - w / 2 + 42, 1118, 7, C.green, 14);
    T(label, W / 2 - w / 2 + 66, 1119, 32, "IMed", C.greenSoft);
    arrow(W / 2 + w / 2 - 46, 1118, 17, C.green);
    ctx.globalAlpha = 1;
  }

  const e5 = enter(t, 35.9);
  ctx.globalAlpha = a * e5;
  T("github.com/SaiPrudhviG · linkedin.com/in/sai-prudhvi-reddy", W / 2, 1228, 25, "IReg", C.muted, "center");
  T("Suryapet, Telangana, India · open to relocation", W / 2, 1282, 25, "IReg", C.dim, "center");
  ctx.globalAlpha = 1;

  const e7 = enter(t, 37.2);
  ctx.globalAlpha = a * e7 * 0.8;
  spaced("PORTFOLIO · 2026", W / 2, 1580, 8, 20, "IMed", "rgba(255,255,255,0.28)", "center");
  ctx.globalAlpha = 1;
}

/* ============================================================
   Frame composition
   ============================================================ */
function drawFrame(t) {
  drawBG(t);

  drawIntro(t);
  drawArchive(t);
  drawFat(t);
  drawMore(t);
  drawProcess(t);
  drawCTA(t);

  drawGrain(t);

  // progress bar
  ctx.globalAlpha = 1;
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  ctx.fillRect(0, H - 7, W, 7);
  const p = clamp(t / DUR);
  const g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, C.green);
  g.addColorStop(1, C.blue);
  ctx.fillStyle = g;
  ctx.fillRect(0, H - 7, W * p, 7);
}

/* ============================================================
   Audio bed
   ============================================================ */
function buildAudio(file) {
  const sr = 44100;
  const n = Math.floor(sr * DUR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);

  const chords = [
    [220.0, 261.63, 329.63], // Am
    [174.61, 220.0, 261.63], // F
    [261.63, 329.63, 392.0], // C
    [196.0, 246.94, 293.66], // G
  ];
  const seg = 7.0;

  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const ci = Math.floor(t / seg) % chords.length;
    const local = t % seg;
    const env = smoothstep(0, 1.4, local) * (1 - smoothstep(seg - 1.8, seg, local));
    let sl = 0;
    let sr2 = 0;
    for (const f of chords[ci]) {
      sl += Math.sin(2 * Math.PI * f * t) * 0.5 + Math.sin(2 * Math.PI * f * 1.003 * t) * 0.22;
      sr2 += Math.sin(2 * Math.PI * f * 0.997 * t) * 0.5 + Math.sin(2 * Math.PI * f * 2 * t) * 0.1;
    }
    L[i] += sl * 0.028 * env;
    R[i] += sr2 * 0.028 * env;
  }

  // soft kick
  for (let k = 5.3; k < 34.2; k += 0.6) {
    const start = Math.floor(k * sr);
    const len = Math.floor(0.3 * sr);
    for (let j = 0; j < len && start + j < n; j++) {
      const dt = j / sr;
      const v = Math.sin(2 * Math.PI * 54 * dt) * Math.exp(-15 * dt) * 0.22;
      L[start + j] += v;
      R[start + j] += v;
    }
  }

  // hats (light noise ticks)
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  for (let k = 5.45; k < 34.2; k += 0.6) {
    const start = Math.floor(k * sr);
    const len = Math.floor(0.09 * sr);
    for (let j = 0; j < len && start + j < n; j++) {
      const dt = j / sr;
      const v = (rnd() * 2 - 1) * Math.exp(-55 * dt) * 0.035;
      L[start + j] += v;
      R[start + j] += v * 0.85;
    }
  }

  // risers before scene changes
  const transitions = [5.3, 10.9, 19.7, 27.7, 34.3];
  for (const tr of transitions) {
    const start = Math.floor((tr - 0.9) * sr);
    const len = Math.floor(0.9 * sr);
    for (let j = 0; j < len && start + j < n; j++) {
      const dt = j / sr;
      const env = Math.pow(dt / 0.9, 2.2);
      const v = (rnd() * 2 - 1) * env * 0.03;
      L[start + j] += v;
      R[start + j] += v;
    }
  }

  // master fades
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const fade = smoothstep(0, 1.0, t) * (1 - smoothstep(DUR - 2.4, DUR, t));
    L[i] *= fade;
    R[i] *= fade;
  }

  let peak = 0;
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const gain = peak > 0 ? 0.82 / peak : 1;

  const buf = Buffer.alloc(44 + n * 4);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + n * 4, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(sr, 24);
  buf.writeUInt32LE(sr * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(n * 4, 40);

  let off = 44;
  for (let i = 0; i < n; i++) {
    buf.writeInt16LE(Math.round(clamp(L[i] * gain, -1, 1) * 32767), off);
    buf.writeInt16LE(Math.round(clamp(R[i] * gain, -1, 1) * 32767), off + 2);
    off += 4;
  }
  fs.writeFileSync(file, buf);
}

/* ============================================================
   Render
   ============================================================ */
async function main() {
  console.log("Loading avatar…");
  avatar = await loadImage(path.join(__dirname, "assets", "avatar.png"));

  console.log("Building audio bed…");
  buildAudio(WAV);

  console.log(`Encoding ${TOTAL} frames at ${W}x${H}@${FPS}…`);
  const ff = spawn(
    ffmpegPath,
    [
      "-y",
      "-f", "rawvideo",
      "-pixel_format", "rgba",
      "-video_size", `${W}x${H}`,
      "-framerate", String(FPS),
      "-i", "pipe:0",
      "-i", WAV,
      "-c:v", "libx264",
      "-preset", "medium",
      "-crf", "20",
      "-pix_fmt", "yuv420p",
      "-profile:v", "high",
      "-c:a", "aac",
      "-b:a", "160k",
      "-shortest",
      "-movflags", "+faststart",
      OUT,
    ],
    { stdio: ["pipe", "inherit", "inherit"] }
  );

  const closed = once(ff, "close");

  for (let f = 0; f < TOTAL; f++) {
    const t = f / FPS;
    drawFrame(t);

    if (f === Math.round(14.8 * FPS)) {
      fs.writeFileSync(COVER, await canvas.encode("png"));
      console.log("Saved cover frame.");
    }

    // canvas.data() returns the RGBA bytes of the frame (the canvas is fully opaque, so premultiplied == straight).
    const raw = canvas.data();
    if (raw.length !== W * H * 4) throw new Error(`Unexpected frame size: ${raw.length}`);
    if (!ff.stdin.write(raw)) await once(ff.stdin, "drain");

    if (f % 90 === 0) {
      process.stdout.write(`  ${f}/${TOTAL} (${((f / TOTAL) * 100).toFixed(0)}%)\r`);
    }
  }

  ff.stdin.end();
  const [code] = await closed;
  if (code !== 0) throw new Error(`ffmpeg exited with ${code}`);
  console.log(`\nDone: ${OUT}`);
  console.log(`Cover: ${COVER}`);
}

async function testFrames() {
  avatar = await loadImage(path.join(__dirname, "assets", "avatar.png"));
  const times = (process.env.TEST_FRAMES || "1,7,14,22,30,37")
    .split(",")
    .map(Number);
  for (const t of times) {
    drawFrame(t);
    fs.writeFileSync(path.join(__dirname, `frame-${t}.png`), await canvas.encode("png"));
  }
  console.log("Saved test frames:", times.join(", "));
}

if (process.env.TEST_FRAMES) {
  testFrames().catch((err) => {
    console.error(err);
    process.exit(1);
  });
} else {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

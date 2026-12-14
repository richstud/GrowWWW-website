// Motion and interaction helpers. Every effect stops when its screen is left.
import { Haptics, ImpactStyle } from "@capacitor/haptics";

export const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Stop = () => void;
let stops: Stop[] = [];
export const track = (s: Stop) => stops.push(s);
export const stopAll = () => { stops.forEach((s) => { try { s(); } catch { /* ignore */ } }); stops = []; };

export function tap(style: "light" | "medium" = "light") {
  Haptics.impact({ style: style === "light" ? ImpactStyle.Light : ImpactStyle.Medium }).catch(() => { /* browser */ });
}

/* ---------- Gold constellation behind the hero ---------- */
export function particles(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0, h = 0, raf = 0;
  const pts: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
  const resize = () => {
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  const n = Math.round(Math.min(46, (w * h) / 9000));
  for (let i = 0; i < n; i++) pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 1.6 + 0.6 });
  let touch: { x: number; y: number } | null = null;
  const onTouch = (e: PointerEvent) => { const b = canvas.getBoundingClientRect(); touch = { x: e.clientX - b.left, y: e.clientY - b.top }; };
  const onLeave = () => { touch = null; };
  canvas.parentElement!.addEventListener("pointermove", onTouch);
  canvas.parentElement!.addEventListener("pointerdown", onTouch);
  canvas.parentElement!.addEventListener("pointerup", onLeave);
  const frame = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      if (touch) { const dx = p.x - touch.x, dy = p.y - touch.y, d = Math.hypot(dx, dy); if (d < 90) { p.x += dx / d * 1.6; p.y += dy / d * 1.6; } }
    }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 110) { ctx.strokeStyle = `hsla(40,70%,65%,${(1 - d / 110) * 0.28})`; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
    for (const p of pts) { ctx.fillStyle = "hsla(42,85%,70%,0.85)"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
    raf = requestAnimationFrame(frame);
  };
  if (reduceMotion()) { frame(); cancelAnimationFrame(raf); } else frame();
  window.addEventListener("resize", resize);
  track(() => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); });
}

/* ---------- Rotating word in the headline ---------- */
export function rotateWords(el: HTMLElement, words: string[]) {
  let i = 0;
  const id = window.setInterval(() => {
    el.classList.add("out");
    window.setTimeout(() => { i = (i + 1) % words.length; el.textContent = words[i]; el.classList.remove("out"); }, 380);
  }, 2400);
  track(() => clearInterval(id));
}

/* ---------- Numbers that count up when they come into view ---------- */
export function counters(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduceMotion()) { el.textContent = String(target); return; }
      const t0 = performance.now(), dur = 1400;
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - k, 3);
        el.textContent = String(Math.round(target * eased));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    track(() => io.disconnect());
  });
}

/* ---------- Sections rise in as you scroll ---------- */
export function reveal(root: HTMLElement) {
  const els = root.querySelectorAll<HTMLElement>(".rv");
  if (reduceMotion()) { els.forEach((e) => e.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { (e.target as HTMLElement).classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  els.forEach((e) => io.observe(e));
  track(() => io.disconnect());
}

/* ---------- Auto-playing showcase with swipe ---------- */
export function carousel(root: HTMLElement, interval = 4200) {
  const slides = Array.from(root.querySelectorAll<HTMLElement>(".slide"));
  const dots = Array.from(root.querySelectorAll<HTMLElement>(".dot"));
  const labels = Array.from(root.querySelectorAll<HTMLElement>(".sc-tab"));
  let i = 0, timer = 0, startX = 0;
  const show = (n: number) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("on", k === i));
    dots.forEach((d, k) => { d.classList.toggle("on", k === i); d.style.setProperty("--dur", interval + "ms"); });
    labels.forEach((d, k) => d.classList.toggle("on", k === i));
  };
  const play = () => { clearInterval(timer); if (!reduceMotion()) timer = window.setInterval(() => show(i + 1), interval); };
  labels.forEach((l, k) => l.addEventListener("click", () => { tap(); show(k); play(); }));
  root.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
  root.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { tap(); show(i + (dx < 0 ? 1 : -1)); play(); }
  });
  show(0); play();
  track(() => clearInterval(timer));
}

/* ---------- Live-looking candlestick chart (demo data) ---------- */
export function candleChart(canvas: HTMLCanvasElement, onEvent: (msg: string, kind: "buy" | "sell" | "info") => void, pnlEl: HTMLElement, priceEl: HTMLElement) {
  const ctx = canvas.getContext("2d")!;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0, h = 0;
  const resize = () => { w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  resize();
  type C = { o: number; h: number; l: number; c: number; mark?: "B" | "S" };
  const candles: C[] = [];
  let price = 24850;
  for (let k = 0; k < 34; k++) {
    const o = price, c = o + (Math.random() - 0.48) * 40;
    candles.push({ o, c, h: Math.max(o, c) + Math.random() * 14, l: Math.min(o, c) - Math.random() * 14 });
    price = c;
  }
  let live = { o: price, c: price, h: price, l: price } as C;
  let pos: null | { entry: number; bars: number; peak: number } = null, pnl = 0, day = 0, ticks = 0, drift = 0.1;
  const ema = (arr: number[], n: number) => { const k = 2 / (n + 1); let e = arr[0]; return arr.map((v) => (e = v * k + e * (1 - k))); };
  const fmt = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 1, minimumFractionDigits: 1 });

  const draw = () => {
    const all = [...candles, live];
    const hi = Math.max(...all.map((c) => c.h)), lo = Math.min(...all.map((c) => c.l));
    const pad = 12, y = (v: number) => pad + (hi - v) / (hi - lo || 1) * (h - pad * 2);
    const cw = w / all.length;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "hsla(35,18%,30%,0.35)"; ctx.lineWidth = 1;
    for (let g = 1; g < 4; g++) { const gy = (h / 4) * g; ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }
    all.forEach((c, k) => {
      const x = k * cw + cw / 2, up = c.c >= c.o;
      ctx.strokeStyle = ctx.fillStyle = up ? "hsl(152,55%,50%)" : "hsl(4,70%,60%)";
      ctx.beginPath(); ctx.moveTo(x, y(c.h)); ctx.lineTo(x, y(c.l)); ctx.stroke();
      const top = y(Math.max(c.o, c.c)), bh = Math.max(1.5, Math.abs(y(c.o) - y(c.c)));
      ctx.fillRect(x - cw * 0.32, top, cw * 0.64, bh);
      if (c.mark) {
        ctx.fillStyle = c.mark === "B" ? "hsl(152,55%,50%)" : "hsl(42,85%,68%)";
        const my = c.mark === "B" ? y(c.l) + 12 : y(c.h) - 12;
        ctx.beginPath(); ctx.arc(x, my, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#0e0c0b"; ctx.font = "600 9px Hanken Grotesk, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(c.mark, x, my + 0.5);
      }
    });
    const e = ema(all.map((c) => c.c), 6);
    ctx.strokeStyle = "hsl(42,85%,68%)"; ctx.lineWidth = 1.6; ctx.beginPath();
    e.forEach((v, k) => { const x = k * cw + cw / 2; k ? ctx.lineTo(x, y(v)) : ctx.moveTo(x, y(v)); }); ctx.stroke();
    const ly = y(live.c);
    ctx.setLineDash([3, 3]); ctx.strokeStyle = "hsla(42,85%,68%,0.6)"; ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(w, ly); ctx.stroke(); ctx.setLineDash([]);
    return e;
  };

  const tick = () => {
    if (Math.random() < 0.08) drift = (Math.random() - 0.45) * 2.2;
    const step = (Math.random() - 0.5) * 9 + drift;
    live.c += step; live.h = Math.max(live.h, live.c); live.l = Math.min(live.l, live.c);
    priceEl.textContent = fmt(live.c);
    priceEl.classList.toggle("dn", step < 0);
    pnl = pos ? (live.c - pos.entry) * 75 : 0;
    const shown = day + pnl;
    pnlEl.textContent = (shown >= 0 ? "+₹" : "−₹") + Math.abs(Math.round(shown)).toLocaleString("en-IN");
    pnlEl.classList.toggle("dn", shown < 0);
    if (++ticks % 4 === 0) {
      const e = draw();
      const prevAbove = candles[candles.length - 1].c > e[e.length - 2];
      const nowAbove = live.c > e[e.length - 1];
      candles.push(live); candles.shift();
      if (pos) { pos.bars++; pos.peak = Math.max(pos.peak, live.c); }
      const gain = pos ? live.c - pos.entry : 0;
      if (!pos && nowAbove && !prevAbove) { live.mark = "B"; pos = { entry: live.c, bars: 0, peak: live.c }; onEvent(`BUY 75 NIFTY @ ${fmt(live.c)} · SL ${fmt(live.c - 30)} · target ${fmt(live.c + 45)}`, "buy"); tap(); }
      else if (pos && (gain >= 45 || gain <= -30 || (pos.bars >= 5 && live.c < pos.peak - 18))) {
        const why = gain >= 45 ? "target hit" : gain <= -30 ? "stop loss" : "trailing stop";
        live.mark = "S"; onEvent(`EXIT @ ${fmt(live.c)} · ${why} · ${pnl >= 0 ? "+" : "−"}₹${Math.abs(Math.round(pnl)).toLocaleString("en-IN")}`, "sell"); day += pnl; pos = null; tap();
      }
      live = { o: live.c, c: live.c, h: live.c, l: live.c };
    } else draw();
  };
  draw();
  onEvent("Strategy started · 6 EMA crossover · risk limit ₹5,000/day", "info");
  const id = reduceMotion() ? 0 : window.setInterval(tick, 260);
  window.addEventListener("resize", resize);
  track(() => { clearInterval(id); window.removeEventListener("resize", resize); });
}

/* ---------- Gold burst when an enquiry is sent ---------- */
export function burst(host: HTMLElement) {
  if (reduceMotion()) return;
  for (let i = 0; i < 36; i++) {
    const s = document.createElement("i");
    s.className = "bit";
    const a = (Math.PI * 2 * i) / 36 + Math.random() * 0.3, d = 80 + Math.random() * 110;
    s.style.setProperty("--x", Math.cos(a) * d + "px");
    s.style.setProperty("--y", Math.sin(a) * d + "px");
    s.style.setProperty("--r", Math.random() * 360 + "deg");
    s.style.animationDelay = Math.random() * 120 + "ms";
    host.appendChild(s);
    setTimeout(() => s.remove(), 1600);
  }
}

/* ---------- Press ripple on buttons and cards ---------- */
export function ripples() {
  document.addEventListener("pointerdown", (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>(".btn, .svc, .quick-btn, .item, .card, .chip");
    if (!el) return;
    const b = el.getBoundingClientRect();
    const r = document.createElement("span");
    r.className = "ripple";
    const size = Math.max(b.width, b.height) * 2;
    r.style.width = r.style.height = size + "px";
    r.style.left = e.clientX - b.left - size / 2 + "px";
    r.style.top = e.clientY - b.top - size / 2 + "px";
    el.appendChild(r);
    setTimeout(() => r.remove(), 650);
  });
}

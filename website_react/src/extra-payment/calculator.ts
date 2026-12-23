/**
 * Extra mortgage payment analysis.
 *
 * The mortgage math reproduces the "Extra Payment" spreadsheet: a monthly
 * schedule that starts today and steps 30.42 days per month, five scenarios
 * (no extra, then 1/4, 1/2, 3/4 and all of the maximum extra payment), and a
 * final month that counts a full payment. The investing comparison assumes a
 * steady return compounded monthly, before taxes and fees.
 */

/** esc is escrow (property taxes and insurance): part of the monthly payment, but paid in every scenario. */
type Inputs = { amt: number; rate: number; yrs: number; max: number; esc: number; ret: number; hz: number };
type Key = keyof Inputs;

type Scenario = {
  extra: number;
  interest: number;
  ext: number;
  principal: number;
  total: number;
  /** Index of the first month with a zero balance (the payoff row), or null. */
  off: number | null;
  /** Balance at the start of each month, then after each payment. */
  bal: number[];
  saved: number;
  months: number;
  date: Date | null;
  /** Investment value at the look-ahead horizon: invest the extra / pay off early then invest. */
  inv: number;
  pre: number;
};

type Model = { v: Inputs; pay: number; sc: Scenario[]; hz: number; fv: (a: number, m: number) => number };
type Line = { arr: number[]; col: string; name: string };
type Mark = [month: number, text: string, color: string, row: number];

const DEF: Inputs = { amt: 380000, rate: 6.5, yrs: 30, max: 500, esc: 0, ret: 8, hz: 40 };
const LIM: Record<Key, [number, number]> = {
  amt: [1, 5e7], rate: [0, 30], yrs: [1, 50], max: [0, 1e6], esc: [0, 1e5], ret: [0, 30], hz: [1, 70],
};
const KEYS = Object.keys(DEF) as Key[];
const fmtIn: Record<Key, (v: number) => string> = {
  amt: (v) => v.toLocaleString("en-US"),
  rate: (v) => v.toFixed(2),
  yrs: (v) => String(v),
  max: (v) => v.toLocaleString("en-US"),
  esc: (v) => v.toLocaleString("en-US"),
  ret: (v) => v.toFixed(1),
  hz: (v) => String(v),
};

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const input = (id: string) => $<HTMLInputElement>(id);
/**
 * Dollar amounts shown to the visitor: whole dollars, rounded up. The math
 * itself keeps the cents. (The tiny offset stops float noise like 500.0000001
 * from showing as $501.)
 */
const usd = (n: number) =>
  (n < 0 ? "-" : "") + "$" + Math.ceil(Math.abs(n) - 1e-6).toLocaleString("en-US");
const usdExtra = usd;
const num = (s: string) => parseFloat(s.replace(/[^0-9.]/g, ""));
const ymo = (m: number) => {
  const y = Math.floor(m / 12), r = m % 12;
  return `${y} year${y === 1 ? "" : "s"}, ${r} month${r === 1 ? "" : "s"}`;
};
/** Excel's ROUND: halves away from zero. */
const round = (x: number) => Math.sign(x) * Math.round(Math.abs(x));
const today = (() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; })();
const dateAt = (idx: number) => new Date(today.getTime() + idx * 30.42 * 864e5);
const dfmt = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const money = (v: number) =>
  !v ? "$0" : v >= 1e6 ? "$" + +(v / 1e6).toFixed(2) + "M" : "$" + Math.round(v / 1000) + "k";
const label = (s: Scenario) => (s.extra ? `Extra ${usdExtra(s.extra)}/mo` : "No extra");
const halo = "paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round";

function pmt(P: number, ratePct: number, yrs: number) {
  const i = ratePct / 100 / 12, n = yrs * 12;
  return i ? (P * i) / (1 - Math.pow(1 + i, -n)) : P / n;
}

function simulate(P: number, ratePct: number, pay: number, extra: number) {
  const r = ratePct / 100;
  let F = P, interest = 0, paid = 0, ext = 0, k = 0, off: number | null = null;
  const bal = [P];
  while (k < 1200) {
    k++;
    const B = F > 1e-7 ? F : 0;
    if (B === 0) { off = k; break; }
    const I = (B * r) / 12;
    interest += I; paid += pay; ext += extra;
    F = B + I - pay - extra;
    bal.push(Math.max(F, 0));
  }
  return { extra, interest, ext, principal: P - ext, total: paid + ext, off, bal };
}

function readInputs(): Inputs {
  const v = { ...DEF };
  for (const k of KEYS) {
    let x = num(input(k).value);
    if (!isFinite(x)) x = DEF[k];
    v[k] = Math.min(LIM[k][1], Math.max(LIM[k][0], k === "yrs" || k === "hz" ? Math.round(x) : x));
  }
  v.hz = Math.max(v.hz, v.yrs); // the look-ahead is never shorter than the mortgage
  return v;
}

function nice(m: number) {
  const raw = m / 4, p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].map((f) => f * p).find((s) => s >= raw - 1e-9)!;
  return { max: step * 4, step };
}

export function startCalculator() {
  let sel = 4;
  let R: Model | null = null;

  // While a slider is moving, axes only grow; they settle shortly after it stops.
  const axes: Record<string, { max: number; step: number }> = {};
  let sliding = false, slideT = 0, raf = 0;
  const scale = (k: string, m: number) => {
    const t = nice(m), c = axes[k];
    if (!c || !sliding || t.max > c.max) axes[k] = t;
    return axes[k];
  };
  const slide = () => {
    sliding = true;
    clearTimeout(slideT);
    slideT = window.setTimeout(() => { sliding = false; drawAll(); }, 600);
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; calc(); });
  };

  function calc() {
    const v = readInputs();
    const hzR = input("hzR"), hzBox = input("hz");
    hzR.min = String(v.yrs);
    if (num(hzBox.value) < v.yrs && document.activeElement !== hzBox) { hzBox.value = String(v.yrs); hzR.value = String(v.yrs); }

    const pay = pmt(v.amt, v.rate, v.yrs);
    const ir = v.ret / 100 / 12, N = v.hz * 12;
    const fv = (a: number, m: number) => (m <= 0 ? 0 : ir ? (a * ((1 + ir) ** m - 1)) / ir : a * m);
    const raw = [0, v.max / 4, (v.max / 4) * 2, (v.max / 4) * 3, v.max].map((e) => simulate(v.amt, v.rate, pay, e));
    const b = raw[0], m0 = b.bal.length - 1;
    const sc: Scenario[] = raw.map((s) => {
      const m = s.bal.length - 1;
      return {
        ...s,
        saved: b.total - s.total,
        months: s.off && b.off ? -round(((s.off - b.off) * 30.42) / 365 * 12) : 0,
        date: s.off ? dateAt(s.off) : null,
        inv: fv(s.extra, N) + fv(pay, N - m0),
        pre: fv(pay + s.extra, N - m),
      };
    });
    R = { v, pay, sc, hz: v.hz, fv };
    render();
  }

  function render() {
    if (!R) return;
    const { pay, sc } = R, s = sc[sel], b = sc[0];
    // Payment per month includes the selected scenario's extra payment
    // Total payment per month: mortgage, plus the selected scenario's extra payment, plus escrow
    const esc = R.v.esc;
    $("pmt").textContent = usd(pay + s.extra + esc);
    $("pmtNote").textContent = s.extra || esc
      ? [`${usd(pay)} mortgage`, s.extra ? `${usdExtra(s.extra)} extra` : "", esc ? `${usdExtra(esc)} escrow` : ""].filter(Boolean).join(" + ")
      : "Mortgage only, no extra";
    const rt = R.v.ret.toFixed(1).replace(/\.0$/, "") + "%";

    $("seg").innerHTML = sc
      .map((x, i) => `<button type="button" data-s="${i}" aria-pressed="${i === sel}">${label(x)}</button>`)
      .join("");
    $("headline").textContent =
      sel === 0
        ? `With no extra payment you pay ${usd(b.interest)} in interest and finish in ${
            b.date ? b.date.toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "more than 100 years"
          }.`
        : `Paying ${usdExtra(s.extra)} extra a month saves ${usd(s.saved)} and ${ymo(s.months)}.`;

    const kpis: [string, string, string, boolean][] = [
      ["Total interest paid", usd(s.interest), sel ? `${usd(b.interest - s.interest)} less than no extra` : "Baseline", sel > 0],
      ["Date paid off", s.date ? dfmt(s.date) : "Not within 100 years", sel ? `${ymo(s.months)} sooner` : "Baseline", sel > 0],
      ["Total payments made", usd(s.total), sel ? `${usd(s.saved)} saved` : "Baseline", sel > 0],
      ["Extra payments made", usd(s.ext), `${usdExtra(s.extra)} a month`, false],
    ];
    $("kpis").innerHTML = kpis
      .map(([a, v, d, up]) => `<div class="xp-kpi"><small>${a}</small><b>${v}</b><i class="${up ? "up" : ""}">${d}</i></div>`)
      .join("");

    const f = sc[sel || 4], ex = usdExtra(f.extra), d = f.inv - f.pre;
    $("invYrs").textContent = String(R.hz);
    $("iseg").innerHTML = sc
      .slice(1)
      .map((x, k) => `<button type="button" data-s="${k + 1}" aria-pressed="${k + 1 === (sel || 4)}">${label(x)}</button>`)
      .join("");
    $("invHead").textContent = !f.extra
      ? "What if you invested the extra instead?"
      : d >= 0
        ? `Investing ${ex} a month at ${rt} beats paying the mortgage off early by ${usd(d)}`
        : `Paying the mortgage off early beats investing ${ex} a month at ${rt} by ${usd(-d)}`;
    $("invSub").textContent = !f.extra
      ? "Set a maximum extra payment to compare."
      : `After ${R.hz} years, investing ${ex} a month${
          R.hz > R.v.yrs ? `, plus your ${usd(pay)} payment once the regular mortgage ends,` : ""
        } grows to ${usd(f.inv)}. Paying off early and then investing your freed-up ${usd(pay + f.extra)} a month for the last ${ymo(
          Math.max(R.hz * 12 - (f.bal.length - 1), 0),
        )} grows to ${usd(f.pre)}.`;

    drawAll();
  }

  function drawAll() { drawCost(); drawInv(); }

  // Stacked cost columns per scenario, with years saved on a second axis
  const svg = $("bal") as unknown as SVGSVGElement, tip = $("tip");
  let geo: { L: number; bw: number; T: number; cx: (i: number) => number } | null = null;
  function drawCost() {
    if (!R || !svg.clientWidth) return;
    const W = svg.clientWidth, H = svg.clientHeight || 380;
    const L = 56, Rt = 56, T = 26, B = 50, w = W - L - Rt, h = H - T - B;
    const sc = R.sc, P = R.v.amt;
    const ly = scale("cost", Math.max(...sc.map((s) => s.interest + P)));
    const ry = scale("yrs", Math.max(...sc.map((s) => s.months / 12), 1));
    const y = (v: number) => T + h - (v / ly.max) * h, yr = (v: number) => T + h - (v / ry.max) * h;
    const bw = w / sc.length, cw = Math.min(bw * 0.58, 96), cx = (i: number) => L + bw * (i + 0.5);
    let g = "";
    for (let t = 0; t <= 4; t++) {
      const yy = y(ly.step * t);
      g += `<line x1="${L}" x2="${W - Rt}" y1="${yy}" y2="${yy}" style="stroke:var(--ledger-rule)" stroke-width="1"/>`;
      g += `<text x="${L - 8}" y="${yy + 4}" text-anchor="end">${money(ly.step * t)}</text>`;
      g += `<text x="${W - Rt + 8}" y="${yy + 4}">${+(ry.step * t).toFixed(1)} yrs</text>`;
    }
    g += `<text class="ax" x="${L - 8}" y="${T - 12}" text-anchor="end">Dollars</text><text class="ax" x="${W}" y="${T - 12}" text-anchor="end">Years saved</text>`;
    const cols = ["var(--c-pri)", "var(--c-ext)", "var(--c-int)"], tcol = ["var(--on-pri)", "var(--on-ext)", "var(--on-int)"];
    sc.forEach((s, i) => {
      const on = i === sel;
      let base = 0, r = "", t = "";
      [s.principal, s.ext, s.interest].forEach((v, j) => {
        if (v <= 0) return;
        const top = y(base + v), sh = Math.max(y(base) - top, 0);
        r += `<rect x="${cx(i) - cw / 2}" y="${top}" width="${cw}" height="${sh}" style="fill:${cols[j]}"/>`;
        t += sh >= 18
          ? `<text x="${cx(i)}" y="${top + sh / 2 + 4.5}" text-anchor="middle" style="fill:${tcol[j]};font-weight:700">${cw < 80 ? money(v) : usd(v)}</text>`
          : `<text x="${cx(i) + cw / 2 + 4}" y="${top + sh / 2 + 4.5}" style="fill:var(--ink);font-weight:700;${halo}">${money(v)}</text>`;
        base += v;
      });
      g += `<g data-s="${i}" style="cursor:pointer" opacity="${on ? 1 : 0.8}"><rect x="${cx(i) - bw / 2}" y="${T}" width="${bw}" height="${h}" fill="transparent"/>${r}${t}</g>`;
      if (on) g += `<rect x="${cx(i) - cw / 2 - 3}" y="${y(base) - 3}" width="${cw + 6}" height="${y(0) - y(base) + 3}" fill="none" style="stroke:var(--ink)" stroke-width="1.5" pointer-events="none"/>`;
      const lab = bw < 90 ? (s.extra ? "+" + usdExtra(s.extra) : "None") : label(s);
      g += `<text x="${cx(i)}" y="${H - 28}" text-anchor="middle" style="${on ? "fill:var(--ink);font-weight:700" : ""}">${lab}</text>`;
      g += `<text x="${cx(i)}" y="${H - 8}" text-anchor="middle" style="fill:var(--ink);font-weight:${on ? 800 : 600}">${bw < 90 ? money(base) : usd(base)}</text>`;
    });
    const pts = sc.map((s, i) => [cx(i), yr(s.months / 12)] as const);
    g += `<path d="${pts.map((p, k) => `${k ? "L" : "M"}${p[0]} ${p[1]}`).join("")}" fill="none" style="stroke:var(--c-yrs)" stroke-width="2" stroke-dasharray="5 4" pointer-events="none"/>`;
    sc.forEach((s, i) => {
      const [px, py] = pts[i], on = i === sel, r = on ? 8 : 6.5;
      g += `<path pointer-events="none" d="M${px} ${py - r}L${px + r} ${py}L${px} ${py + r}L${px - r} ${py}Z" style="fill:var(--c-yrs);stroke:var(--paper)" stroke-width="2" opacity="${on ? 1 : 0.75}"/>`;
      if (i) {
        const txt = bw < 110 ? (s.months / 12).toFixed(1) + " yrs" : ymo(s.months).replace(/ years?,/, "y").replace(/ months?/, "m");
        g += `<text pointer-events="none" x="${px}" y="${py - r - 7}" text-anchor="middle" style="fill:var(--c-yrs);font-weight:${on ? 800 : 700};${halo}">${txt}</text>`;
      }
    });
    svg.innerHTML = g;
    geo = { L, bw, T, cx };
  }
  new ResizeObserver(drawCost).observe(svg);
  svg.addEventListener("pointermove", (e) => {
    if (!geo || !R) return;
    const rc = svg.getBoundingClientRect();
    const i = Math.floor((e.clientX - rc.left - geo.L) / geo.bw);
    if (i < 0 || i >= R.sc.length) { tip.style.opacity = "0"; return; }
    const s = R.sc[i];
    tip.innerHTML = `<b>${label(s)}</b><br>Principal ${usd(s.principal)}<br>Extra payments ${usd(s.ext)}<br>Interest ${usd(s.interest)}<br><b>Total ${usd(s.principal + s.ext + s.interest)}</b><br>Paid off ${s.date ? dfmt(s.date) : "—"}<br>Years saved ${i ? ymo(s.months) : "—"}`;
    const half = tip.offsetWidth / 2 + 4;
    tip.style.left = Math.min(Math.max(geo.cx(i), half), rc.width - half) + "px";
    tip.style.top = geo.T + 4 + "px";
    tip.style.transform = "translate(-50%,0)";
    tip.style.opacity = "1";
  });
  svg.addEventListener("pointerleave", () => { tip.style.opacity = "0"; });

  // Two lines over months 0..N: invest the extra vs pay off early then invest
  const isvg = $("inv") as unknown as SVGSVGElement, tip2 = $("tip2");
  let lc: { L: number; w: number; N: number; T: number; x: (k: number) => number; lines: Line[] } | null = null;
  function drawInv() {
    if (!R || !isvg.clientWidth) return;
    const f = R.sc[sel || 4], N = R.hz * 12, m = Math.min(f.bal.length - 1, N), m0 = R.sc[0].bal.length - 1, pay = R.pay;
    const A: number[] = [], P: number[] = [];
    for (let k = 0; k <= N; k++) { A.push(R.fv(f.extra, k) + R.fv(pay, k - m0)); P.push(R.fv(pay + f.extra, k - m)); }
    const lines: Line[] = [
      { arr: A, col: "var(--c-inv)", name: "Invest the extra" },
      { arr: P, col: "var(--c-pre)", name: "Pay off early, then invest" },
    ];
    const marks: Mark[] = [...(f.extra ? [[m, "Paid off early", "var(--c-pre)", 1] as Mark] : []), [m0, "Regular mortgage ends", "var(--c-inv)", 0]];

    const W = isvg.clientWidth, H = isvg.clientHeight || 340;
    const L = 56, Rr = 64, T = 48, B = 28, w = W - L - Rr, h = H - T - B;
    const ly = scale("inv", Math.max(...R.sc.map((s) => Math.max(s.inv, s.pre)), 1000));
    const x = (k: number) => L + (k / N) * w, y = (v: number) => T + h - (v / ly.max) * h;
    let g = "";
    for (let t = 0; t <= 4; t++) {
      const yy = y(ly.step * t);
      g += `<line x1="${L}" x2="${W - Rr}" y1="${yy}" y2="${yy}" style="stroke:var(--ledger-rule)" stroke-width="1"/>`;
      g += `<text x="${L - 8}" y="${yy + 4}" text-anchor="end">${money(ly.step * t)}</text>`;
    }
    const yrs = N / 12, step = yrs > 30 ? 10 : 5;
    for (let t = 0; t <= yrs; t += step) {
      const xx = x(t * 12);
      if (xx > W - Rr - 14 && t) continue;
      g += `<text x="${xx}" y="${H - 6}" text-anchor="${t ? "middle" : "start"}">${t ? "Year " + t : "Start"}</text>`;
    }
    for (const [k, txt, col, row] of marks) {
      if (k <= 0 || k >= N) continue;
      const yy = T - 10 - row * 20;
      const an = x(k) > W - Rr - 110 ? "end" : x(k) < L + 110 ? "start" : "middle";
      g += `<line x1="${x(k)}" x2="${x(k)}" y1="${yy + 6}" y2="${T + h}" style="stroke:${col}" stroke-dasharray="3 4" opacity=".8"/>`;
      g += `<text x="${x(k)}" y="${yy}" text-anchor="${an}" style="fill:${col};font-weight:700">${txt}, year ${+(k / 12).toFixed(1)}</text>`;
    }
    const path = (l: Line) =>
      `<path d="${l.arr.map((v, k) => `${k ? "L" : "M"}${x(k).toFixed(1)} ${y(v).toFixed(1)}`).join("")}" fill="none" style="stroke:${l.col}" stroke-width="3.5" stroke-linejoin="round"/>`;
    g += lines.slice().reverse().map(path).join("");
    let ys = lines.map((l) => y(l.arr[N]));
    if (Math.abs(ys[0] - ys[1]) < 18) {
      const mid = (ys[0] + ys[1]) / 2, s = ys[0] <= ys[1] ? -1 : 1;
      ys = [mid + s * 9, mid - s * 9];
    }
    lines.forEach((l, i) => {
      g += `<circle cx="${x(N)}" cy="${y(l.arr[N])}" r="5" style="fill:${l.col};stroke:var(--paper)" stroke-width="2"/>`;
      g += `<text x="${x(N) + 10}" y="${ys[i] + 4.5}" style="fill:${l.col};font-weight:800;${halo}">${money(l.arr[N])}</text>`;
    });
    g += `<line class="hv" x1="0" x2="0" y1="${T}" y2="${T + h}" style="stroke:var(--ink)" stroke-width="1" opacity="0" pointer-events="none"/>`;
    isvg.innerHTML = g;
    lc = { L, w, N, T, x, lines };
  }
  new ResizeObserver(drawInv).observe(isvg);
  const leaveInv = () => {
    tip2.style.opacity = "0";
    isvg.querySelector(".hv")?.setAttribute("opacity", "0");
  };
  isvg.addEventListener("pointerleave", leaveInv);
  isvg.addEventListener("pointermove", (e) => {
    if (!lc) return;
    const rc = isvg.getBoundingClientRect(), { L, w, N, T, x, lines } = lc;
    const k = Math.round(((e.clientX - rc.left - L) / w) * N);
    if (k < 0 || k > N) { leaveInv(); return; }
    const hv = isvg.querySelector(".hv");
    hv?.setAttribute("x1", String(x(k))); hv?.setAttribute("x2", String(x(k))); hv?.setAttribute("opacity", ".35");
    const [a, b] = lines, d = a.arr[k] - b.arr[k];
    tip2.innerHTML = `<b>${k ? ymo(k) + " in" : "Start"}</b><br><span style="color:#a6d69c">${a.name}: ${usd(a.arr[k])}</span><br><span style="color:#a9c6ff">${b.name}: ${usd(b.arr[k])}</span><br>${d >= 0 ? a.name : b.name} ahead by ${usd(Math.abs(d))}`;
    const half = tip2.offsetWidth / 2 + 4;
    tip2.style.left = Math.min(Math.max(x(k), half), rc.width - half) + "px";
    tip2.style.top = T + 4 + "px";
    tip2.style.transform = "translate(-50%,0)";
    tip2.style.opacity = "1";
  });

  // Selecting a scenario from the buttons or the columns
  const pick = (e: Event) => {
    const t = (e.target as Element).closest<HTMLElement | SVGElement>("[data-s]");
    if (!t) return;
    sel = Number(t.dataset.s);
    render();
  };
  for (const id of ["seg", "bal", "iseg"]) $(id).addEventListener("click", pick);

  // Text boxes and sliders stay in sync
  for (const k of KEYS) {
    const box = input(k), sl = input(k + "R");
    box.addEventListener("input", () => { const x = num(box.value); if (isFinite(x)) sl.value = String(x); slide(); });
    box.addEventListener("change", () => { const v = readInputs(); box.value = fmtIn[k](v[k]); sl.value = String(v[k]); });
    sl.addEventListener("input", () => { box.value = fmtIn[k](+sl.value); box.dispatchEvent(new Event("input", { bubbles: true })); });
  }
  $("reset").addEventListener("click", () => {
    for (const k of KEYS) { input(k).value = fmtIn[k](DEF[k]); input(k).dispatchEvent(new Event("input", { bubbles: true })); }
  });
  $("xp-form").addEventListener("submit", (e) => e.preventDefault());

  calc();
}

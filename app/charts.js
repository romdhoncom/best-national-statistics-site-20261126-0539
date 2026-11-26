// Charts for Statistik Indonesia — small canvas chart helpers, written for
// this site. No chart library: each function draws one chart type (bars,
// a line, a doughnut) with plain canvas calls, sized for its container and
// sharpened for the device pixel ratio.

const PALETTE = ['#0b6e4f', '#149a6d', '#f2a541', '#2e7fa8', '#c4562f', '#7d5ba6'];
const INK = '#1c2b26';
const MUTED = '#5d6f68';
const GRID = '#dfe7e2';

function setup(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = heightCss;
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function niceTicks(min, max, count = 4) {
  const span = Math.max(max - min, 1e-9);
  const rawStep = span / count;
  const pow = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const norm = rawStep / pow;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10) * pow;
  return { lo: Math.floor(min / step) * step, hi: Math.ceil(max / step) * step, step };
}

function drawAxes(ctx, plot, lo, hi, step, unit) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.lineWidth = 1;
  const ticks = Math.round((hi - lo) / step);
  for (let i = 0; i <= ticks; i++) {
    const v = lo + step * i;
    const y = plot.bottom - ((v - lo) / (hi - lo)) * plot.height;
    ctx.beginPath();
    ctx.moveTo(plot.left, y);
    ctx.lineTo(plot.right, y);
    ctx.stroke();
    ctx.fillText(formatTick(v, unit), plot.left - 6, y + 4);
  }
  return { lo, hi };
}

function formatTick(v, unit) {
  if (unit === 'pct') return (Number.isInteger(v) ? v : v.toFixed(1)) + '%';
  if (Math.abs(v) >= 1000) return (v / 1000).toFixed(v % 1000 ? 1 : 0) + 'k';
  return String(Number.isInteger(v) ? v : v.toFixed(1));
}

// The x label of a datum: a named label, or its year.
function xLabel(d) {
  return d.label ?? String(d.year);
}

// Vertical bars. data: [{label, value}]. Clicking a bar calls onSelect(i).
export function barChart(canvas, data, opts) {
  const { unit = '', format = (v) => String(v), onSelect = null } = opts || {};
  const { ctx, width, height } = setup(canvas, 260);
  const plot = { left: 52, right: width - 12, top: 14, bottom: height - 30 };
  plot.height = plot.bottom - plot.top;
  const values = data.map((d) => d.value);
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const { lo, hi, step } = niceTicks(min, max);
  drawAxes(ctx, plot, lo, hi, step, unit);
  const slot = (plot.right - plot.left) / data.length;
  const barW = Math.min(44, slot * 0.62);
  const zeroY = plot.bottom - ((0 - lo) / (hi - lo)) * plot.height;
  const bars = [];
  // Thin the labels on narrow panels so they never overlap.
  const labelStep = slot >= 40 ? 1 : slot >= 26 ? 2 : 3;
  data.forEach((d, i) => {
    const x = plot.left + slot * i + (slot - barW) / 2;
    const y = plot.bottom - ((d.value - lo) / (hi - lo)) * plot.height;
    const h = Math.abs(y - zeroY);
    const top = Math.min(y, zeroY);
    ctx.fillStyle = d.value < 0 ? '#c4562f' : PALETTE[i % 2 === 0 ? 0 : 1];
    ctx.beginPath();
    ctx.roundRect(x, top, barW, Math.max(h, 1), [3, 3, 0, 0]);
    ctx.fill();
    if (i % labelStep === 0) {
      ctx.fillStyle = INK;
      ctx.font = '11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(format(d.value), x + barW / 2, top - 5);
      ctx.fillStyle = MUTED;
      ctx.fillText(xLabel(d), x + barW / 2, plot.bottom + 16);
    }
    bars.push({ x, w: barW, index: i });
  });
  if (onSelect) {
    canvas.style.cursor = 'pointer';
    canvas.onclick = (ev) => {
      const rect = canvas.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      const hit = bars.find((b) => x >= b.x && x <= b.x + b.w);
      if (hit) onSelect(hit.index);
    };
  }
}

// Line with dots and a filled area under it. data: [{label, value}].
export function lineChart(canvas, data, opts) {
  const { unit = '', format = (v) => String(v) } = opts || {};
  const { ctx, width, height } = setup(canvas, 260);
  const plot = { left: 52, right: width - 12, top: 16, bottom: height - 30 };
  plot.height = plot.bottom - plot.top;
  const values = data.map((d) => d.value);
  const { lo, hi, step } = niceTicks(Math.min(...values), Math.max(...values));
  drawAxes(ctx, plot, lo, hi, step, unit);
  const xs = data.map((_, i) => plot.left + ((plot.right - plot.left) * i) / (data.length - 1));
  const ys = values.map((v) => plot.bottom - ((v - lo) / (hi - lo)) * plot.height);
  ctx.beginPath();
  ctx.moveTo(xs[0], plot.bottom);
  ys.forEach((y, i) => ctx.lineTo(xs[i], y));
  ctx.lineTo(xs[xs.length - 1], plot.bottom);
  ctx.closePath();
  ctx.fillStyle = 'rgba(11, 110, 79, 0.10)';
  ctx.fill();
  ctx.beginPath();
  ys.forEach((y, i) => (i === 0 ? ctx.moveTo(xs[i], y) : ctx.lineTo(xs[i], y)));
  ctx.strokeStyle = PALETTE[0];
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  // Thin the x labels when the panel is narrow, so they never overlap.
  const slotW = (plot.right - plot.left) / Math.max(data.length - 1, 1);
  data.forEach((d, i) => {
    ctx.beginPath();
    ctx.arc(xs[i], ys[i], 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = PALETTE[0];
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.fillText(format(d.value), xs[i], ys[i] - 10);
    ctx.fillStyle = MUTED;
    if (slotW >= 70 || i % 2 === 0) {
      // Keep the first and last labels inside the plot.
      if (i === 0) { ctx.textAlign = 'left'; ctx.fillText(xLabel(d), xs[i], plot.bottom + 16); }
      else if (i === data.length - 1) { ctx.textAlign = 'right'; ctx.fillText(xLabel(d), xs[i], plot.bottom + 16); }
      else { ctx.textAlign = 'center'; ctx.fillText(xLabel(d), xs[i], plot.bottom + 16); }
    }
  });
}

// Doughnut with a legend drawn as HTML beside it (the caller renders the
// legend). data: [{label, value}] in percent.
export function donutChart(canvas, data) {
  const { ctx, width, height } = setup(canvas, 220);
  const cx = width / 2;
  const cy = height / 2;
  const r = Math.min(width, height) / 2 - 14;
  const total = data.reduce((s, d) => s + d.value, 0);
  let a = -Math.PI / 2;
  data.forEach((d, i) => {
    const sweep = (d.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep);
    ctx.closePath();
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fill();
    a += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('100%', cx, cy + 2);
  ctx.fillStyle = MUTED;
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillText('share of GDP', cx, cy + 20);
}

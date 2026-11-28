// SVG chart builders for the ASEAN Statistics Hub.
// One clear job: draw horizontal bar charts as plain inline SVG strings.
// No library is used; every chart is drawn by these two functions.

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function barColor(i, highlightCode, code) {
  if (highlightCode && code === highlightCode) return "#c2571b";
  const palette = ["#0e6b6b", "#12807a", "#0e6b6b", "#178a80", "#0e6b6b", "#12807a", "#0e6b6b", "#178a80", "#0e6b6b", "#12807a"];
  return palette[i % palette.length];
}

// Horizontal bar chart. rows: [{label, value, code, display}].
// Returns an SVG string sized to its container (viewBox 0 0 640 H).
export function barChart(rows, options) {
  const opts = options || {};
  const highlight = opts.highlight || null;
  const rowH = 34;
  const labelW = 118;
  const valueW = 92;
  const top = 8;
  const height = top + rows.length * rowH + 8;
  const max = Math.max.apply(null, rows.map((r) => r.value));
  let parts = [];
  parts.push('<svg viewBox="0 0 640 ' + height + '" role="img" aria-label="Bar chart" xmlns="http://www.w3.org/2000/svg">');
  rows.forEach((row, i) => {
    const y = top + i * rowH;
    const w = Math.max(4, Math.round(((640 - labelW - valueW - 16) / max) * row.value));
    const color = barColor(i, highlight, row.code);
    const bold = highlight && row.code === highlight;
    parts.push(
      '<text x="0" y="' + (y + 15) + '" font-size="13" fill="' + (bold ? "#1d2b2b" : "#334444") + '" font-weight="' + (bold ? "700" : "400") + '">' + esc(row.label) + '</text>' +
      '<rect x="' + labelW + '" y="' + (y + 2) + '" width="' + w + '" height="18" rx="4" fill="' + color + '"/>' +
      '<text x="' + (labelW + w + 10) + '" y="' + (y + 15) + '" font-size="13" fill="#1d2b2b" font-weight="' + (bold ? "700" : "600") + '">' + esc(row.display) + '</text>'
    );
  });
  parts.push("</svg>");
  return parts.join("");
}

// Compact "share of ASEAN" donut for one figure (population / GDP share).
// value and total are plain numbers; returns an SVG string.
export function shareDonut(value, total, label, display) {
  const pct = total > 0 ? (value / total) * 100 : 0;
  const r = 52;
  const c = 2 * Math.PI * r;
  const filled = (pct / 100) * c;
  return '<svg viewBox="0 0 140 140" role="img" aria-label="' + esc(label) + ' share" xmlns="http://www.w3.org/2000/svg">' +
    '<circle cx="70" cy="70" r="' + r + '" fill="none" stroke="#dce8e6" stroke-width="18"/>' +
    '<circle cx="70" cy="70" r="' + r + '" fill="none" stroke="#0e6b6b" stroke-width="18" stroke-dasharray="' + filled.toFixed(1) + ' ' + (c - filled).toFixed(1) + '" stroke-dashoffset="' + (c * 0.25).toFixed(1) + '" stroke-linecap="round"/>' +
    '<text x="70" y="66" text-anchor="middle" font-size="20" font-weight="700" fill="#1d2b2b">' + esc(display) + '</text>' +
    '<text x="70" y="86" text-anchor="middle" font-size="11" fill="#5a6d6b">' + esc(label) + '</text>' +
    "</svg>";
}

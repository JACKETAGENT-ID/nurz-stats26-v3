// Number formatting helpers for the ASEAN Statistics Hub.
// One clear job: turn raw figures into the strings the site displays.

export function fmtMillions(v) {
  return v.toFixed(1) + "m";
}

export function fmtBillions(v) {
  return "$" + v.toLocaleString("en-US", { maximumFractionDigits: 0 }) + "bn";
}

export function fmtDollars(v) {
  return "$" + v.toLocaleString("en-US");
}

export function fmtOneDecimal(v) {
  return v.toFixed(1);
}

export function fmtPct(v) {
  return v.toFixed(1) + "%";
}

export function fmtThreeDecimal(v) {
  return v.toFixed(3);
}

export function fmtArea(v) {
  return v.toLocaleString("en-US") + " km²";
}

export function formatMetric(metric, value) {
  switch (metric.format) {
    case "millions": return fmtMillions(value);
    case "billions": return fmtBillions(value);
    case "dollars": return fmtDollars(value);
    case "oneDecimal": return fmtOneDecimal(value);
    case "oneDecimalPct": return fmtPct(value);
    case "threeDecimal": return fmtThreeDecimal(value);
    default: return String(value);
  }
}

export function formatMetricWithUnit(metric, value) {
  return formatMetric(metric, value) + " " + metric.unit;
}

export function barWidth(value, max) {
  if (!max || max <= 0) return 0;
  return Math.max(2, Math.round((value / max) * 100));
}

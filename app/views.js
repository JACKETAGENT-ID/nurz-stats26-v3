// View renderers for the ASEAN Statistics Hub.
// One clear job: turn the dataset into the HTML of each page.
// Routes: #/ (home), #/country/<code>, #/compare, #/rankings, #/sources.

import { COUNTRIES, METRICS, DATASET_YEAR, DATASET_NOTE, countryByCode, rankOf, totals } from "./data.js";
import { formatMetric, formatMetricWithUnit, fmtMillions, fmtBillions, fmtArea } from "./format.js";
import { barChart, shareDonut } from "./charts.js";

function flagBadge(country) {
  return '<span class="flag" aria-hidden="true">' + country.flag + "</span>";
}

function countryCard(country) {
  return '<a class="card" href="#/country/' + country.code + '">' +
    flagBadge(country) +
    '<span class="card-name">' + country.name + "</span>" +
    '<span class="card-stat">' + fmtMillions(country.population) + " people · " + fmtBillions(country.gdp) + " GDP</span>" +
    '<span class="card-link">View statistics →</span></a>';
}

function metricRows(country) {
  return METRICS.map((m) => {
    const rank = rankOf(country.code, m.key);
    return "<tr><th scope=\"row\">" + m.label + "</th><td><strong>" + formatMetric(m, country[m.key]) +
      "</strong> <span class=\"unit\">" + m.unit + "</span></td><td>#" + rank + " of 10 in ASEAN</td></tr>";
  }).join("");
}

export function renderHome() {
  const t = totals();
  const byPop = [...COUNTRIES].sort((a, b) => b.population - a.population);
  const byGdp = [...COUNTRIES].sort((a, b) => b.gdp - a.gdp);
  const popRows = byPop.map((c) => ({ label: c.short, value: c.population, code: c.code, display: fmtMillions(c.population) }));
  const gdpRows = byGdp.map((c) => ({ label: c.short, value: c.gdp, code: c.code, display: fmtBillions(c.gdp) }));
  return '' +
  '<section class="hero">' +
    '<p class="eyebrow">Southeast Asia · 10 nations · Figures for ' + DATASET_YEAR + '</p>' +
    '<h1>ASEAN Statistics Hub</h1>' +
    '<p class="lede">One place to compare the ten nations of ASEAN — how many people live there, ' +
    'how big their economies are, how long people live, and how connected they are. ' +
    'Every figure carries its source and year.</p>' +
    '<div class="hero-stats">' +
      '<div><strong>' + fmtMillions(t.population) + '</strong><span>people in ASEAN</span></div>' +
      '<div><strong>' + fmtBillions(t.gdp) + '</strong><span>combined GDP</span></div>' +
      '<div><strong>' + fmtArea(t.area) + '</strong><span>total land area</span></div>' +
      '<div><strong>10</strong><span>member nations</span></div>' +
    '</div>' +
    '<p class="hero-cta"><a class="btn" href="#/compare">Compare countries</a> ' +
    '<a class="btn btn-ghost" href="#/rankings">See the rankings</a></p>' +
  '</section>' +
  '<section><h2>Population by country, ' + DATASET_YEAR + '</h2>' +
    '<p class="section-note">Indonesia alone holds over 40% of ASEAN\u2019s people. Source: World Bank WDI ' + DATASET_YEAR + '.</p>' +
    '<div class="chart-box">' + barChart(popRows) + '</div></section>' +
  '<section><h2>GDP by country, ' + DATASET_YEAR + '</h2>' +
    '<p class="section-note">Gross domestic product at current prices. Source: IMF World Economic Outlook ' + DATASET_YEAR + '.</p>' +
    '<div class="chart-box">' + barChart(gdpRows) + '</div></section>' +
  '<section><h2>All ten nations</h2>' +
    '<p class="section-note">Pick a country to open its full statistics page.</p>' +
    '<div class="grid">' + COUNTRIES.map(countryCard).join("") + '</div></section>' +
  '<section class="sources-strip"><h2>Where the numbers come from</h2>' +
    '<p>' + DATASET_NOTE + ' Full source list and methods: <a href="#/sources">Sources &amp; methods</a>.</p></section>';
}

export function renderCountry(code) {
  const c = countryByCode(code);
  if (!c) {
    return '<section><h1>Country not found</h1><p>There is no ASEAN member with the code \u201c' + code +
      '\u201d. <a href="#/">Back to all ten nations</a>.</p></section>';
  }
  const t = totals();
  const others = COUNTRIES.filter((x) => x.code !== c.code).slice(0, 3);
  const popRows = [...COUNTRIES].sort((a, b) => b.population - a.population)
    .map((x) => ({ label: x.short, value: x.population, code: x.code, display: fmtMillions(x.population) }));
  return '' +
  '<section class="country-head">' + flagBadge(c) +
    '<div><p class="eyebrow"><a href="#/">ASEAN</a> / ' + c.name + '</p>' +
    '<h1>' + c.name + '</h1><p class="lede">' + c.blurb + '</p>' +
    '<p class="facts">Capital: <strong>' + c.capital + '</strong> · Currency: <strong>' + c.currency +
    '</strong> · Land area: <strong>' + fmtArea(c.area) + '</strong></p></div></section>' +
  '<section class="donuts">' +
    '<div>' + shareDonut(c.population, t.population, "of ASEAN people", (c.population / t.population * 100).toFixed(1) + "%") + '</div>' +
    '<div>' + shareDonut(c.gdp, t.gdp, "of ASEAN GDP", (c.gdp / t.gdp * 100).toFixed(1) + "%") + '</div>' +
    '<div class="donut-note"><h2>At a glance</h2><p>' + c.name + ' ranks <strong>#' + rankOf(c.code, "population") +
    '</strong> of 10 in ASEAN by population and <strong>#' + rankOf(c.code, "gdp") +
    '</strong> by GDP. Its GDP per capita of <strong>' + formatMetric(METRICS[2], c.gdpPerCapita) +
    '</strong> ranks <strong>#' + rankOf(c.code, "gdpPerCapita") + '</strong> of 10.</p></div>' +
  '</section>' +
  '<section><h2>Key statistics, ' + DATASET_YEAR + '</h2>' +
    '<table class="stats"><thead><tr><th scope="col">Indicator</th><th scope="col">Value</th><th scope="col">Rank in ASEAN</th></tr></thead>' +
    '<tbody>' + metricRows(c) + '</tbody></table>' +
    '<p class="section-note">Sources: World Bank WDI and IMF WEO ' + DATASET_YEAR + '; literacy and internet use are the latest available year. ' +
    'See <a href="#/sources">Sources &amp; methods</a> for the full list.</p></section>' +
  '<section><h2>Population in context</h2>' +
    '<p class="section-note">' + c.name + ' is highlighted in orange against all ten ASEAN nations.</p>' +
    '<div class="chart-box">' + barChart(popRows, { highlight: c.code }) + '</div></section>' +
  '<section><h2>Compare ' + c.short + ' with another country</h2>' +
    '<p>' + others.map((o) => '<a class="btn btn-small" href="#/compare?a=' + c.code + '&amp;b=' + o.code + '">' + c.short + ' vs ' + o.short + '</a>').join(" ") + '</p>' +
    '<p><a href="#/compare">Open the full comparison tool →</a></p></section>' +
  '<p class="back"><a href="#/">← Back to all ten nations</a></p>';
}

function compareTable(a, b) {
  const rows = METRICS.map((m) => {
    const better = m.better === "none" ? null : (m.better === "higher" ? (a[m.key] > b[m.key] ? "a" : "b") : (a[m.key] < b[m.key] ? "a" : "b"));
    const markTitle = m.better === "lower" ? "Lower is better for this indicator" : "Higher is better for this indicator";
    const markA = better === "a" ? ' <span class="best" title="' + markTitle + '">●</span>' : "";
    const markB = better === "b" ? ' <span class="best" title="' + markTitle + '">●</span>' : "";
    return "<tr><th scope=\"row\">" + m.label + " <span class=\"unit\">(" + m.unit + ")</span></th>" +
      "<td><strong>" + formatMetric(m, a[m.key]) + "</strong>" + markA + "</td>" +
      "<td><strong>" + formatMetric(m, b[m.key]) + "</strong>" + markB + "</td></tr>";
  }).join("");
  return '<table class="stats compare"><thead><tr><th scope="col">Indicator</th>' +
    '<th scope="col"><a href="#/country/' + a.code + '">' + a.name + '</a></th>' +
    '<th scope="col"><a href="#/country/' + b.code + '">' + b.name + '</a></th></tr></thead>' +
    '<tbody>' + rows + '</tbody></table>';
}

export function renderCompare(params) {
  const a = countryByCode(params.get("a")) || countryByCode("idn");
  const b = countryByCode(params.get("b")) || countryByCode("sgp");
  const options = COUNTRIES.map((c) => '<option value="' + c.code + '">' + c.name + "</option>").join("");
  const rows = [...COUNTRIES].sort((x, y) => y.gdpPerCapita - x.gdpPerCapita)
    .map((c) => ({ label: c.short, value: c.gdpPerCapita, code: c.code, display: formatMetric(METRICS[2], c.gdpPerCapita) }));
  return '' +
  '<section><p class="eyebrow">Comparison tool</p><h1>Compare two ASEAN nations</h1>' +
  '<p class="lede">Pick any two countries. The dot ● marks the stronger value on each indicator ' +
  '(for unemployment, lower is stronger; population and GDP are size measures, so they carry no dot). Figures for ' + DATASET_YEAR + '.</p>' +
  '<form class="compare-form" id="compare-form">' +
    '<label>First country <select id="pick-a" name="a">' + options + '</select></label>' +
    '<label>Second country <select id="pick-b" name="b">' + options + '</select></label>' +
    '<button class="btn" type="submit">Compare</button></form>' +
  compareTable(a, b) +
  '<p class="section-note">Sources: World Bank WDI and IMF WEO ' + DATASET_YEAR + '. ' +
  'Read the country pages for the full picture: <a href="#/country/' + a.code + '">' + a.name + '</a> · ' +
  '<a href="#/country/' + b.code + '">' + b.name + '</a>.</p></section>' +
  '<section><h2>GDP per capita across ASEAN</h2>' +
  '<p class="section-note">The gap between the richest and poorest ASEAN member per person is more than 75 to 1.</p>' +
  '<div class="chart-box">' + barChart(rows) + '</div></section>';
}

export function renderRankings() {
  const sections = METRICS.map((m) => {
    const sorted = [...COUNTRIES].sort((x, y) => y[m.key] - x[m.key]);
    const list = sorted.map((c, i) =>
      '<li><span class="rank-num">' + (i + 1) + '</span> <a href="#/country/' + c.code + '">' + c.name + '</a> ' +
      '<strong>' + formatMetric(m, c[m.key]) + '</strong></li>').join("");
    return '<div class="rank-block"><h3>' + m.label + ' <span class="unit">(' + m.unit + ')</span></h3>' +
      '<ol class="rank-list">' + list + '</ol><p class="section-note">' + m.about + '</p></div>';
  }).join("");
  return '' +
  '<section><p class="eyebrow">Rankings</p><h1>ASEAN rankings, ' + DATASET_YEAR + '</h1>' +
  '<p class="lede">Every indicator, ranked 1 to 10 across all ASEAN nations. Click a country name to open its full statistics page.</p>' +
  '<div class="rank-grid">' + sections + '</div></section>';
}

export function renderSources() {
  return '' +
  '<section><p class="eyebrow">Transparency</p><h1>Sources &amp; methods</h1>' +
  '<p class="lede">This site shows published statistics, not estimates made up for the page. ' +
  'Every figure on this site comes from one of the sources below and is rounded for display.</p>' +
  '<table class="stats"><thead><tr><th scope="col">Indicator</th><th scope="col">Source</th><th scope="col">Year</th></tr></thead><tbody>' +
  '<tr><th scope="row">Population</th><td>World Bank, World Development Indicators</td><td>2024</td></tr>' +
  '<tr><th scope="row">GDP and GDP per capita</th><td>IMF World Economic Outlook; World Bank WDI</td><td>2024</td></tr>' +
  '<tr><th scope="row">Life expectancy</th><td>World Bank, World Development Indicators</td><td>2024</td></tr>' +
  '<tr><th scope="row">Literacy rate</th><td>UNESCO Institute for Statistics via World Bank</td><td>Latest available (2022–2024)</td></tr>' +
  '<tr><th scope="row">Internet users</th><td>International Telecommunication Union via World Bank</td><td>Latest available (2022–2024)</td></tr>' +
  '<tr><th scope="row">Unemployment</th><td>ILO modelled estimates via World Bank</td><td>2024</td></tr>' +
  '<tr><th scope="row">Human Development Index</th><td>UNDP Human Development Report</td><td>2023/24</td></tr>' +
  '<tr><th scope="row">Area, capitals, currencies</th><td>ASEAN Secretariat and national statistical offices</td><td>—</td></tr>' +
  '</tbody></table>' +
  '<h2>Methods</h2><ul class="methods">' +
  '<li>Population and GDP are shown rounded: population to one decimal place in millions, GDP to whole billions of US dollars.</li>' +
  '<li>Ranks are computed from the unrounded source values, so two countries that look tied on a rounded figure can still hold different ranks.</li>' +
  '<li>Where the latest available year differs by country (literacy, internet use), the site says so instead of pretending every figure is from the same year.</li>' +
  '<li>Figures are updated when the World Bank and IMF publish new annual estimates.</li></ul>' +
  '<h2>About this site</h2><p>ASEAN Statistics Hub is an independent reference site. It is not affiliated with ' +
  'ASEAN, the World Bank, the IMF or the United Nations. Figures are reproduced for public information; ' +
  'check the original sources for the authoritative numbers.</p></section>';
}

export function renderNotFound(path) {
  return '<section><h1>Page not found</h1><p>There is no page at \u201c' + path +
    '\u201d. <a href="#/">Back to the ASEAN Statistics Hub home page</a>.</p></section>';
}

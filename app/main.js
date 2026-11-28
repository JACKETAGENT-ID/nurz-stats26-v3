// Router and boot code for the ASEAN Statistics Hub.
// One clear job: map the hash route to a view and wire up the page.

import { renderHome, renderCountry, renderCompare, renderRankings, renderSources, renderNotFound } from "./views.js";
import { countryByCode } from "./data.js";

const app = document.getElementById("app");

function route() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const qIndex = raw.indexOf("?");
  const pathPart = qIndex === -1 ? raw : raw.slice(0, qIndex);
  const queryPart = qIndex === -1 ? "" : raw.slice(qIndex + 1);
  const parts = pathPart.split("/");
  const page = parts[0] || "";
  let html;
  if (page === "" || page === "home") {
    html = renderHome();
  } else if (page === "country") {
    html = renderCountry(parts[1] || "");
  } else if (page === "compare") {
    html = renderCompare(new URLSearchParams(queryPart));
  } else if (page === "rankings") {
    html = renderRankings();
  } else if (page === "sources") {
    html = renderSources();
  } else {
    html = renderNotFound(pathPart);
  }
  app.innerHTML = html;
  document.querySelectorAll(".nav a").forEach((a) => {
    const href = a.getAttribute("href") || "";
    a.classList.toggle("active", href === "#/" && page === "" || href === "#/rankings" && page === "rankings" || href === "#/compare" && page === "compare" || href === "#/sources" && page === "sources");
  });
  wireCompareForm();
  window.scrollTo(0, 0);
}

function wireCompareForm() {
  const form = document.getElementById("compare-form");
  if (!form) return;
  const params = new URLSearchParams(window.location.hash.split("?")[1] || "");
  const pickA = document.getElementById("pick-a");
  const pickB = document.getElementById("pick-b");
  const a = countryByCode(params.get("a")) || countryByCode("idn");
  const b = countryByCode(params.get("b")) || countryByCode("sgp");
  pickA.value = a.code;
  pickB.value = b.code;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (pickA.value === pickB.value) {
      alert("Pick two different countries to compare.");
      return;
    }
    window.location.hash = "#/compare?a=" + pickA.value + "&b=" + pickB.value;
  });
}

window.addEventListener("hashchange", route);
route();

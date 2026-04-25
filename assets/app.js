const engine = window.analyticsEngine;

const dataLayerOutput = document.getElementById("dataLayerOutput");
const eventTable = document.getElementById("eventTable");
const qaStatus = document.getElementById("qaStatus");
const variant = document.getElementById("experimentVariant");

variant.textContent = `${engine.experiment.experimentName}: ${engine.experiment.experimentVariant}`;

function renderBeacon(result) {
  if (!result.payload) {
    qaStatus.textContent = `Validation failed: ${result.errors.join(", ")}`;
    qaStatus.style.color = "var(--danger)";
    return;
  }

  const statusText = result.valid
    ? result.warnings.length
      ? `Valid with warning: ${result.warnings.join(", ")}`
      : "Valid beacon sent"
    : `Invalid: ${result.errors.join(", ")}`;

  qaStatus.textContent = statusText;
  qaStatus.style.color = result.valid ? "var(--success)" : "var(--danger)";

  dataLayerOutput.textContent = JSON.stringify(window.digitalData, null, 2);

  eventTable.innerHTML = engine.clickstream.map(event => `
    <tr>
      <td>${new Date(event.timestamp).toLocaleTimeString()}</td>
      <td>${event.eventName}</td>
      <td>${event.adobeEvent}</td>
      <td>
        eVar/product: ${event.productName || "n/a"}<br />
        searchTerm: ${event.searchTerm || "n/a"}<br />
        experiment: ${event.experimentVariant}
      </td>
    </tr>
  `).join("");
}

document.querySelectorAll("[data-track]").forEach(element => {
  element.addEventListener("click", () => {
    const eventName = element.dataset.track;
    const productName = element.dataset.product;
    engine.sendBeacon(eventName, { productName });
  });
});

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  const searchTerm = document.getElementById("searchInput").value.trim().toLowerCase();

  if (!searchTerm) {
    alert("Please enter a search term.");
    return;
  }

  engine.sendBeacon("search_submit", {
    searchTerm,
    searchCategory: "global_site_search"
  });

  event.target.reset();
});

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  engine.sendBeacon("theme_toggle");
});

document.getElementById("clearLog").addEventListener("click", () => {
  engine.clearClickstream();
});

window.addEventListener("analytics:beacon", event => {
  renderBeacon(event.detail);
});

window.addEventListener("analytics:clear", () => {
  dataLayerOutput.textContent = "{}";
  eventTable.innerHTML = "";
  qaStatus.textContent = "Log cleared.";
  qaStatus.style.color = "var(--muted)";
});

dataLayerOutput.textContent = JSON.stringify(window.digitalData || {}, null, 2);

const checkButton = document.querySelector("#check-button");
const statusMessage = document.querySelector("#status-message");
const siteList = document.querySelector("#site-list");

async function loadResults() {
  checkButton.disabled = true;
  statusMessage.textContent = "Loading latest results…";

  try {
    const response = await fetch(`status.json?t=${Date.now()}`);

    if (!response.ok) {
      throw new Error("Could not load status results");
    }

    const results = await response.json();
    siteList.innerHTML = "";

    for (const site of results.sites) {
      const item = document.createElement("li");
      item.textContent =
        `${site.name} — ${site.status}` +
        (site.checkedAt ? ` (checked ${site.checkedAt})` : "");
      item.dataset.status = site.status.toLowerCase();
      siteList.appendChild(item);
    }

    statusMessage.textContent = `Latest check: ${results.checkedAt}`;
  } catch {
    statusMessage.textContent =
      "No check results are published yet. Try again after the scheduled pipeline runs.";
  } finally {
    checkButton.disabled = false;
  }
}

checkButton.addEventListener("click", loadResults);
loadResults();

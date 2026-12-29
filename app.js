const sites = [
  { name: "GitLab", url: "https://gitlab.com" },
  { name: "GitHub", url: "https://github.com" },
  { name: "Wikipedia", url: "https://www.wikipedia.org" },
];

const checkButton = document.querySelector("#check-button");
const statusMessage = document.querySelector("#status-message");
const siteList = document.querySelector("#site-list");

function renderSites() {
  siteList.innerHTML = "";

  for (const site of sites) {
    const item = document.createElement("li");
    item.textContent = `${site.name} — not checked`;
    siteList.appendChild(item);
  }
}

checkButton.addEventListener("click", () => {
  statusMessage.textContent =
    "This browser page cannot reliably check other websites directly yet.";
});

renderSites();

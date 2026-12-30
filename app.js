import { classifyResult } from "./status.js";

const form = document.querySelector("#check-form");
const input = document.querySelector("#website-url");
const statusMessage = document.querySelector("#status-message");
const result = document.querySelector("#check-result");
const button = form.querySelector("button");

const checkerUrl = "https://site-status-checker.tnkrishnaprasath.workers.dev";

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const url = input.value.trim();
  const startedAt = performance.now();

  button.disabled = true;
  statusMessage.textContent = "Sending a signal…";
  result.dataset.status = "checking";
  result.dataset.speed = "";
  result.innerHTML = "<h2>CHECKING</h2><p>Following the connection…</p>";

  try {
    const response = await fetch(checkerUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "The check could not be completed.");
    }

    const durationMs = Math.round(performance.now() - startedAt);
    const resultType = classifyResult(data.status, durationMs);

    result.dataset.status = resultType === "down" ? "down" : "up";
    result.dataset.speed = resultType;

    const heading = document.createElement("h2");
    heading.textContent =
      resultType === "down"
        ? "SITE IS DOWN"
        : resultType === "slow"
          ? "SLOW CONNECTION"
          : "SITE IS UP";

    const details = document.createElement("p");
    details.textContent =
      `${data.url} — HTTP ${data.httpStatus ?? "no response"} — ` +
      `${durationMs} ms — checked ${data.checkedAt}`;

    result.replaceChildren(heading, details);
    statusMessage.textContent = "Check complete.";
  } catch (error) {
    result.dataset.status = "error";
    result.dataset.speed = "";

    const heading = document.createElement("h2");
    heading.textContent = "CHECK FAILED";

    const details = document.createElement("p");
    details.textContent = error.message;

    result.replaceChildren(heading, details);
    statusMessage.textContent = "The check could not finish.";
  } finally {
    button.disabled = false;
  }
});

const form = document.querySelector("#check-form");
const input = document.querySelector("#website-url");
const statusMessage = document.querySelector("#status-message");
const result = document.querySelector("#check-result");

const checkerUrl = "https://site-status-checker.tnkrishnaprasath.workers.dev";

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const url = input.value.trim();
  statusMessage.textContent = "Checking website…";
  result.textContent = "";
  form.querySelector("button").disabled = true;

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

    statusMessage.textContent = "Check complete.";

    const heading = document.createElement("h2");
    heading.textContent = data.status;

    const details = document.createElement("p");
    details.textContent = `${data.url} — HTTP ${data.httpStatus ?? "no response"} — checked ${data.checkedAt}`;

    result.replaceChildren(heading, details);
    result.dataset.status = data.status.toLowerCase();
  } catch (error) {
    statusMessage.textContent = error.message;
  } finally {
    form.querySelector("button").disabled = false;
  }
});

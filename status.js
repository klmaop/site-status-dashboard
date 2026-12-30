export function classifyResult(status, durationMs) {
  if (status === "DOWN") {
    return "down";
  }

  if (status !== "UP") {
    throw new Error(`Unexpected status: ${status}`);
  }

  return durationMs >= 2000 ? "slow" : "fast";
}

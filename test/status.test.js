import test from "node:test";
import assert from "node:assert/strict";
import { classifyResult } from "../status.js";

test("classifies a successful quick response as fast", () => {
  assert.equal(classifyResult("UP", 450), "fast");
});

test("classifies a successful response taking two seconds as slow", () => {
  assert.equal(classifyResult("UP", 2000), "slow");
});

test("classifies a failed response as down", () => {
  assert.equal(classifyResult("DOWN", 300), "down");
});

test("rejects an unknown status", () => {
  assert.throws(() => classifyResult("MAYBE", 500), /Unexpected status/);
});

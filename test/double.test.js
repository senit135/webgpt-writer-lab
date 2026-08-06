import { test } from "node:test";
import assert from "node:assert/strict";
import { double } from "../src/utils.js";

test("double returns twice the input", () => {
  assert.equal(double(4), 8);
  assert.equal(double(-3), -6);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { add, greet } from "../src/utils.js";

test("add sums numbers", () => {
  assert.equal(add(2, 3), 5);
});

test("greet title-cases a name", () => {
  assert.equal(greet("hello world"), "Hello World");
  assert.equal(greet("ALICE smith"), "Alice Smith");
});
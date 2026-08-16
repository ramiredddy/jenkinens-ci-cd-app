const test = require("node:test");
const assert = require("node:assert");

test("basic CI smoke test", () => {
  assert.strictEqual(2 + 2, 4);
});
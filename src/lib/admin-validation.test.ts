import assert from "node:assert/strict";
import test from "node:test";
import {
  PRODUCT_URL_MAX_LENGTH,
  validateProductUrl,
} from "./admin-validation";

test("normalizes a valid HTTPS product URL", () => {
  assert.deepEqual(validateProductUrl(" https://redzone.example/camiseta "), {
    ok: true,
    value: "https://redzone.example/camiseta",
  });
});

test("allows clearing a product URL", () => {
  assert.deepEqual(validateProductUrl("  "), { ok: true, value: null });
});

test("rejects malformed, non-HTTPS, and credential-bearing URLs", () => {
  assert.equal(validateProductUrl("not a url").ok, false);
  assert.equal(validateProductUrl("http://redzone.example/camiseta").ok, false);
  assert.equal(
    validateProductUrl("https://admin:secret@redzone.example/camiseta").ok,
    false,
  );
});

test("rejects missing and oversized URLs", () => {
  assert.equal(validateProductUrl(null).ok, false);
  assert.equal(
    validateProductUrl(`https://redzone.example/${"a".repeat(PRODUCT_URL_MAX_LENGTH)}`).ok,
    false,
  );
});

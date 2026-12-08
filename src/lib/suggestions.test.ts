import assert from "node:assert/strict";
import test from "node:test";
import {
  parseVoteChoice,
  rankSuggestions,
  SUGGESTION_MAX_LENGTH,
  validateSuggestion,
} from "./suggestions";

test("trims a valid suggestion before returning it", () => {
  assert.deepEqual(validateSuggestion("  Café sem pressa  "), {
    ok: true,
    text: "Café sem pressa",
  });
});

test("rejects empty and too-short suggestions", () => {
  assert.equal(validateSuggestion("   ").ok, false);
  assert.equal(validateSuggestion("abc").ok, false);
});

test("accepts the maximum length and rejects longer suggestions", () => {
  assert.equal(validateSuggestion("a".repeat(SUGGESTION_MAX_LENGTH)).ok, true);
  assert.equal(validateSuggestion("a".repeat(SUGGESTION_MAX_LENGTH + 1)).ok, false);
});

test("only accepts the two supported vote values", () => {
  assert.equal(parseVoteChoice("UP"), "UP");
  assert.equal(parseVoteChoice("DOWN"), "DOWN");
  assert.equal(parseVoteChoice("MAYBE"), null);
  assert.equal(parseVoteChoice(null), null);
});

test("ranks ideas by vote score and then by newest submission", () => {
  const ranked = rankSuggestions([
    { id: "older-tie", score: 2, createdAt: new Date("2026-01-01T00:00:00Z") },
    { id: "lower", score: 1, createdAt: new Date("2026-01-03T00:00:00Z") },
    { id: "newer-tie", score: 2, createdAt: new Date("2026-01-02T00:00:00Z") },
  ]);

  assert.deepEqual(
    ranked.map((suggestion) => suggestion.id),
    ["newer-tie", "older-tie", "lower"],
  );
});

import assert from "node:assert/strict";
import test from "node:test";
import {
  parseVoteChoice,
  sortSuggestions,
  CONTACT_VALUE_MAX_LENGTH,
  PHONE_MAX_LENGTH,
  SUBMITTER_NAME_MAX_LENGTH,
  SUGGESTION_MAX_LENGTH,
  validateSubmitterContact,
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

test("trims and validates a submitter name and email", () => {
  assert.deepEqual(
    validateSubmitterContact("  Ana Silva ", "EMAIL", "  ana@example.com "),
    {
      ok: true,
      name: "Ana Silva",
      method: "EMAIL",
      value: "ana@example.com",
    },
  );
});

test("trims and validates a submitter phone number", () => {
  assert.deepEqual(
    validateSubmitterContact("Ana", "PHONE", "+55 (11) 99999-9999"),
    {
      ok: true,
      name: "Ana",
      method: "PHONE",
      value: "+55 (11) 99999-9999",
    },
  );
});

test("rejects missing or oversized submitter names", () => {
  assert.equal(validateSubmitterContact("  ", "EMAIL", "ana@example.com").ok, false);
  assert.equal(
    validateSubmitterContact(
      "a".repeat(SUBMITTER_NAME_MAX_LENGTH + 1),
      "EMAIL",
      "ana@example.com",
    ).ok,
    false,
  );
});

test("rejects invalid email addresses and overlong contact values", () => {
  assert.equal(validateSubmitterContact("Ana", "EMAIL", "not-an-email").ok, false);
  assert.equal(
    validateSubmitterContact(
      "Ana",
      "EMAIL",
      `a@${"b".repeat(CONTACT_VALUE_MAX_LENGTH)}.com`,
    ).ok,
    false,
  );
});

test("rejects invalid phone formats and digit counts", () => {
  assert.equal(validateSubmitterContact("Ana", "PHONE", "123456").ok, false);
  assert.equal(
    validateSubmitterContact("Ana", "PHONE", "1234567890123456").ok,
    false,
  );
  assert.equal(
    validateSubmitterContact("Ana", "PHONE", "123-ABC-4567").ok,
    false,
  );
  assert.equal(
    validateSubmitterContact("Ana", "PHONE", "1".repeat(PHONE_MAX_LENGTH + 1)).ok,
    false,
  );
});

test("rejects unknown contact methods and missing form values", () => {
  assert.equal(
    validateSubmitterContact("Ana", "SOCIAL", "@ana").ok,
    false,
  );
  assert.equal(validateSubmitterContact(null, "EMAIL", "ana@example.com").ok, false);
  assert.equal(validateSubmitterContact("Ana", "EMAIL", null).ok, false);
});

test("only accepts the two supported vote values", () => {
  assert.equal(parseVoteChoice("UP"), "UP");
  assert.equal(parseVoteChoice("DOWN"), "DOWN");
  assert.equal(parseVoteChoice("MAYBE"), null);
  assert.equal(parseVoteChoice(null), null);
});

test("sorts ideas from oldest to newest", () => {
  const sorted = sortSuggestions(
    [
      { id: "newest", upvotes: 1, createdAt: new Date("2026-01-03T00:00:00Z") },
      { id: "oldest", upvotes: 2, createdAt: new Date("2026-01-01T00:00:00Z") },
      { id: "middle", upvotes: 3, createdAt: new Date("2026-01-02T00:00:00Z") },
    ],
    "oldest",
  );

  assert.deepEqual(
    sorted.map((suggestion) => suggestion.id),
    ["oldest", "middle", "newest"],
  );
});

test("sorts ideas from newest to oldest", () => {
  const sorted = sortSuggestions(
    [
      { id: "oldest", upvotes: 2, createdAt: new Date("2026-01-01T00:00:00Z") },
      { id: "newest", upvotes: 1, createdAt: new Date("2026-01-03T00:00:00Z") },
      { id: "middle", upvotes: 3, createdAt: new Date("2026-01-02T00:00:00Z") },
    ],
    "newest",
  );

  assert.deepEqual(
    sorted.map((suggestion) => suggestion.id),
    ["newest", "middle", "oldest"],
  );
});

test("sorts by upvotes and breaks ties with the newest idea", () => {
  const sorted = sortSuggestions(
    [
      {
        id: "older-most-liked",
        score: -10,
        upvotes: 5,
        createdAt: new Date("2026-01-01T00:00:00Z"),
      },
      {
        id: "newer-most-liked",
        score: 1,
        upvotes: 5,
        createdAt: new Date("2026-01-02T00:00:00Z"),
      },
      {
        id: "fewer-likes",
        score: 10,
        upvotes: 4,
        createdAt: new Date("2026-01-03T00:00:00Z"),
      },
    ],
    "mostLiked",
  );

  assert.deepEqual(
    sorted.map((suggestion) => suggestion.id),
    ["newer-most-liked", "older-most-liked", "fewer-likes"],
  );
});

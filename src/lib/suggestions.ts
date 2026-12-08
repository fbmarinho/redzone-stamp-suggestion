export const SUGGESTION_MIN_LENGTH = 4;
export const SUGGESTION_MAX_LENGTH = 180;

export type VoteChoice = "UP" | "DOWN";

export type SuggestionValidation =
  | { ok: true; text: string }
  | { ok: false; message: string };

export function rankSuggestions<T extends { score: number; createdAt: Date }>(
  suggestions: T[],
): T[] {
  return [...suggestions].sort(
    (left, right) =>
      right.score - left.score ||
      right.createdAt.getTime() - left.createdAt.getTime(),
  );
}

export function validateSuggestion(text: string): SuggestionValidation {
  const normalizedText = text.trim();

  if (normalizedText.length < SUGGESTION_MIN_LENGTH) {
    return {
      ok: false,
      message: `Escreva pelo menos ${SUGGESTION_MIN_LENGTH} caracteres para enviar sua ideia.`,
    };
  }

  if (normalizedText.length > SUGGESTION_MAX_LENGTH) {
    return {
      ok: false,
      message: `Sua ideia deve ter no máximo ${SUGGESTION_MAX_LENGTH} caracteres.`,
    };
  }

  return { ok: true, text: normalizedText };
}

export function parseVoteChoice(value: FormDataEntryValue | null): VoteChoice | null {
  if (value === "UP" || value === "DOWN") {
    return value;
  }

  return null;
}

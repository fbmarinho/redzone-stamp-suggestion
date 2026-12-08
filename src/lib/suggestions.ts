export const SUGGESTION_MIN_LENGTH = 4;
export const SUGGESTION_MAX_LENGTH = 180;
export const SUBMITTER_NAME_MAX_LENGTH = 100;
export const CONTACT_VALUE_MAX_LENGTH = 254;
export const PHONE_MAX_LENGTH = 32;

export type VoteChoice = "UP" | "DOWN";
export type SubmitterContactMethod = "EMAIL" | "PHONE";
export type SuggestionSortOrder = "oldest" | "newest" | "mostLiked";

export const SUGGESTION_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export type SuggestionValidation =
  | { ok: true; text: string }
  | { ok: false; message: string };

export type SubmitterContactValidation =
  | {
      ok: true;
      name: string;
      method: SubmitterContactMethod;
      value: string;
    }
  | { ok: false; message: string };

export function sortSuggestions<
  T extends { createdAt: Date; upvotes: number },
>(
  suggestions: T[],
  order: SuggestionSortOrder,
): T[] {
  return [...suggestions].sort(
    (left, right) => {
      const dateDifference =
        left.createdAt.getTime() - right.createdAt.getTime();

      if (order === "oldest") {
        return dateDifference;
      }

      if (order === "newest") {
        return -dateDifference;
      }

      return right.upvotes - left.upvotes || -dateDifference;
    },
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

export function validateSubmitterContact(
  submittedName: FormDataEntryValue | null,
  submittedMethod: FormDataEntryValue | null,
  submittedValue: FormDataEntryValue | null,
): SubmitterContactValidation {
  if (
    typeof submittedName !== "string" ||
    typeof submittedMethod !== "string" ||
    typeof submittedValue !== "string"
  ) {
    return {
      ok: false,
      message: "Informe seu nome e uma forma de contato para enviar sua ideia.",
    };
  }

  const name = submittedName.trim();
  const value = submittedValue.trim();

  if (name.length === 0) {
    return { ok: false, message: "Informe seu nome para enviar sua ideia." };
  }

  if (name.length > SUBMITTER_NAME_MAX_LENGTH) {
    return {
      ok: false,
      message: `Seu nome deve ter no máximo ${SUBMITTER_NAME_MAX_LENGTH} caracteres.`,
    };
  }

  if (submittedMethod === "EMAIL") {
    if (
      value.length > CONTACT_VALUE_MAX_LENGTH ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      return {
        ok: false,
        message: "Informe um endereço de e-mail válido.",
      };
    }

    return { ok: true, name, method: "EMAIL", value };
  }

  if (submittedMethod === "PHONE") {
    const digitCount = value.replace(/\D/g, "").length;

    if (
      value.length > PHONE_MAX_LENGTH ||
      !/^\+?[0-9\s().-]+$/.test(value) ||
      digitCount < 7 ||
      digitCount > 15
    ) {
      return {
        ok: false,
        message: "Informe um telefone válido com 7 a 15 dígitos.",
      };
    }

    return { ok: true, name, method: "PHONE", value };
  }

  return {
    ok: false,
    message: "Escolha e informe um e-mail ou telefone válido.",
  };
}

export function parseVoteChoice(value: FormDataEntryValue | null): VoteChoice | null {
  if (value === "UP" || value === "DOWN") {
    return value;
  }

  return null;
}

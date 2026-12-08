export const PRODUCT_URL_MAX_LENGTH = 2048;

export type ProductUrlValidation =
  | { ok: true; value: string | null }
  | { ok: false; message: string };

export function validateProductUrl(
  submittedUrl: FormDataEntryValue | null,
): ProductUrlValidation {
  if (typeof submittedUrl !== "string") {
    return {
      ok: false,
      message: "Informe uma URL válida da loja.",
    };
  }

  const value = submittedUrl.trim();

  if (value.length === 0) {
    return { ok: true, value: null };
  }

  if (value.length > PRODUCT_URL_MAX_LENGTH || !URL.canParse(value)) {
    return {
      ok: false,
      message: "Informe uma URL válida da loja.",
    };
  }

  const url = new URL(value);

  if (url.protocol !== "https:" || !url.hostname || url.username || url.password) {
    return {
      ok: false,
      message: "O link da loja deve usar HTTPS e não pode conter credenciais.",
    };
  }

  return { ok: true, value: url.toString() };
}

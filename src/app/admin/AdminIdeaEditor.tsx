"use client";

import { useActionState } from "react";
import {
  updateProducedUrl,
  type AdminActionState,
} from "@/app/admin/actions";
import { PRODUCT_URL_MAX_LENGTH } from "@/lib/admin-validation";

const initialState: AdminActionState = {
  status: "idle",
  message: "",
};

type AdminIdeaEditorProps = {
  suggestionId: string;
  productUrl: string | null;
};

export function AdminIdeaEditor({
  suggestionId,
  productUrl,
}: AdminIdeaEditorProps) {
  const [state, formAction, pending] = useActionState(
    updateProducedUrl,
    initialState,
  );
  const inputId = `product-url-${suggestionId}`;

  return (
    <form action={formAction} className="admin-link-editor">
      <input name="suggestionId" type="hidden" value={suggestionId} />
      <label htmlFor={inputId}>URL segura da loja</label>
      <input
        autoCapitalize="none"
        autoComplete="url"
        autoCorrect="off"
        defaultValue={productUrl ?? ""}
        id={inputId}
        maxLength={PRODUCT_URL_MAX_LENGTH}
        name="productUrl"
        spellCheck={false}
        type="url"
      />
      <p className="admin-link-help">Use HTTPS. Deixe vazio para remover.</p>
      <button className="button button-primary" disabled={pending}>
        {pending ? "Salvando..." : "Salvar link"}
      </button>
      {state.message ? (
        <p
          aria-live="polite"
          className={`admin-form-message ${state.status}`}
          role={state.status === "error" ? "alert" : "status"}
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}

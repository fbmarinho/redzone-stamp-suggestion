"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitSuggestion, type SuggestionActionState } from "@/app/actions";
import { SUGGESTION_MAX_LENGTH, SUGGESTION_MIN_LENGTH } from "@/lib/suggestions";

const initialState: SuggestionActionState = {
  status: "idle",
  message: "",
};

export function SuggestionForm() {
  const [state, formAction, pending] = useActionState(
    submitSuggestion,
    initialState,
  );
  const feedbackRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (state.status === "error") {
      feedbackRef.current?.focus();
    }
  }, [state.message, state.status]);

  return (
    <form
      action={formAction}
      aria-labelledby="submission-title"
      className="suggestion-form"
    >
      <label htmlFor="suggestion-text">Sua frase</label>
      <p className="field-hint" id="suggestion-hint">
        Uma ideia original, com até {SUGGESTION_MAX_LENGTH} caracteres.
      </p>
      <textarea
        aria-describedby="suggestion-hint"
        id="suggestion-text"
        maxLength={SUGGESTION_MAX_LENGTH}
        minLength={SUGGESTION_MIN_LENGTH}
        name="text"
        placeholder="Ex.: Vista suas ideias."
        required
        rows={4}
      />
      <button className="button button-primary submit-button" disabled={pending}>
        {pending ? "Enviando..." : "Enviar ideia"}
      </button>
      {state.message ? (
        <p
          aria-live={state.status === "error" ? "assertive" : "polite"}
          className={`form-message ${state.status}`}
          ref={feedbackRef}
          role={state.status === "error" ? "alert" : "status"}
          tabIndex={state.status === "error" ? -1 : undefined}
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}

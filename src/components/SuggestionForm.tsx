"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitSuggestion, type SuggestionActionState } from "@/app/actions";
import {
  CONTACT_VALUE_MAX_LENGTH,
  PHONE_MAX_LENGTH,
  SUBMITTER_NAME_MAX_LENGTH,
  SUGGESTION_MAX_LENGTH,
  SUGGESTION_MIN_LENGTH,
  type SubmitterContactMethod,
} from "@/lib/suggestions";

const initialState: SuggestionActionState = {
  status: "idle",
  message: "",
};

export function SuggestionForm() {
  const [state, formAction, pending] = useActionState(
    submitSuggestion,
    initialState,
  );
  const [contactMethod, setContactMethod] =
    useState<SubmitterContactMethod>("EMAIL");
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
      <label htmlFor="submitter-name">Seu nome</label>
      <input
        aria-describedby="submitter-hint"
        autoComplete="name"
        id="submitter-name"
        maxLength={SUBMITTER_NAME_MAX_LENGTH}
        name="name"
        required
        type="text"
      />
      <p className="field-hint" id="submitter-hint">
        Seu nome e contato são privados e não aparecem no painel de votação.
      </p>
      <fieldset className="contact-method-options">
        <legend>Como prefere ser contatado?</legend>
        <label className="contact-method-option" htmlFor="contact-email">
          <input
            checked={contactMethod === "EMAIL"}
            id="contact-email"
            name="contactMethod"
            onChange={() => setContactMethod("EMAIL")}
            required
            type="radio"
            value="EMAIL"
          />
          E-mail
        </label>
        <label className="contact-method-option" htmlFor="contact-phone">
          <input
            checked={contactMethod === "PHONE"}
            id="contact-phone"
            name="contactMethod"
            onChange={() => setContactMethod("PHONE")}
            required
            type="radio"
            value="PHONE"
          />
          Telefone
        </label>
      </fieldset>
      <label htmlFor="contact-value">
        {contactMethod === "EMAIL" ? "Seu e-mail" : "Seu telefone"}
      </label>
      <p className="field-hint" id="contact-hint">
        Usaremos esse contato somente se sua frase for escolhida para produção.
      </p>
      <input
        aria-describedby="submitter-hint contact-hint"
        autoCapitalize="none"
        autoComplete={contactMethod === "EMAIL" ? "email" : "tel"}
        autoCorrect="off"
        id="contact-value"
        maxLength={
          contactMethod === "EMAIL"
            ? CONTACT_VALUE_MAX_LENGTH
            : PHONE_MAX_LENGTH
        }
        name="contactValue"
        required
        spellCheck={false}
        type={contactMethod === "EMAIL" ? "email" : "tel"}
      />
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

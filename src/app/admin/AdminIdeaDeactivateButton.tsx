"use client";

import { useActionState } from "react";
import {
  deactivateSuggestion,
  type AdminActionState,
} from "@/app/admin/actions";

const initialState: AdminActionState = {
  status: "idle",
  message: "",
};

type AdminIdeaDeactivateButtonProps = {
  isActive: boolean;
  suggestionId: string;
  suggestionText: string;
};

export function AdminIdeaDeactivateButton({
  isActive,
  suggestionId,
  suggestionText,
}: AdminIdeaDeactivateButtonProps) {
  const [state, formAction, pending] = useActionState(
    deactivateSuggestion,
    initialState,
  );

  return (
    <div className="admin-deactivate">
      {isActive ? (
        <form
          action={formAction}
          onSubmit={(event) => {
            if (
              !window.confirm(
                `Inativar a ideia “${suggestionText}”? Ela deixará de aparecer no painel público, mas permanecerá no banco de dados.`,
              )
            ) {
              event.preventDefault();
            }
          }}
        >
          <input name="suggestionId" type="hidden" value={suggestionId} />
          <button
            aria-label={`Inativar ideia: ${suggestionText}`}
            className="admin-delete-button"
            disabled={pending}
            type="submit"
          >
            <svg
              aria-hidden="true"
              fill="none"
              height="20"
              viewBox="0 0 24 24"
              width="20"
            >
              <path
                d="M4 7h16m-10 4v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
          </button>
        </form>
      ) : (
        <span className="admin-idea-status">Inativa</span>
      )}
      {state.message ? (
        <p
          aria-live="polite"
          className={`admin-form-message ${state.status}`}
          role={state.status === "error" ? "alert" : "status"}
        >
          {state.message}
        </p>
      ) : null}
    </div>
  );
}

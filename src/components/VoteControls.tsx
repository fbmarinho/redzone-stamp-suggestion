"use client";

import { useActionState } from "react";
import { voteOnSuggestion, type VoteActionState } from "@/app/actions";
import type { VoteValue } from "../../generated/client/client";

type VoteControlsProps = {
  suggestionId: string;
  upvotes: number;
  downvotes: number;
  currentVote: VoteValue | null;
};

const initialState: VoteActionState = {
  status: "idle",
  message: "",
};

export function VoteControls({
  suggestionId,
  upvotes,
  downvotes,
  currentVote,
}: VoteControlsProps) {
  const [state, formAction, pending] = useActionState(
    voteOnSuggestion,
    initialState,
  );

  return (
    <div className="vote-controls">
      <form action={formAction} className="vote-form">
        <input name="suggestionId" type="hidden" value={suggestionId} />
        <button
          aria-pressed={currentVote === "UP"}
          className="vote-button"
          disabled={pending}
          name="value"
          type="submit"
          value="UP"
        >
          <span aria-hidden="true">👍</span>
          <span>Gostei</span>
          <span className="vote-count">{upvotes}</span>
        </button>
        <button
          aria-pressed={currentVote === "DOWN"}
          className="vote-button"
          disabled={pending}
          name="value"
          type="submit"
          value="DOWN"
        >
          <span aria-hidden="true">👎</span>
          <span>Não gostei</span>
          <span className="vote-count">{downvotes}</span>
        </button>
      </form>
      {state.message ? (
        <p
          aria-live={state.status === "error" ? "assertive" : "polite"}
          className={`vote-message ${state.status}`}
          role={state.status === "error" ? "alert" : "status"}
        >
          {state.message}
        </p>
      ) : null}
    </div>
  );
}

import type { SuggestionCardData } from "@/lib/suggestion-data";
import { VoteControls } from "./VoteControls";

type SuggestionCardProps = {
  suggestion: SuggestionCardData;
  rank: number;
};

export function SuggestionCard({ suggestion, rank }: SuggestionCardProps) {
  return (
    <article className="suggestion-card">
      <header className="suggestion-card-header">
        <p className="eyebrow">Ideia da comunidade</p>
        <p aria-label={`Posição ${rank}`} className="rank-number">
          #{String(rank).padStart(2, "0")}
        </p>
      </header>
      <h3 className="suggestion-phrase">“{suggestion.text}”</h3>
      <footer className="suggestion-card-footer">
        <p className="score">
          <span className="score-value">{suggestion.score}</span>
          <span>{Math.abs(suggestion.score) === 1 ? "ponto" : "pontos"}</span>
        </p>
        <VoteControls
          currentVote={suggestion.currentVote}
          downvotes={suggestion.downvotes}
          suggestionId={suggestion.id}
          upvotes={suggestion.upvotes}
        />
      </footer>
    </article>
  );
}

"use client";

import { useMemo, useState } from "react";
import { SuggestionCard } from "@/components/SuggestionCard";
import {
  sortSuggestions,
  type SuggestionSortOrder,
} from "@/lib/suggestions";
import type { SuggestionCardData } from "@/lib/suggestion-data";

const sortOptions: Array<{
  label: string;
  value: SuggestionSortOrder;
}> = [
  { label: "Mais antigas", value: "oldest" },
  { label: "Mais novas", value: "newest" },
  { label: "Mais curtidas", value: "mostLiked" },
];

type SuggestionListProps = {
  suggestions: SuggestionCardData[];
};

export function SuggestionList({ suggestions }: SuggestionListProps) {
  const [sortOrder, setSortOrder] =
    useState<SuggestionSortOrder>("oldest");
  const [announcement, setAnnouncement] = useState("");
  const sortedSuggestions = useMemo(
    () => sortSuggestions(suggestions, sortOrder),
    [suggestions, sortOrder],
  );

  function changeSortOrder(order: SuggestionSortOrder, label: string) {
    setSortOrder(order);
    setAnnouncement(
      `${label}: ${suggestions.length} ${
        suggestions.length === 1 ? "ideia" : "ideias"
      }.`,
    );
  }

  return (
    <>
      <div className="ideas-heading">
        <div className="ideas-title-block">
          <p className="eyebrow">Feitas por vocês</p>
          <h2 id="ideas-title">Ideias da comunidade</h2>
          <p className="ideas-intro">
            Vote positivo ou negativo. Você pode mudar seu voto quando quiser.
          </p>
        </div>
        <div className="ideas-heading-side">
          <p className="idea-total">
            <strong>{suggestions.length}</strong>{" "}
            {suggestions.length === 1 ? "ideia" : "ideias"}
          </p>
          {suggestions.length > 0 ? (
            <fieldset className="suggestion-sort">
              <legend>Ordenar por</legend>
              <div className="suggestion-sort-options">
                {sortOptions.map((option) => (
                  <label
                    className="suggestion-sort-option"
                    data-selected={sortOrder === option.value}
                    key={option.value}
                  >
                    <input
                      checked={sortOrder === option.value}
                      name="suggestion-sort"
                      onChange={() =>
                        changeSortOrder(option.value, option.label)
                      }
                      type="radio"
                      value={option.value}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ) : null}
        </div>
      </div>
      {suggestions.length > 0 ? (
        <>
          <p className="visually-hidden" role="status">
            {announcement}
          </p>
          <ol className="suggestion-list" role="list">
            {sortedSuggestions.map((suggestion, index) => (
              <li key={suggestion.id}>
                <SuggestionCard suggestion={suggestion} rank={index + 1} />
              </li>
            ))}
          </ol>
        </>
      ) : (
        <div className="empty-state">
          <span aria-hidden="true" className="empty-mark">
            +
          </span>
          <h3>A primeira ideia é sua.</h3>
          <p>
            Ainda não tem nenhuma frase por aqui. Envie uma e comece a votação.
          </p>
          <a href="#nova-ideia">Enviar a primeira ideia</a>
        </div>
      )}
    </>
  );
}

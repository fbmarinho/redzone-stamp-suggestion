import { VoteValue } from "../../generated/client/client";
import { getPrismaClient } from "./prisma";
import { rankSuggestions } from "./suggestions";
import { getCurrentVoterKey } from "./visitor";

export type SuggestionCardData = {
  id: string;
  text: string;
  upvotes: number;
  downvotes: number;
  score: number;
  currentVote: VoteValue | null;
};

export async function getSuggestions(): Promise<SuggestionCardData[]> {
  const prisma = getPrismaClient();
  const voterKey = await getCurrentVoterKey();
  const suggestions = await prisma.suggestion.findMany({
    select: {
      id: true,
      text: true,
      createdAt: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  if (suggestions.length === 0) {
    return [];
  }

  const suggestionIds = suggestions.map((suggestion) => suggestion.id);
  const ownVotesQuery: Promise<Array<{ suggestionId: string; value: VoteValue }>> =
    voterKey
      ? prisma.vote.findMany({
          where: {
            suggestionId: { in: suggestionIds },
            voterKey,
          },
          select: {
            suggestionId: true,
            value: true,
          },
        })
      : Promise.resolve([]);

  const [voteTotals, ownVotes] = await Promise.all([
    prisma.vote.groupBy({
      by: ["suggestionId", "value"],
      where: {
        suggestionId: { in: suggestionIds },
      },
      _count: {
        _all: true,
      },
    }),
    ownVotesQuery,
  ]);

  const totalsBySuggestion = new Map<
    string,
    { upvotes: number; downvotes: number }
  >();

  for (const total of voteTotals) {
    const counts = totalsBySuggestion.get(total.suggestionId) ?? {
      upvotes: 0,
      downvotes: 0,
    };

    if (total.value === VoteValue.UP) {
      counts.upvotes = total._count._all;
    } else {
      counts.downvotes = total._count._all;
    }

    totalsBySuggestion.set(total.suggestionId, counts);
  }

  const ownVoteBySuggestion = new Map(
    ownVotes.map((vote) => [vote.suggestionId, vote.value]),
  );

  const rankedSuggestions = rankSuggestions(
    suggestions.map((suggestion) => {
      const counts = totalsBySuggestion.get(suggestion.id) ?? {
        upvotes: 0,
        downvotes: 0,
      };

      return {
        id: suggestion.id,
        text: suggestion.text,
        ...counts,
        score: counts.upvotes - counts.downvotes,
        currentVote: ownVoteBySuggestion.get(suggestion.id) ?? null,
        createdAt: suggestion.createdAt,
      };
    }),
  );

  return rankedSuggestions.map(
    ({ id, text, upvotes, downvotes, score, currentVote }) => ({
      id,
      text,
      upvotes,
      downvotes,
      score,
      currentVote,
    }),
  );
}

import "server-only";

import { getPrismaClient } from "@/lib/prisma";
import { getAdminSession } from "@/lib/admin-auth";

export type AdminSuggestionData = {
  id: string;
  text: string;
  createdAt: string;
  isActive: boolean;
  productUrl: string | null;
  voteCount: number;
  contact: {
    name: string;
    method: "EMAIL" | "PHONE";
    value: string;
  } | null;
};

export async function getAdminSuggestions(): Promise<
  AdminSuggestionData[] | null
> {
  const session = await getAdminSession();

  if (session.isAdmin !== true) {
    return null;
  }

  const prisma = getPrismaClient();
  const suggestions = await prisma.suggestion.findMany({
    select: {
      id: true,
      text: true,
      createdAt: true,
      isActive: true,
      productUrl: true,
      contact: {
        select: {
          name: true,
          method: true,
          value: true,
        },
      },
      _count: {
        select: {
          votes: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return suggestions.map(({ _count, ...suggestion }) => ({
    ...suggestion,
    createdAt: suggestion.createdAt.toISOString(),
    voteCount: _count.votes,
  }));
}

"use server";

import { revalidatePath } from "next/cache";
import { VoteValue } from "../../generated/client/client";
import { getPrismaClient } from "@/lib/prisma";
import {
  parseVoteChoice,
  validateSuggestion,
} from "@/lib/suggestions";
import { getOrCreateVoterKey } from "@/lib/visitor";

export type SuggestionActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

export type VoteActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

const SUGGESTION_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function submitSuggestion(
  _previousState: SuggestionActionState,
  formData: FormData,
): Promise<SuggestionActionState> {
  const submittedText = formData.get("text");

  if (typeof submittedText !== "string") {
    return {
      status: "error",
      message: "Não foi possível ler sua ideia. Revise o campo e tente novamente.",
    };
  }

  const validation = validateSuggestion(submittedText);

  if (!validation.ok) {
    return { status: "error", message: validation.message };
  }

  const prisma = getPrismaClient();
  await prisma.suggestion.create({
    data: {
      text: validation.text,
    },
  });

  revalidatePath("/");

  return {
    status: "success",
    message: "Ideia enviada! Ela já está disponível para votação.",
  };
}

export async function voteOnSuggestion(
  _previousState: VoteActionState,
  formData: FormData,
): Promise<VoteActionState> {
  const suggestionId = formData.get("suggestionId");
  const voteChoice = parseVoteChoice(formData.get("value"));

  if (
    typeof suggestionId !== "string" ||
    !SUGGESTION_ID_PATTERN.test(suggestionId) ||
    voteChoice === null
  ) {
    return {
      status: "error",
      message: "Não foi possível registrar esse voto. Atualize a página e tente novamente.",
    };
  }

  const prisma = getPrismaClient();
  const voterKey = await getOrCreateVoterKey();
  const value = voteChoice === "UP" ? VoteValue.UP : VoteValue.DOWN;

  await prisma.vote.upsert({
    where: {
      suggestionId_voterKey: {
        suggestionId,
        voterKey,
      },
    },
    update: {
      value,
    },
    create: {
      suggestionId,
      voterKey,
      value,
    },
  });

  revalidatePath("/");

  return {
    status: "success",
    message: "Voto registrado. Você pode alterá-lo quando quiser.",
  };
}

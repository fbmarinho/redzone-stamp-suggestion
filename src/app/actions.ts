"use server";

import { revalidatePath } from "next/cache";
import { ContactMethod, VoteValue } from "../../generated/client/client";
import { getPrismaClient } from "@/lib/prisma";
import {
  parseVoteChoice,
  SUGGESTION_ID_PATTERN,
  validateSubmitterContact,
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

  const contactValidation = validateSubmitterContact(
    formData.get("name"),
    formData.get("contactMethod"),
    formData.get("contactValue"),
  );

  if (!contactValidation.ok) {
    return { status: "error", message: contactValidation.message };
  }

  const prisma = getPrismaClient();
  await prisma.suggestion.create({
    data: {
      text: validation.text,
      contact: {
        create: {
          name: contactValidation.name,
          method:
            contactValidation.method === "EMAIL"
              ? ContactMethod.EMAIL
              : ContactMethod.PHONE,
          value: contactValidation.value,
        },
      },
    },
    select: { id: true },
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
  const suggestion = await prisma.suggestion.findFirst({
    where: { id: suggestionId, isActive: true },
    select: { id: true },
  });

  if (!suggestion) {
    return {
      status: "error",
      message: "Essa ideia não está mais disponível para votação.",
    };
  }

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

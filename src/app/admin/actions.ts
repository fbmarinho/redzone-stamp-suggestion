"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAdminSession, verifyAdminPassword } from "@/lib/admin-auth";
import { validateProductUrl } from "@/lib/admin-validation";
import { getPrismaClient } from "@/lib/prisma";
import { SUGGESTION_ID_PATTERN } from "@/lib/suggestions";

export type AdminActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function loginAdmin(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const submittedPassword = formData.get("password");

  if (
    typeof submittedPassword !== "string" ||
    submittedPassword.length > 1024 ||
    !verifyAdminPassword(submittedPassword)
  ) {
    return {
      status: "error",
      message: "Senha incorreta. Confira os dados e tente novamente.",
    };
  }

  const session = await getAdminSession();
  session.isAdmin = true;
  await session.save();

  redirect("/admin");
}

export async function logoutAdmin(): Promise<void> {
  const session = await getAdminSession();
  session.destroy();
  redirect("/admin/login");
}

export async function updateProducedUrl(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const session = await getAdminSession();

  if (session.isAdmin !== true) {
    return {
      status: "error",
      message: "Sua sessão expirou. Entre novamente para atualizar o link.",
    };
  }

  const suggestionId = formData.get("suggestionId");
  if (
    typeof suggestionId !== "string" ||
    !SUGGESTION_ID_PATTERN.test(suggestionId)
  ) {
    return {
      status: "error",
      message: "Não foi possível identificar essa ideia.",
    };
  }

  const productUrl = validateProductUrl(formData.get("productUrl"));

  if (!productUrl.ok) {
    return { status: "error", message: productUrl.message };
  }

  const prisma = getPrismaClient();
  const result = await prisma.suggestion.updateMany({
    where: { id: suggestionId },
    data: { productUrl: productUrl.value },
  });

  if (result.count === 0) {
    return { status: "error", message: "Essa ideia não foi encontrada." };
  }

  revalidatePath("/");
  revalidatePath("/admin");

  return {
    status: "success",
    message: productUrl.value
      ? "Link da loja atualizado."
      : "Link da loja removido.",
  };
}

export async function deactivateSuggestion(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const session = await getAdminSession();

  if (session.isAdmin !== true) {
    return {
      status: "error",
      message: "Sua sessão expirou. Entre novamente para inativar ideias.",
    };
  }

  const suggestionId = formData.get("suggestionId");
  if (
    typeof suggestionId !== "string" ||
    !SUGGESTION_ID_PATTERN.test(suggestionId)
  ) {
    return {
      status: "error",
      message: "Não foi possível identificar essa ideia.",
    };
  }

  const prisma = getPrismaClient();
  const result = await prisma.suggestion.updateMany({
    where: { id: suggestionId },
    data: { isActive: false },
  });

  if (result.count === 0) {
    return { status: "error", message: "Essa ideia não foi encontrada." };
  }

  revalidatePath("/");
  revalidatePath("/admin");

  return {
    status: "success",
    message: "Ideia inativada e ocultada do painel público.",
  };
}

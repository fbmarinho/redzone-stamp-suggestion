import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "./AdminLoginForm";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Acesso administrativo | Redzone",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) {
    redirect("/admin");
  }

  return (
    <main className="admin-login-page">
      <section aria-labelledby="admin-login-title" className="admin-login-panel">
        <p className="eyebrow">Área restrita</p>
        <h1 id="admin-login-title">Acesso administrativo</h1>
        <p className="admin-login-copy">
          Entre para consultar os votos e os contatos privados dos autores.
        </p>
        <AdminLoginForm />
      </section>
    </main>
  );
}

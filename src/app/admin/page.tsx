import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminIdeaEditor } from "./AdminIdeaEditor";
import { AdminIdeaDeactivateButton } from "./AdminIdeaDeactivateButton";
import { logoutAdmin } from "./actions";
import { getAdminSuggestions } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "Painel de ideias | Redzone",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const suggestions = await getAdminSuggestions();

  if (suggestions === null) {
    redirect("/admin/login");
  }

  return (
    <main className="admin-page">
      <header className="admin-page-header">
        <div>
          <p className="eyebrow">Área restrita</p>
          <h1>Painel de ideias</h1>
          <p className="admin-page-copy">
            Votos, contatos privados e links das camisetas produzidas.
          </p>
        </div>
        <div className="admin-page-actions">
          <Link className="header-link" href="/">
            Ver painel público
          </Link>
          <form action={logoutAdmin}>
            <button className="button button-light">Sair</button>
          </form>
        </div>
      </header>

      <section aria-labelledby="admin-ideas-title" className="admin-panel">
        <div className="admin-panel-heading">
          <h2 id="admin-ideas-title">Ideias enviadas</h2>
          <p>
            {suggestions.length}{" "}
            {suggestions.length === 1 ? "ideia" : "ideias"}
          </p>
        </div>
        {suggestions.length > 0 ? (
          <div
            aria-labelledby="admin-table-caption"
            className="admin-table-scroll"
            role="region"
            tabIndex={0}
          >
            <table className="admin-table">
              <caption id="admin-table-caption">
                Ideias, votos, contatos privados e links da loja
              </caption>
              <thead>
                <tr>
                  <th scope="col">Ideia</th>
                  <th scope="col">Votos</th>
                  <th scope="col">Contato do autor</th>
                  <th scope="col">Link da loja</th>
                </tr>
              </thead>
              <tbody>
                {suggestions.map((suggestion) => (
                  <tr key={suggestion.id}>
                    <td>
                      <div className="admin-idea-cell">
                        <p className="admin-idea-text">{suggestion.text}</p>
                        <AdminIdeaDeactivateButton
                          isActive={suggestion.isActive}
                          suggestionId={suggestion.id}
                          suggestionText={suggestion.text}
                        />
                      </div>
                    </td>
                    <td>{suggestion.voteCount}</td>
                    <td>
                      {suggestion.contact ? (
                        <div className="admin-contact">
                          <p>{suggestion.contact.name}</p>
                          <p>
                            {suggestion.contact.method === "EMAIL"
                              ? "E-mail"
                              : "Telefone"}
                            : {suggestion.contact.value}
                          </p>
                        </div>
                      ) : (
                        <span>Não informado</span>
                      )}
                    </td>
                    <td>
                      <AdminIdeaEditor
                        productUrl={suggestion.productUrl}
                        suggestionId={suggestion.id}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="admin-empty-state">Nenhuma ideia foi enviada ainda.</p>
        )}
      </section>
    </main>
  );
}

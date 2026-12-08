"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="error-page">
      <p className="eyebrow">Ops, algo saiu do trilho</p>
      <h1>Não conseguimos carregar as ideias.</h1>
      <p>
        Verifique a conexão com o PostgreSQL e se as migrações do banco foram
        aplicadas. Depois, tente novamente.
      </p>
      <button className="button button-primary" onClick={reset} type="button">
        Tentar novamente
      </button>
    </main>
  );
}

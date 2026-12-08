import Link from "next/link";
import Image from "next/image";
import miniLogo from "../../images/logo-mini-red.png";
import { SuggestionList } from "@/components/SuggestionList";
import { SuggestionForm } from "@/components/SuggestionForm";
import { getSuggestions } from "@/lib/suggestion-data";

export default async function HomePage() {
  const suggestions = await getSuggestions();

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="site-header">
        <Link aria-label="Redzone — início" className="brand" href="/">
          <Image
            alt=""
            className="brand-logo"
            height={36}
            src={miniLogo}
            width={36}
          />
          <span>REDZONE</span>
        </Link>
        <a className="header-link" href="#nova-ideia">
          Envie sua ideia <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main className="home-content" id="conteudo">
        <section
          aria-labelledby="submission-title"
          className="submission-panel glass-panel"
          id="nova-ideia"
        >
          <div className="panel-heading">
            <span className="step-number">01</span>
            <p className="eyebrow">Sua vez</p>
          </div>
          <h1 id="submission-title">O que vai estar escrito?</h1>
          <p className="panel-copy">
            Uma frase curta, uma ideia grande. Envie e deixe a galera votar.
          </p>
          <SuggestionForm />
          <p className="privacy-note">
            Ao enviar, sua frase fica visível para todo mundo.
          </p>
        </section>

        <section
          aria-labelledby="ideas-title"
          className="ideas-section glass-panel"
        >
          <SuggestionList suggestions={suggestions} />
        </section>
      </main>

      <footer className="site-footer">
        <Link
          aria-label="Redzone — voltar ao início"
          className="brand"
          href="/"
        >
          <Image
            alt=""
            className="brand-logo"
            height={36}
            src={miniLogo}
            width={36}
          />
          <span>REDZONE</span>
        </Link>
        <p>Ideias que saem da cabeça e vão pra rua.</p>
        <span className="footer-year">COMUNIDADE REDZONE · 2026</span>
        <Link className="footer-admin-link" href="/admin">
          Área administrativa
        </Link>
      </footer>
    </>
  );
}

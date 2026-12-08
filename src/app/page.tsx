import Link from "next/link";
import Image from "next/image";
import miniLogo from "../../images/logo-mini-red.png";
import { SuggestionCard } from "@/components/SuggestionCard";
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

      <main id="conteudo">
        <section aria-labelledby="hero-title" className="hero">
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">A rua também cria</p>
            <h1 id="hero-title">
              Frases que viram <span>camiseta.</span>
            </h1>
            <p className="hero-copy">
              Manda a ideia. A comunidade escolhe. As mais votadas podem virar
              estampa.
            </p>
            <a className="button button-light" href="#nova-ideia">
              Solte sua ideia <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div aria-hidden="true" className="hero-stamp">
            <span className="stamp-top">IDEIAS EM</span>
            <span className="stamp-main">MOVIMENTO</span>
            <span className="stamp-bottom">REDZONE COMMUNITY / 2026</span>
          </div>
          <span aria-hidden="true" className="hero-orbit hero-orbit-one" />
          <span aria-hidden="true" className="hero-orbit hero-orbit-two" />
        </section>

        <div className="content-layout">
          <aside className="submission-panel" id="nova-ideia">
            <div className="panel-heading">
              <span className="step-number">01</span>
              <p className="eyebrow">Sua vez</p>
            </div>
            <h2 id="submission-title">O que vai estar escrito?</h2>
            <p className="panel-copy">
              Uma frase curta, uma ideia grande. Envie e deixe a galera votar.
            </p>
            <SuggestionForm />
            <p className="privacy-note">
              Ao enviar, sua frase fica visível para todo mundo.
            </p>
          </aside>

          <section aria-labelledby="ideas-title" className="ideas-section">
            <div className="ideas-heading">
              <div>
                <p className="eyebrow">Feitas por vocês</p>
                <h2 id="ideas-title">Ideias da comunidade</h2>
              </div>
              <p className="idea-total">
                <strong>{suggestions.length}</strong>{" "}
                {suggestions.length === 1 ? "ideia" : "ideias"}
              </p>
            </div>
            <p className="ideas-intro">
              Vote positivo ou negativo. Você pode mudar seu voto quando quiser.
            </p>

            {suggestions.length > 0 ? (
              <ol className="suggestion-list" role="list">
                {suggestions.map((suggestion, index) => (
                  <li key={suggestion.id}>
                    <SuggestionCard
                      rank={index + 1}
                      suggestion={suggestion}
                    />
                  </li>
                ))}
              </ol>
            ) : (
              <div className="empty-state">
                <span aria-hidden="true" className="empty-mark">
                  +
                </span>
                <h3>A primeira ideia é sua.</h3>
                <p>
                  Ainda não tem nenhuma frase por aqui. Envie uma e comece a
                  votação.
                </p>
                <a href="#nova-ideia">Enviar a primeira ideia</a>
              </div>
            )}
          </section>
        </div>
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
      </footer>
    </>
  );
}

# Redzone — ideias que vestem

Portal da comunidade para sugerir frases para estampas e votar nas ideias. As sugestões aparecem imediatamente e são ordenadas pelo saldo de votos positivos e negativos.

## Requisitos

- Node.js 20.19 ou superior
- PostgreSQL
- npm

## Configuração local

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie um banco PostgreSQL chamado `redzone_stamp_suggestion` ou use outro banco disponível.
3. Copie `.env.example` para `.env` e ajuste `DATABASE_URL` com os dados do seu banco. Não envie `.env` para o Git.
4. Aplique a migração e gere o Prisma Client:

   ```bash
   npm run db:migrate
   npm run db:generate
   ```

5. Inicie o servidor local:

   ```bash
   npm run dev
   ```

Abra [http://localhost:3000](http://localhost:3000).

No PowerShell, copie as configurações de exemplo com `Copy-Item .env.example .env`.

## Comandos

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Gera o Prisma Client e inicia o Next.js em desenvolvimento |
| `npm run build` | Gera o Prisma Client e cria o build de produção |
| `npm start` | Inicia o build de produção |
| `npm run lint` | Executa o ESLint |
| `npm test` | Executa testes das regras de validação e votação |
| `npm run db:migrate` | Cria/aplica migrações em desenvolvimento |
| `npm run db:deploy` | Aplica migrações existentes em produção |
| `npm run db:generate` | Gera o Prisma Client |

## Como funciona a votação

O navegador recebe um identificador aleatório em cookie `HttpOnly`; somente o hash desse identificador é salvo no banco. Cada navegador mantém um voto por ideia e pode trocá-lo. Limpar os cookies ou usar outro navegador cria uma nova identidade anônima, então esse mecanismo não substitui autenticação nem oferece proteção contra abuso.

O limite de cada frase é 180 caracteres. Não há catálogo, checkout, cadastro ou moderação neste MVP.

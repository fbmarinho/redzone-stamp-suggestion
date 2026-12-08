# Redzone — ideias que vestem

Portal da comunidade para sugerir frases para estampas e votar nas ideias. A lista pública mostra a data de envio e começa pelas ideias mais antigas; também é possível ordenar pelas mais novas ou pelas mais curtidas.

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

Para enviar uma ideia, informe seu nome e escolha um e-mail ou telefone. Esses dados ficam na tabela privada `SuggestionContact`, relacionada à ideia, e não são consultados nem exibidos no painel público de votação. São usados apenas para entrar em contato caso a frase seja escolhida para produção.

## Administração

Configure `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET` no ambiente antes de usar `/admin`. Use valores diferentes, aleatórios e com pelo menos 32 bytes; não os inclua no Git. Gere um valor com Node.js e repita para cada variável:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

O administrador entra em `/admin/login`. A página `/admin` mostra cada ideia, o total de votos, o contato privado do autor e um campo para salvar ou remover a URL da loja. Somente URLs HTTPS são aceitas. Quando uma URL é salva, o cartão correspondente no painel público exibe o botão “Camisa produzida — ver na loja”. Ideias podem ser inativadas: elas deixam de aparecer e receber votos no painel público, mas continuam armazenadas e identificadas como inativas na administração.

A sessão administrativa é assinada e criptografada em cookie `HttpOnly`, `SameSite=Strict`, com validade de 8 horas e atributo `Secure` em produção. O endpoint `GET /api/admin/suggestions` retorna a lista administrativa e responde `401` sem sessão válida; a resposta não é armazenada em cache. A senha e a chave de sessão devem ser rotacionadas caso haja suspeita de exposição. Em implantações públicas, use HTTPS e configure limitação de tentativas de login no proxy ou serviço de borda.

As alterações de schema ainda precisam ser aplicadas ao banco configurado:

```bash
npm run db:migrate
npm run db:generate
```

O limite de cada frase é 180 caracteres. Não há catálogo, checkout, cadastro ou moderação neste MVP.

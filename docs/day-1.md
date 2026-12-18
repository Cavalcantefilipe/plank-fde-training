# Dia 1 — WorkBot com Codex

Concluído em 17/12/2026. Horários abaixo em America/Sao_Paulo (UTC−03:00).

## Entrega

[Aplicação em produção](https://plank-fde-training-ivory.vercel.app) ·
[Roteiro do curso](https://joinplank.com/ai-fde-course/claude-code-setup-day-1)

- Base Next.js, TypeScript, Tailwind, shadcn/ui e Cache Components: PR #1.
- Configuração centralizada e `/api/health`: PR #2.
- `/settings`, com ambiente e commit da publicação: PR #3.
- Página inicial e remoção dos recursos do template: PR #4.
- Cinco melhorias pequenas, uma por PR: #5 a #9.
- `pnpm check` executa ESLint sem avisos, Prettier, tipos e build.
- GitHub Actions verifica PRs e pushes para `main`; Vercel publica prévias e produção.

Implementação e revisão de diff foram feitas com Codex nesta sessão, conforme a
preferência do usuário. `AGENTS.md` contém as instruções compartilhadas.
As revisões, verificações e observações das prévias estão descritas em cada PR.
Os merges preservam os commits das branches.

## Cinco ciclos cronometrados

O início é a criação da branch; o término é `mergedAt` retornado pelo GitHub.
Cada duração inclui implementação, checks locais, revisão pelo Codex, CI,
inspeção da prévia e merge. A preparação inicial das contas não está nesta amostra.
CI e Vercel executam em paralelo: suas durações não devem ser somadas.

| PR                                                                          | Início   | Merge    | Ciclo completo | Job de CI | Vercel pendente → sucesso |
| --------------------------------------------------------------------------- | -------- | -------- | -------------- | --------- | ------------------------- |
| [Página 404](https://github.com/Cavalcantefilipe/plank-fde-training/pull/5) | 21:45:31 | 21:46:46 | 1min14s        | 33s       | 27s                       |
| [Favicon](https://github.com/Cavalcantefilipe/plank-fde-training/pull/6)    | 21:46:50 | 21:47:47 | 0min56s        | 25s       | 13s                       |
| [robots.txt](https://github.com/Cavalcantefilipe/plank-fde-training/pull/7) | 21:47:51 | 21:49:21 | 1min29s        | 37s       | 13s                       |
| [Metadados](https://github.com/Cavalcantefilipe/plank-fde-training/pull/8)  | 21:49:25 | 21:50:35 | 1min10s        | 25s       | 15s                       |
| [Rodapé](https://github.com/Cavalcantefilipe/plank-fde-training/pull/9)     | 21:50:39 | 21:52:03 | 1min24s        | 35s       | 17s                       |

Média: **74.6 segundos por ciclo** nesta amostra de cinco mudanças pequenas.
Todos ficaram abaixo dos seis minutos por PR usados como referência para a meta
de dez PRs por hora; esta amostra não mede uma hora contínua de trabalho.

## Gargalo e ajuste aplicado

A espera pelos serviços remotos, incluindo fila e preparação do CI, foi a parte
mais demorada da validação. O job de CI e os estados da Vercel acima vêm das APIs
do GitHub; a duração da Vercel inclui o período entre os estados pendente e sucesso.

Ajuste registrado em `AGENTS.md`: após o check local, publicar a branch e revisar
o diff enquanto CI e Vercel trabalham; conferir a prévia assim que ela estiver
pronta, mesmo se o CI ainda estiver finalizando. O merge continua condicionado a
ambos passarem. Isso reduz o tempo ocioso sem remover verificações.

## Verificação funcional

- As prévias das páginas foram inspecionadas em desktop (1440 × 900) e celular
  (390 × 844); navegação, rodapé e recuperação da página 404 foram conferidos.
- O endpoint de saúde e as configurações usam o mesmo commit, abreviado em sete
  caracteres. Em produção, o ambiente é `production`.
- Favicon, robots.txt, títulos, descrição, Open Graph e Twitter foram conferidos.
- O diretório de trabalho segue o projeto único do curso, sem pastas por dia.

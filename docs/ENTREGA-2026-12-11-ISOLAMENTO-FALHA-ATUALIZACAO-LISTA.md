# Entrega: isolamento da falha tardia na atualização da lista

## Resultado funcional

As ações comuns da lista autenticada — atualizar, buscar, filtrar, ordenar, alterar a paginação, exibir mais, recolher e limpar filtros — agora vinculam a consulta à conta e à geração de sessão que a iniciou. Se a consulta falhar depois do logout, a falha tardia é descartada e não substitui a tela pública nem a mensagem `Sessão encerrada.`. Enquanto a mesma conta e sessão continuam ativas, a falha permanece visível normalmente para permitir nova tentativa.

Commit funcional: [`908834638bfb507585e27e6b9fa4600c0bbd3b2b`](https://github.com/arlenramires/Servi-o-Certo-/commit/908834638bfb507585e27e6b9fa4600c0bbd3b2b)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O Chromium não estava presente no runtime. O CDN primário retornou 403, e o espelho autorizado da Microsoft instalou Chromium, headless shell e FFmpeg; os testes foram executados após a recuperação.
- Testes dirigidos: **8/8** aprovados em desktop e viewport Android, cobrindo atualização e busca sem duplicação e falhas tardias depois do logout.
- `npm run test:all`: **679 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 666 testes Playwright.
- As regressões confirmaram que a falha tardia não reabre conteúdo privado nem substitui `Sessão encerrada.`, e que as ações da sessão atual continuam apresentando erros normalmente.
- O [CI #478](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48753266436) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **11/12/2026 05:25 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **11/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega reduz um risco de concorrência no fluxo principal autenticado, mas não substitui essas integrações e decisões.

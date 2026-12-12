# Entrega: isolamento da falha tardia ao encerrar sessão

## Resultado funcional

O encerramento de sessão agora mantém uma falha tardia do `signOut` vinculada à conta que iniciou a ação. Se a sessão terminar por outro evento enquanto a solicitação ainda está em andamento, o erro posterior não substitui a tela pública nem a orientação para entrar novamente. O encerramento normal continua limpando os dados privados, bloqueando cliques duplicados e exibindo a confirmação de sessão encerrada.

Commit funcional: [`47568199c4bf4c381831a3274f2c3d51905ea228`](https://github.com/arlenramires/Servi-o-Certo-/commit/47568199c4bf4c381831a3274f2c3d51905ea228)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O primeiro teste dirigido não iniciou porque o cache deste runtime não continha o Chromium exigido pelo Playwright. O runtime foi preparado pelo espelho autorizado da Microsoft com Chromium, headless shell e FFmpeg; a mesma seleção de testes foi então repetida com sucesso.
- Testes dirigidos: **4/4** aprovados em desktop e viewport Android, cobrindo o logout normal com bloqueio de clique duplo e a falha tardia depois do encerramento da sessão.
- `npm run test:all`: **733 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 720 testes Playwright.
- A regressão atrasou o retorno de `signOut`, emitiu o encerramento da sessão antes da falha e confirmou que o erro posterior não substituiu `Sua sessão terminou. Entre novamente para continuar.`, não reabriu a área privada e não iniciou uma segunda solicitação.
- O [CI #510](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49033580025) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **12/12/2026 18:22 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **12/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege o encerramento do fluxo autenticado, mas não substitui essas integrações e decisões.

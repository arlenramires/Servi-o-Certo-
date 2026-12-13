# Entrega: isolamento do retorno tardio do login

## Resultado funcional

O login agora vincula seu retorno à geração de autenticação que iniciou a operação. Se um evento `SIGNED_OUT` encerrar a sessão enquanto `signInWithPassword` ainda está pendente, tanto o sucesso quanto a falha tardia deixam de reabrir a área autenticada ou substituir a tela pública e a mensagem de sessão encerrada.

Commit funcional: [`8ba14d0f9c545d82dd16a3dc70e8188b76f4904c`](https://github.com/arlenramires/Servi-o-Certo-/commit/8ba14d0f9c545d82dd16a3dc70e8188b76f4904c)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O runtime isolado não continha o Chromium exigido pelo Playwright. O primeiro endereço do CDN respondeu 403; Chromium, headless shell e FFmpeg foram então obtidos pelo espelho autorizado da Microsoft, sem alterar produção.
- Testes dirigidos: **4/4** aprovados em desktop e viewport Android, cobrindo o bloqueio de envio duplicado e o sucesso tardio do login após outro fim de sessão.
- `npm run test:all`: **745 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 732 testes Playwright.
- A regressão atrasou `signInWithPassword`, emitiu `SIGNED_OUT`, confirmou a tela pública e a mensagem `Sua sessão terminou. Entre novamente para continuar.`, liberou o login pendente e verificou que estado, mensagem e URL permaneceram inalterados e que houve uma única chamada de login.
- O [CI #522](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49097188668) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **13/12/2026 06:19 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **13/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege o fluxo de autenticação contra um retorno tardio, mas não substitui essas integrações e decisões.

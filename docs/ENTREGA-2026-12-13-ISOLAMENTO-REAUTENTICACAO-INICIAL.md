# Entrega: isolamento da reautenticação inicial tardia

## Resultado funcional

A solicitação inicial do código de verificação da recuperação de senha agora permanece vinculada à geração de sessão que iniciou a operação. Se a sessão terminar enquanto o pedido está pendente, nem a confirmação nem uma falha tardia reabrem os controles protegidos ou substituem a tela pública. O código do serviço protegido continua preservado na URL para a próxima autenticação válida.

Commit funcional: [`af9048f4dda334733aa1ec535760d968cd1f43d2`](https://github.com/arlenramires/Servi-o-Certo-/commit/af9048f4dda334733aa1ec535760d968cd1f43d2)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O runtime isolado não continha o Chromium exigido pelo Playwright; navegador, headless shell e FFmpeg foram preparados pelo espelho autorizado da Microsoft antes dos testes de interface.
- Testes dirigidos: **4/4** aprovados em desktop e viewport Android, cobrindo reautenticação inicial normal e falha tardia depois do encerramento da sessão.
- `npm run test:all`: **739 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 726 testes Playwright.
- A regressão atrasou a primeira chamada de `reauthenticate`, emitiu `SIGNED_OUT`, confirmou a tela pública, os campos protegidos limpos e a URL sem o fragmento de recuperação, liberou uma falha posterior e verificou que `Sua sessão terminou. Entre novamente para continuar.` permaneceu inalterada.
- O [CI #516](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49065908197) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **13/12/2026 00:22 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **13/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege a solicitação inicial de verificação da recuperação, mas não substitui essas integrações e decisões.

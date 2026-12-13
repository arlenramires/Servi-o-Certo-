# Entrega: isolamento do reenvio tardio de reautenticação

## Resultado funcional

O reenvio do código de verificação da recuperação de senha agora permanece vinculado à geração de sessão que iniciou a solicitação. Se a sessão terminar enquanto o pedido está pendente, nem a confirmação nem uma falha tardia voltam a focar o formulário protegido ou substituem a tela pública. O código do serviço protegido continua preservado na URL para a próxima autenticação válida.

Commit funcional: [`4fcbd56c201b103869586e90541fd168c3621897`](https://github.com/arlenramires/Servi-o-Certo-/commit/4fcbd56c201b103869586e90541fd168c3621897)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O runtime isolado não continha o Chromium exigido pelo Playwright; navegador, headless shell e FFmpeg foram preparados pelo espelho autorizado da Microsoft antes dos testes de interface.
- Testes dirigidos: **6/6** aprovados em desktop e viewport Android, cobrindo reenvio normal, bloqueio de solicitação duplicada e falha tardia depois do encerramento da sessão.
- `npm run test:all`: **737 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 724 testes Playwright.
- A regressão atrasou a segunda chamada de `reauthenticate`, emitiu `SIGNED_OUT`, confirmou a tela pública e a URL sem o fragmento de recuperação, liberou uma falha posterior e verificou que `Sua sessão terminou. Entre novamente para continuar.` permaneceu inalterada.
- O [CI #514](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49044956144) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **12/12/2026 20:23 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **12/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege o reenvio de verificação da recuperação, mas não substitui essas integrações e decisões.

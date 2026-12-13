# Entrega: isolamento da confirmação tardia do encerramento global

## Resultado funcional

O encerramento global iniciado depois de uma atualização de senha bem-sucedida agora distingue o único evento esperado do próprio encerramento de um fim de sessão que já ocorreu em paralelo. Se outro `SIGNED_OUT` encerrar a recuperação enquanto a operação está pendente, a confirmação tardia não publica sucesso sobre a tela pública e não substitui a mensagem de sessão encerrada. O código do serviço protegido continua preservado para a próxima autenticação válida.

Commit funcional: [`d5a57300dfa1933cef9a48a514bcc31194ef0a3f`](https://github.com/arlenramires/Servi-o-Certo-/commit/d5a57300dfa1933cef9a48a514bcc31194ef0a3f)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O runtime isolado iniciou sem o Chromium exigido pelo Playwright; nenhuma asserção chegou a executar. Chromium, headless shell e FFmpeg foram instalados pelo espelho autorizado da Microsoft antes da repetição dos testes.
- Testes dirigidos após a preparação do runtime: **4/4** aprovados em desktop e viewport Android, cobrindo o encerramento global normal e sua confirmação tardia após outro fim de sessão.
- `npm run test:all`: **743 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 730 testes Playwright.
- A regressão atrasou o `signOut` global, emitiu outro `SIGNED_OUT`, confirmou a tela pública e a URL sem o fragmento de recuperação, liberou o encerramento pendente e verificou que `Sua sessão terminou. Entre novamente para continuar.` permaneceu inalterada.
- O [CI #520](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49076057241) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **13/12/2026 02:22 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **13/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege o encerramento global da recuperação, mas não substitui essas integrações e decisões.

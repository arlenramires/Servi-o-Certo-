# Entrega: isolamento da atualização tardia de senha

## Resultado funcional

A atualização da senha durante a recuperação agora permanece vinculada à geração de sessão que iniciou a operação. Se a sessão terminar enquanto a alteração está pendente, seu retorno não solicita um encerramento global posterior, não reabre conteúdo protegido e não substitui a tela pública ou a mensagem de sessão encerrada. O código do serviço protegido continua preservado para a próxima autenticação válida.

Commit funcional: [`e8f63365809b6c256723ec15bf1e0fdb3580f478`](https://github.com/arlenramires/Servi-o-Certo-/commit/e8f63365809b6c256723ec15bf1e0fdb3580f478)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira tentativa dirigida identificou que o runtime isolado não continha o Chromium exigido pelo Playwright; nenhuma asserção chegou a executar. Chromium, headless shell e FFmpeg foram instalados pelo espelho autorizado da Microsoft, resolvendo o problema.
- Testes dirigidos após a correção do runtime: **4/4** aprovados em desktop e viewport Android, cobrindo envio único normal e retorno tardio depois do encerramento da sessão.
- `npm run test:all`: **741 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 728 testes Playwright.
- A regressão atrasou `updateUser`, emitiu `SIGNED_OUT`, confirmou a tela pública, os campos protegidos limpos e a URL sem o fragmento de recuperação, liberou o retorno da atualização e verificou que nenhum `signOut` global foi chamado e que `Sua sessão terminou. Entre novamente para continuar.` permaneceu inalterada.
- O [CI #518](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49071006146) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **13/12/2026 01:23 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **13/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege a atualização de senha, mas não substitui essas integrações e decisões.

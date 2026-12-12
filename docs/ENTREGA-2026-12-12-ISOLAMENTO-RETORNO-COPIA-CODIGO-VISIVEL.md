# Entrega: isolamento do retorno tardio da cópia de código visível

## Resultado funcional

A cópia do código de um serviço visível agora mantém o retorno assíncrono vinculado à conta e à geração que iniciaram a ação. Se a área de transferência terminar com sucesso ou falhar depois do logout, o retorno tardio é descartado: a área pública permanece aberta, o conteúdo privado continua oculto e a mensagem de sessão encerrada não é substituída. Na sessão ativa, a cópia e sua confirmação continuam funcionando normalmente, inclusive com a recuperação local quando a permissão moderna da área de transferência é recusada.

Commit funcional: [`78393afb486a24b6b6d54509ae8b2354b5b1b7a4`](https://github.com/arlenramires/Servi-o-Certo-/commit/78393afb486a24b6b6d54509ae8b2354b5b1b7a4)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O runtime foi preparado pelo espelho autorizado da Microsoft com Chromium, headless shell e FFmpeg antes dos testes de interface.
- Testes dirigidos: **6/6** aprovados em desktop e viewport Android, cobrindo a cópia normal com recuperação local e retornos tardios de sucesso e falha depois do logout.
- `npm run test:all`: **729 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 716 testes Playwright.
- As regressões atrasaram a resolução e a rejeição de `navigator.clipboard.writeText`, encerraram a sessão e confirmaram que nenhum retorno posterior substituiu `Sessão encerrada.` nem reabriu a área privada.
- O [CI #506](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49003538962) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **12/12/2026 13:23 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **12/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege uma ação do fluxo autenticado, mas não substitui essas integrações e decisões.

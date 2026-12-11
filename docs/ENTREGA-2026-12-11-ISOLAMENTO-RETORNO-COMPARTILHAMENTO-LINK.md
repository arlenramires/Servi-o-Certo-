# Entrega: isolamento do retorno tardio de compartilhamento

## Resultado funcional

O compartilhamento nativo de um link autenticado agora mantém o retorno assíncrono vinculado à conta e à geração que iniciaram a ação. Se o compartilhamento terminar com sucesso ou falhar depois do logout, o retorno tardio é descartado: a área pública permanece aberta, o conteúdo privado continua limpo e a mensagem de sessão encerrada não é substituída. Na sessão ativa, a confirmação de compartilhamento e a cópia de contingência continuam funcionando normalmente.

Commit funcional: [`ebd93022890775239f4362d867b9855201b15306`](https://github.com/arlenramires/Servi-o-Certo-/commit/ebd93022890775239f4362d867b9855201b15306)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O Chromium não estava presente no runtime. O CDN primário retornou 403; o espelho autorizado da Microsoft instalou Chromium, headless shell e FFmpeg antes da validação.
- Testes dirigidos: **6/6** aprovados em desktop e viewport Android, cobrindo compartilhamento com cópia de contingência e retornos tardios de sucesso e falha depois do logout.
- `npm run test:all`: **693 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 680 testes Playwright.
- As regressões atrasaram a resolução e a rejeição de `navigator.share`, encerraram a sessão e confirmaram que nenhum retorno posterior substituiu `Sessão encerrada.` nem reabriu a área privada.
- O [CI #488](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48867546654) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **11/12/2026 16:18 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **11/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege uma ação do fluxo autenticado, mas não substitui essas integrações e decisões.

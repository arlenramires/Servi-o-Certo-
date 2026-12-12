# Entrega: isolamento do retorno tardio dos links filtrados

## Resultado funcional

O compartilhamento em lote dos links autenticados da lista filtrada agora mantém o retorno assíncrono vinculado à conta e à geração que iniciaram a ação. Se o compartilhamento terminar com sucesso ou falhar depois do logout, o retorno tardio é descartado: a área pública permanece aberta, o conteúdo privado continua limpo e a mensagem de sessão encerrada não é substituída. Na sessão ativa, o envio por arquivo ou texto e a cópia de contingência continuam funcionando normalmente.

Commit funcional: [`c70260753868348d6fe1dd1d0080a9b9ad12a400`](https://github.com/arlenramires/Servi-o-Certo-/commit/c70260753868348d6fe1dd1d0080a9b9ad12a400)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O cache do runtime não continha o Chromium. O CDN primário retornou 403; o espelho autorizado da Microsoft instalou Chromium, headless shell e FFmpeg antes da validação.
- Testes dirigidos: **6/6** aprovados em desktop e viewport Android, cobrindo o compartilhamento em lote normal e retornos tardios de sucesso e falha depois do logout.
- `npm run test:all`: **701 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 688 testes Playwright.
- As regressões atrasaram a resolução e a rejeição de `navigator.share`, encerraram a sessão e confirmaram que nenhum retorno posterior substituiu `Sessão encerrada.` nem reabriu a área privada. Na falha, os links autenticados ainda foram copiados sem incluir descrições privadas.
- O [CI #492](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48935496329) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **12/12/2026 01:18 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **12/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege uma ação do fluxo autenticado, mas não substitui essas integrações e decisões.

# Entrega: isolamento do retorno tardio do resumo seguro

## Resultado funcional

O compartilhamento nativo do resumo seguro de um serviço agora mantém o retorno assíncrono vinculado à conta e à geração que iniciaram a ação. Se o compartilhamento terminar com sucesso ou falhar depois do logout, o retorno tardio é descartado: a área pública permanece aberta, o conteúdo privado continua limpo e a mensagem de sessão encerrada não é substituída. Na sessão ativa, o compartilhamento por arquivo ou texto e a cópia de contingência continuam funcionando normalmente.

Commit funcional: [`567598393b27b3fe960daaf5806f82538a7222db`](https://github.com/arlenramires/Servi-o-Certo-/commit/567598393b27b3fe960daaf5806f82538a7222db)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O cache do runtime não continha o Chromium e a primeira tentativa de UI falhou antes de executar os cenários. O CDN primário retornou 403; o espelho autorizado da Microsoft instalou Chromium, headless shell e FFmpeg, resolvendo o bloqueio.
- Testes dirigidos após a correção do runtime: **6/6** aprovados em desktop e viewport Android, cobrindo o compartilhamento normal e retornos tardios de sucesso e falha depois do logout.
- `npm run test:all`: **697 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 684 testes Playwright.
- As regressões atrasaram a resolução e a rejeição de `navigator.share`, encerraram a sessão e confirmaram que nenhum retorno posterior substituiu `Sessão encerrada.` nem reabriu a área privada. A falha de compartilhamento ainda acionou a cópia segura, sem incluir a descrição privada.
- O [CI #490](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48929925204) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **12/12/2026 00:17 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **12/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege uma ação do fluxo autenticado, mas não substitui essas integrações e decisões.

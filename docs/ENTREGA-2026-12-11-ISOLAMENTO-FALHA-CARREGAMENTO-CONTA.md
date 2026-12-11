# Entrega: isolamento da falha tardia ao carregar conta

## Resultado funcional

O carregamento da conta agora mantém toda falha assíncrona vinculada à conta e à geração que iniciaram a entrada. Se uma consulta de perfil, profissões, candidaturas, região ou lista terminar com erro depois do logout ou troca de sessão, o retorno tardio é descartado: a área pública permanece aberta, o conteúdo privado continua limpo e a mensagem de sessão encerrada não é substituída. Falhas da sessão ainda ativa continuam sendo apresentadas normalmente.

Commit funcional: [`5e0720f145e20b80a1680a90ebf46191b8d286bb`](https://github.com/arlenramires/Servi-o-Certo-/commit/5e0720f145e20b80a1680a90ebf46191b8d286bb)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O Chromium não estava presente no runtime. O CDN primário retornou 403; o espelho autorizado da Microsoft instalou Chromium, headless shell e FFmpeg antes da validação.
- Testes dirigidos: **6/6** aprovados em desktop e viewport Android, cobrindo encerramento inesperado, falha tardia no carregamento da conta e sessões iniciais expiradas ou revogadas.
- `npm run test:all`: **689 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 676 testes Playwright.
- A regressão atrasou uma consulta de profissões, encerrou a sessão e confirmou que a falha posterior não reabriu a área privada nem substituiu `Sua sessão terminou. Entre novamente para continuar.`.
- O [CI #486](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48823701612) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **11/12/2026 12:19 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **11/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege a entrada no fluxo autenticado, mas não substitui essas integrações e decisões.

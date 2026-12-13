# Entrega: isolamento do retorno tardio da solicitação de recuperação

## Resultado funcional

A solicitação de recuperação por e-mail agora vincula seu retorno à geração de autenticação que iniciou a operação. Se um evento `SIGNED_OUT` encerrar a sessão enquanto `resetPasswordForEmail` ainda está pendente, sucesso e falha tardios deixam de trocar o formulário ou substituir a mensagem de sessão encerrada. Uma falha obsoleta também não bloqueia uma nova solicitação feita explicitamente pelo usuário.

Commit funcional: [`a2aa3116cd158a5e9b46b578f64d3bbb3a223001`](https://github.com/arlenramires/Servi-o-Certo-/commit/a2aa3116cd158a5e9b46b578f64d3bbb3a223001)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira execução dirigida não chegou às asserções porque o runtime isolado não continha o Chromium exigido pelo Playwright. O CDN inicial respondeu 403; Chromium, headless shell e FFmpeg foram obtidos pelo espelho autorizado da Microsoft.
- A primeira repetição encontrou uma expectativa incorreta do teste sobre o formulário público preservado; 2/4 cenários passaram. A expectativa foi corrigida sem alterar o comportamento funcional e a repetição seguinte aprovou **4/4** testes em desktop e viewport Android.
- `npm run test:all`: **751 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 738 testes Playwright.
- As regressões atrasaram `resetPasswordForEmail`, emitiram `SIGNED_OUT` e verificaram que sucesso ou falha tardios não substituem `Sua sessão terminou. Entre novamente para continuar.`. O cenário de falha também confirmou que uma nova solicitação válida continua disponível e produz exatamente uma segunda chamada.
- O [CI #526](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49108734433) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **13/12/2026 08:19 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **13/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege a solicitação de recuperação contra retornos tardios, mas não substitui essas integrações e decisões.

# Entrega: isolamento do retorno tardio do cadastro

## Resultado funcional

O cadastro agora vincula seu retorno à geração de autenticação que iniciou a operação. Se um evento `SIGNED_OUT` encerrar a sessão enquanto `signUp` ainda está pendente, tanto o sucesso quanto a falha tardia deixam de abrir a conta, oferecer reenvio de confirmação ou substituir a tela pública e a mensagem de sessão encerrada.

Commit funcional: [`3345a7ef4d861d492d28e9e032c24ff2ef8b9882`](https://github.com/arlenramires/Servi-o-Certo-/commit/3345a7ef4d861d492d28e9e032c24ff2ef8b9882)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira execução dirigida não chegou às asserções porque o runtime isolado não continha o Chromium exigido pelo Playwright. O CDN inicial respondeu 403; Chromium, headless shell e FFmpeg foram obtidos pelo espelho autorizado da Microsoft antes da repetição.
- Teste dirigido após a preparação do runtime: **2/2** aprovados em desktop e viewport Android.
- `npm run test:all`: **747 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 734 testes Playwright.
- A regressão atrasou `signUp`, emitiu `SIGNED_OUT`, confirmou a tela pública, a mensagem `Sua sessão terminou. Entre novamente para continuar.` e a ausência da opção de reenvio, liberou o cadastro pendente e verificou que estado, mensagem e URL permaneceram inalterados e que houve uma única chamada de cadastro.
- O [CI #524](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49103124373) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **13/12/2026 07:19 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **13/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege o fluxo de cadastro contra um retorno tardio, mas não substitui essas integrações e decisões.

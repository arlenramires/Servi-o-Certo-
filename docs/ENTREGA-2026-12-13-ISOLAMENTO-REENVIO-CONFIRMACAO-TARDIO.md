# Entrega: isolamento do reenvio tardio de confirmação

## Resultado funcional

O reenvio do e-mail de confirmação agora permanece vinculado à geração e ao endereço pendente que iniciaram a operação. Se um evento `SIGNED_OUT` encerrar a sessão enquanto `resend` ainda está pendente, sucesso e falha tardios deixam de substituir a tela pública ou a mensagem de sessão encerrada. O evento também remove imediatamente o endereço pendente e oculta a ação de reenvio obsoleta.

Commit funcional: [`dc7cc427810c0af18a986a90b2efacdbbc2f0949`](https://github.com/arlenramires/Servi-o-Certo-/commit/dc7cc427810c0af18a986a90b2efacdbbc2f0949)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira execução dirigida não chegou às asserções porque o runtime isolado não continha o Chromium. O CDN inicial respondeu 403 e o primeiro download do headless shell sofreu uma interrupção transitória; o fallback autorizado da Microsoft concluiu a preparação.
- A primeira repetição detectou que o botão obsoleto ainda permanecia visível após `SIGNED_OUT`. A limpeza do e-mail pendente e da ação foi incorporada ao tratamento do evento; a repetição final aprovou **4/4** testes em desktop e viewport Android.
- `npm run test:all`: **755 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 742 testes Playwright.
- As regressões atrasaram respostas bem-sucedida e malsucedida de `resend`, encerraram a sessão e verificaram que o botão foi ocultado e que `Sua sessão terminou. Entre novamente para continuar.` permaneceu inalterada, com uma única chamada de reenvio.
- O [CI #528](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49114576600) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **13/12/2026 09:18 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **13/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege o reenvio de confirmação contra retornos tardios, mas não substitui essas integrações e decisões.

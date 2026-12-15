# Entrega: isolamento da confirmação tardia da troca de conta protegida

## Resultado funcional

A troca de conta oferecida por um link de serviço protegido agora distingue os avanços de sessão esperados pelo próprio encerramento local de um segundo encerramento concorrente. Se outro evento `SIGNED_OUT` terminar a sessão enquanto `signOut` ainda está pendente, a confirmação tardia deixa de substituir a tela pública ou a mensagem de sessão encerrada. No fluxo normal, o código do link continua preservado e a orientação específica para entrar com outra conta continua visível.

Commit funcional: [`6c414896a08c25b0cb9324ae112ec6674d1faa17`](https://github.com/arlenramires/Servi-o-Certo-/commit/6c414896a08c25b0cb9324ae112ec6674d1faa17)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira execução dirigida não chegou às asserções porque o runtime isolado não continha o Chromium. O CDN inicial respondeu 403 e o fallback autorizado da Microsoft concluiu a preparação do navegador.
- A primeira repetição aprovou o novo caso concorrente e detectou uma regressão na mensagem do fluxo normal. O limite foi corrigido para aceitar somente o evento de saída e a recarga esperados; a repetição final aprovou **4/4** testes em desktop e viewport Android.
- `npm run test:all`: **757 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 744 testes Playwright.
- A regressão atrasou a conclusão bem-sucedida de `signOut`, emitiu um encerramento independente antes dela e verificou que `Sua sessão terminou. Entre novamente para continuar.` permaneceu inalterada, sem reabrir o espaço autenticado e com uma única chamada de saída.
- O [CI #530](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49139735706) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **13/12/2026 13:23 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **13/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege a troca de conta por link contra uma confirmação tardia, mas não substitui essas integrações e decisões.

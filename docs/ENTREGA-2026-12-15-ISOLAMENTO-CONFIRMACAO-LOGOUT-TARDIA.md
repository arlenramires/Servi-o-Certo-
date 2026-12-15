# Entrega: isolamento da confirmação tardia do logout

## Resultado funcional

O logout comum agora distingue os avanços de sessão esperados pelo próprio encerramento local de um segundo encerramento concorrente. Se outro evento `SIGNED_OUT` terminar a sessão enquanto `signOut` ainda está pendente, a confirmação tardia deixa de substituir a tela pública ou a mensagem de sessão encerrada. No fluxo normal, o logout continua removendo dados privados e exibindo sua confirmação específica.

Commit funcional: [`f2aae30be66650f3306fb16efb752b1bf73d208e`](https://github.com/arlenramires/Servi-o-Certo-/commit/f2aae30be66650f3306fb16efb752b1bf73d208e)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- Uma nova clonagem por HTTPS não foi usada porque o runtime apresentou uma cadeia de certificado local não confiável. O trabalho prosseguiu no diretório cujos blobs já correspondiam ao HEAD verificado, e as leituras e atualizações remotas foram feitas pelo conector GitHub com `expected_sha`; nenhuma verificação TLS foi desativada.
- A primeira execução dirigida não chegou às asserções porque o Chromium não estava instalado. Os endpoints CDN restritos responderam 403 e o espelho autorizado da Microsoft concluiu a preparação após duas interrupções transitórias.
- A repetição dirigida aprovou **4/4** testes em desktop e viewport Android, cobrindo o sucesso tardio concorrente e o logout normal com limpeza de dados.
- `npm run test:all`: **759 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 746 testes Playwright.
- A regressão atrasou a conclusão bem-sucedida de `signOut`, emitiu um encerramento independente antes dela e verificou que `Sua sessão terminou. Entre novamente para continuar.` permaneceu inalterada, sem reabrir o espaço autenticado e com uma única chamada de saída.
- O [CI #532](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49651328627) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **15/12/2026 17:30 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **15/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege o logout contra uma confirmação tardia, mas não substitui essas integrações e decisões.

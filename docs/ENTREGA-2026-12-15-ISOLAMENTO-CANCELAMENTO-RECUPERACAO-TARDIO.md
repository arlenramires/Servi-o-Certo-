# Entrega: isolamento da confirmação tardia do cancelamento da recuperação

## Resultado funcional

O cancelamento da recuperação de senha agora distingue os avanços de sessão esperados pelo próprio encerramento local de um segundo encerramento concorrente. Se outro evento `SIGNED_OUT` terminar a sessão enquanto `signOut` ainda está pendente, a confirmação tardia deixa de substituir a tela pública ou a mensagem de sessão encerrada. No fluxo normal, o cancelamento continua descartando as senhas digitadas, ocultando a recuperação e removendo o fragmento sensível da URL.

Commit funcional: [`3934b55dc5d124e7aeff7581c41c382a08e87c76`](https://github.com/arlenramires/Servi-o-Certo-/commit/3934b55dc5d124e7aeff7581c41c382a08e87c76)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira execução dirigida não chegou às asserções porque o Chromium não estava instalado. Os endpoints CDN restritos responderam 403 e o espelho autorizado da Microsoft concluiu a preparação do navegador.
- A repetição dirigida aprovou **4/4** testes em desktop e viewport Android, cobrindo o sucesso tardio concorrente e o cancelamento normal com limpeza dos dados e da URL.
- `npm run test:all`: **761 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 748 testes Playwright.
- A regressão atrasou a conclusão bem-sucedida de `signOut`, emitiu um encerramento independente antes dela e verificou que `Sua sessão terminou. Entre novamente para continuar.` permaneceu inalterada, sem reabrir a recuperação e com uma única chamada de saída.
- O [CI #534](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49663454214) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **15/12/2026 18:32 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **15/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege o cancelamento da recuperação contra uma confirmação tardia, mas não substitui essas integrações e decisões.

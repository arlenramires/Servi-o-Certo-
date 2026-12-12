# Entrega: isolamento da falha tardia ao trocar conta protegida

## Resultado funcional

A ação “Entrar com outra conta” exibida para um link protegido agora mantém a falha do encerramento local vinculada à conta que iniciou a troca. Se a sessão terminar por outro evento enquanto a solicitação ainda está em andamento, uma falha tardia não substitui a tela pública nem a orientação para entrar novamente. O fluxo normal continua preservando o código do link na URL, limpando os dados privados e apresentando o acesso para a outra conta.

Commit funcional: [`39ff473c79b01c53745e37734384781057e2ecc3`](https://github.com/arlenramires/Servi-o-Certo-/commit/39ff473c79b01c53745e37734384781057e2ecc3)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O runtime foi preparado pelo espelho autorizado da Microsoft com Chromium, headless shell e FFmpeg antes dos testes de interface.
- Testes dirigidos: **4/4** aprovados em desktop e viewport Android, cobrindo a troca normal de conta e a falha tardia depois do encerramento da sessão.
- `npm run test:all`: **731 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 718 testes Playwright.
- A regressão atrasou o retorno de `signOut`, emitiu o encerramento da sessão antes da falha e confirmou que o erro posterior não substituiu `Sua sessão terminou. Entre novamente para continuar.`, não reabriu a área privada e manteve o link protegido na URL.
- O [CI #508](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49009196941) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **12/12/2026 14:19 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **12/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege a troca de conta no fluxo autenticado, mas não substitui essas integrações e decisões.

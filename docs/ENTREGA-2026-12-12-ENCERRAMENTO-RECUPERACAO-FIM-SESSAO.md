# Entrega: encerramento seguro da recuperação após fim da sessão

## Resultado funcional

O fluxo de recuperação de senha agora encerra imediatamente o modo protegido quando recebe o evento de sessão encerrada. O formulário, as senhas digitadas e o fragmento `#type=recovery` são removidos, a tela pública de acesso é exibida e o código de um serviço protegido permanece na URL. Se o cancelamento já estava pendente e o `signOut` falhar depois desse evento, a falha tardia permanece vinculada à recuperação anterior e não sobrescreve a orientação para entrar novamente.

Commit funcional: [`f62ed22c493f231f9efa1aaa7373f32ab5d7b8b3`](https://github.com/arlenramires/Servi-o-Certo-/commit/f62ed22c493f231f9efa1aaa7373f32ab5d7b8b3)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O primeiro teste dirigido não iniciou porque o cache deste runtime não continha o Chromium exigido pelo Playwright. O navegador, headless shell e FFmpeg foram instalados pelo espelho autorizado da Microsoft, e a mesma seleção foi repetida com sucesso.
- Testes dirigidos: **6/6** aprovados em desktop e viewport Android, cobrindo cancelamento normal, bloqueio de clique duplo e encerramento concorrente com falha tardia.
- `npm run test:all`: **735 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 722 testes Playwright.
- A regressão atrasou o `signOut`, emitiu `SIGNED_OUT`, confirmou a remoção das senhas e do fragmento de recuperação, preservou `?servico=recovery-cancel-service` e verificou que a falha posterior não substituiu `Sua sessão terminou. Entre novamente para continuar.` nem reabriu conteúdo protegido.
- O [CI #512](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/49039414231) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **12/12/2026 19:22 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **12/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege a recuperação de senha no fluxo autenticado, mas não substitui essas integrações e decisões.

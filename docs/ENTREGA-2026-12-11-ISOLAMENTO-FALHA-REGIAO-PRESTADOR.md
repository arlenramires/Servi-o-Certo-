# Entrega: isolamento da falha tardia ao salvar região

## Resultado funcional

A atualização da região de atendimento do prestador agora mantém conta e geração de sessão vinculadas durante a gravação e a recarga das oportunidades. Se a gravação falhar depois do logout, a falha tardia é descartada e não substitui a tela pública nem a mensagem `Sessão encerrada.`. Confirmações válidas também revalidam o mesmo contexto antes de atualizar as oportunidades ou apresentar sucesso. Enquanto a sessão de origem continua ativa, erros da gravação permanecem visíveis normalmente.

Commit funcional: [`455a04690e8b5414ee3a7804b305221061775364`](https://github.com/arlenramires/Servi-o-Certo-/commit/455a04690e8b5414ee3a7804b305221061775364)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O Chromium não estava presente no runtime. O CDN primário retornou 403; o espelho autorizado da Microsoft instalou Chromium, headless shell e FFmpeg, e os testes foram executados após a recuperação.
- Testes dirigidos: **6/6** aprovados em desktop e viewport Android, cobrindo envio único, confirmação tardia depois do logout e falha tardia depois do logout.
- `npm run test:all`: **683 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 670 testes Playwright.
- A regressão confirmou que a falha tardia não reabre conteúdo privado nem substitui `Sessão encerrada.`.
- O [CI #482](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48801060818) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **11/12/2026 10:18 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **11/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege a elegibilidade do prestador no fluxo principal, mas não substitui essas integrações e decisões.

# Entrega 365 — isolamento da falha tardia na abertura da conversa

## Resultado funcional

A abertura de uma conversa agora vincula também suas falhas assíncronas à conta, à geração da sessão e à conversa que originaram a operação. Se a marcação de leitura terminar com erro depois de logout ou troca de sessão, o retorno obsoleto é descartado: a tela pública e a mensagem `Sessão encerrada.` permanecem intactas, e nenhuma consulta de mensagens, propostas ou decisões privadas é iniciada.

Falhas que ainda pertencem à sessão e conversa atuais continuam sendo propagadas para o tratamento normal da interface; a mudança não oculta erros válidos do usuário ativo.

## Alterações

- `auth-teste/app.js`: captura o contexto antes da operação assíncrona e descarta somente erros cujo contexto já ficou obsoleto.
- `tests/ui/mock-supabase.js`: permite simular falha controlada de `mark_conversation_read` após atraso.
- `tests/ui/flows.spec.js`: comprova em desktop e viewport Android que a falha tardia não reabre conteúdo privado nem sobrescreve a sessão encerrada.

## Evidências

- Dependências: `npm ci --ignore-scripts` concluído com sucesso.
- Teste dirigido: 4/4 aprovados, cobrindo retorno tardio com sucesso e com falha em desktop e viewport Android.
- Suíte integral: `npm run test:all` aprovado em 15/12/2026 às 22:18 (America/Boa_Vista), com 13 testes de domínio/PostgreSQL e 750 testes de interface, total de 763 testes.
- Commit funcional: `0437c1f14ed1aae88a41a9031ec1d8a4c10d259f`.
- GitHub Actions: execução #536 (`Validar Serviço Certo`) concluída com sucesso para o commit funcional.
- O Chromium não estava presente no runtime inicial. A primeira origem de download respondeu 403; a instalação foi concluída pelo espelho Microsoft usado automaticamente pelo Playwright, e todos os testes foram repetidos com sucesso.

## Segurança e limites

- Nenhuma alteração foi aplicada ao banco de produção e nenhuma publicação em produção foi executada.
- Nenhum documento, profissão ou usuário foi aprovado; nenhum administrador foi concedido.
- Nenhuma cobrança real ou operação de pagamento foi criada; o gateway continua dependente de sandbox autorizado.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Pendências e risco de prazo

A meta do proprietário, 04/12/2026, já foi ultrapassada. A conclusão e homologação integral continuam em risco concreto enquanto dependem de decisões e acessos externos: definição e credenciais seguras do gateway sandbox, conta do proprietário verificada para provisionamento administrativo, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas. Esta entrega reduz um risco do caminho autenticado, mas não resolve essas dependências externas nem autoriza declarar o produto concluído ponta a ponta.

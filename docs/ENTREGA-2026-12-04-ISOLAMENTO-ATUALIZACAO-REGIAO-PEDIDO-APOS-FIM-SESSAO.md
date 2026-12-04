# Entrega: isolamento da atualização de região do pedido após fim da sessão

## Resultado funcional

A atualização da cidade e UF de um pedido aberto agora captura a conta e a geração de sessão de origem. Se o cliente encerrar ou trocar a sessão enquanto a RPC está pendente, a confirmação tardia não recarrega a lista privada, não substitui a tela pública e não mostra a mensagem da alteração na conta seguinte. A região confirmada pelo backend permanece válida para a conta de origem.

Commit funcional: [`879a6b0da5ee07a7d266f157df4ce6ecc94b24ee`](https://github.com/arlenramires/Servi-o-Certo-/commit/879a6b0da5ee07a7d266f157df4ce6ecc94b24ee)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O Chromium exigido pelo Playwright foi instalado no ambiente isolado; o CDN primário retornou 403 e o espelho autorizado da Microsoft concluiu a instalação.
- Testes dirigidos: **4/4** cenários aprovados em desktop e Android, cobrindo ação dupla e fim de sessão durante a alteração pendente.
- `npm run test:all`: **639 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 626 testes Playwright.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #449](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47342748081) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhum pedido foi alterado no Supabase conectado ou no banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- A entrega protege somente a confirmação visual concorrente; a autorização e persistência da região continuam a cargo do backend.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependência externa e risco de prazo

Na data-limite de **04/12/2026**, a confirmação financeira permanece bloqueada até a definição do gateway e a liberação de credenciais sandbox por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também continuam externos. Assim, a conclusão e homologação integral de todas as funcionalidades no prazo é inviável no estado atual; esta correção protege a edição concorrente de região, mas não substitui as integrações e decisões pendentes.

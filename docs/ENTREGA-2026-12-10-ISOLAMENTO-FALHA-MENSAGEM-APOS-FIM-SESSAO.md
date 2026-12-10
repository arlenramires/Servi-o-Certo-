# Entrega: isolamento da falha de envio de mensagem após fim da sessão

## Resultado funcional

O envio de mensagem agora captura a conta e a geração de sessão que iniciaram a operação. Se o usuário encerrar ou trocar a sessão enquanto a gravação está pendente, uma falha tardia do backend não substitui a tela pública nem a mensagem de sessão encerrada. Uma confirmação válida continua limpando e recarregando somente a conversa que originou o envio, sem apagar o rascunho de outro serviço.

Commit funcional e corretivo: [`4cd4c701d3d1ee17aa8c803f5b1081f6b00bb82b`](https://github.com/arlenramires/Servi-o-Certo-/commit/4cd4c701d3d1ee17aa8c803f5b1081f6b00bb82b)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O Chromium exigido pelo Playwright foi instalado no ambiente isolado; o CDN primário retornou 403 e o espelho autorizado da Microsoft concluiu a instalação.
- Testes dirigidos: **4/4** cenários aprovados em desktop e Android, cobrindo falha tardia depois do logout e preservação do rascunho ao trocar de conversa.
- `npm run test:all`: **647 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 634 testes Playwright.
- O teste de regressão confirmou uma única tentativa de inserção, nenhuma mensagem criada após a falha e preservação de `Sessão encerrada.` com a área privada fechada.
- O CI #457 detectou um arquivo de teste truncado na primeira transferência para o GitHub; o conteúdo foi reenviado integralmente e seu SHA foi conferido contra o workspace.
- O [CI #458](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48565645615) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma mensagem foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- A entrega protege a interface contra resultados tardios; autorização e persistência da mensagem continuam a cargo do backend.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependência externa e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida e, em **10/12/2026**, permanece inviável declarar conclusão integral. A confirmação financeira segue bloqueada até a definição do gateway e a liberação de credenciais sandbox por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também continuam externos. Esta correção reduz um risco de sessão no chat, mas não substitui essas integrações e decisões pendentes.

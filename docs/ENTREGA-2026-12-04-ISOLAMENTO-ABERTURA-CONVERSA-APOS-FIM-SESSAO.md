# Entrega: isolamento da abertura de conversa após fim da sessão

## Resultado funcional

A abertura de uma conversa agora captura a conta e a geração de sessão de origem antes de confirmar a leitura. Se o cliente ou prestador encerrar ou trocar a sessão enquanto essa confirmação está pendente, o fluxo é interrompido imediatamente: não consulta mensagens, orçamentos ou decisões privadas, não remove indicadores da conta seguinte e não reabre a área autenticada. A confirmação de leitura já iniciada permanece registrada pelo backend para a conta de origem.

Commit funcional: [`a09705cfd0a3c060bc4caa2beb298e27890a74c6`](https://github.com/arlenramires/Servi-o-Certo-/commit/a09705cfd0a3c060bc4caa2beb298e27890a74c6)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O Chromium exigido pelo Playwright foi instalado no ambiente isolado; o CDN primário retornou 403 e o espelho autorizado da Microsoft concluiu a instalação.
- Testes dirigidos: **4/4** cenários aprovados em desktop e Android, cobrindo abertura única e fim de sessão durante a confirmação de leitura pendente.
- `npm run test:all`: **641 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 628 testes Playwright.
- O teste de regressão confirmou que, após o logout, nenhuma consulta às tabelas privadas `service_messages`, `service_quotes` ou `service_quote_decisions` é iniciada.
- O [CI #451](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47388317191) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma conversa ou marcação de leitura foi alterada no Supabase conectado ou no banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- A entrega protege o encadeamento de consultas e a interface após o fim da sessão; a autorização e persistência continuam a cargo do backend.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependência externa e risco de prazo

Na data-limite de **04/12/2026**, a confirmação financeira permanece bloqueada até a definição do gateway e a liberação de credenciais sandbox por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também continuam externos. Assim, a conclusão e homologação integral de todas as funcionalidades no prazo é inviável no estado atual; esta correção isola a abertura tardia de conversas privadas, mas não substitui as integrações e decisões pendentes.

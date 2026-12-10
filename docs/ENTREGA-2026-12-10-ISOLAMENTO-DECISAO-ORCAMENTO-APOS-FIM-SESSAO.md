# Entrega: isolamento da decisão de orçamento após fim da sessão

## Resultado funcional

O aceite e a recusa de orçamento agora capturam a conta e a geração de sessão de origem. Se o cliente encerrar ou trocar a sessão enquanto a gravação da decisão está pendente, a decisão já iniciada permanece registrada para o orçamento correto, mas a confirmação tardia não reabre a conversa, não consulta mensagens, orçamentos ou decisões privadas e não substitui a tela pública nem a mensagem de sessão encerrada.

Commit funcional: [`84e65456f9742dde00b854cda932e0465b8d0ab3`](https://github.com/arlenramires/Servi-o-Certo-/commit/84e65456f9742dde00b854cda932e0465b8d0ab3)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O Chromium exigido pelo Playwright foi instalado no ambiente isolado; o CDN primário retornou 403 e o espelho autorizado da Microsoft concluiu a instalação.
- Testes dirigidos: **4/4** cenários aprovados em desktop e Android, cobrindo decisão única e fim de sessão durante a gravação pendente.
- `npm run test:all`: **643 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 630 testes Playwright.
- O teste de regressão confirmou que, depois do logout, não ocorre marcação de leitura nem consulta às tabelas privadas de mensagens, orçamentos ou decisões.
- O [CI #453](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48503480789) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhum orçamento foi decidido no Supabase conectado ou no banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- A entrega protege a interface e as consultas após o fim da sessão; autorização, concorrência e persistência imutável da decisão continuam a cargo do backend.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependência externa e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida e, em **10/12/2026**, permanece inviável declarar conclusão integral. A confirmação financeira segue bloqueada até a definição do gateway e a liberação de credenciais sandbox por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também continuam externos. Esta correção reduz um risco de privacidade no fluxo de orçamento, mas não substitui essas integrações e decisões pendentes.

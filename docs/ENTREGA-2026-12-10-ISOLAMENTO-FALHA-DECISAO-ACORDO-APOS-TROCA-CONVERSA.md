# Entrega: isolamento da falha de decisão do acordo após troca de conversa

## Resultado funcional

A falha ao aceitar ou recusar um acordo agora também exige que o serviço selecionado continue sendo o serviço que iniciou a decisão. Se o cliente abrir outra conversa enquanto a decisão anterior está pendente, o erro tardio não substitui o retorno atual, não troca a conversa nem altera a confirmação preparada no novo serviço. A chamada pendente continua limitada ao serviço de origem e não registra aceite quando o backend devolve falha.

Commit funcional: [`4789c017c99c9c58aad64d2d5c9ef7cd3d094678`](https://github.com/arlenramires/Servi-o-Certo-/commit/4789c017c99c9c58aad64d2d5c9ef7cd3d094678)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O runtime voltou a remover o Chromium antes da primeira tentativa dirigida; os cenários não chegaram ao código. O CDN primário retornou 403 e o espelho autorizado da Microsoft concluiu a reinstalação no ambiente isolado.
- Testes dirigidos após a recuperação do runtime: **6/6** aprovados em desktop e viewport Android, cobrindo ação única, logout e troca de conversa durante a decisão pendente.
- `npm run test:all`: **655 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 642 testes Playwright.
- A regressão confirmou uma única chamada para o serviço de origem, nenhum aceite gravado após a falha e preservação integral do serviço, estado confirmado e retorno da conversa atual.
- O [CI #466](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48650555249) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **10/12/2026 17:25 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma decisão foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- A entrega protege o estado da interface entre serviços; autorização e persistência dos acordos continuam a cargo do backend.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **10/12/2026**, é inviável declarar conclusão integral enquanto a confirmação financeira depender da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega reduz um risco de concorrência no fluxo de acordos, mas não substitui essas integrações e decisões.

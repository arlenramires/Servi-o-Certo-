# Entrega: isolamento da falha de abertura de contestação

## Resultado funcional

A falha ao abrir uma contestação agora exige que a conta, a sessão e o serviço selecionado continuem sendo os mesmos que iniciaram a operação. Se o participante abrir outra conversa ou encerrar a sessão enquanto a abertura anterior está pendente, o erro tardio não substitui o retorno atual, não troca a conversa e não apaga o novo rascunho. A chamada continua limitada ao serviço de origem e não cria contestação quando o backend devolve falha.

Commit funcional: [`da2b6e8d08b602ed35ef849e30c8067b672a760d`](https://github.com/arlenramires/Servi-o-Certo-/commit/da2b6e8d08b602ed35ef849e30c8067b672a760d)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O runtime voltou a remover o Chromium; o CDN primário retornou 403 e o espelho autorizado da Microsoft concluiu a reinstalação no ambiente isolado antes dos testes.
- Testes dirigidos: **8/8** aprovados em desktop e viewport Android, cobrindo envio único, confirmação válida, troca de conversa e logout durante a falha pendente.
- `npm run test:all`: **663 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 650 testes Playwright.
- As regressões confirmaram uma única chamada para o serviço de origem, nenhuma contestação criada após a falha e preservação integral do serviço, retorno, categoria e rascunho da conversa atual.
- O [CI #470](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48696678559) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **10/12/2026 22:19 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma contestação foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- A entrega protege o estado da interface; análise administrativa, provas privadas e efeitos financeiros não foram automatizados.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **10/12/2026**, é inviável declarar conclusão integral enquanto a confirmação financeira depender da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega reduz um risco de concorrência no fluxo de contestação, mas não substitui essas integrações e decisões.

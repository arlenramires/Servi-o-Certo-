# Entrega: isolamento da falha de manifestação em contestação

## Resultado funcional

A falha ao responder uma contestação agora exige que a conta, a sessão e o serviço selecionado continuem sendo os mesmos que iniciaram a manifestação. Se o participante abrir outra conversa ou encerrar a sessão enquanto a resposta anterior está pendente, o erro tardio não substitui o retorno atual, não troca a conversa e não apaga o novo rascunho. A chamada continua limitada à contestação de origem e não registra manifestação quando o backend devolve falha.

Commit funcional: [`486ea1e9fe33d3b85e6edd72f968d40d20107292`](https://github.com/arlenramires/Servi-o-Certo-/commit/486ea1e9fe33d3b85e6edd72f968d40d20107292)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O runtime voltou a remover o Chromium; o CDN primário retornou 403 e o espelho autorizado da Microsoft concluiu a reinstalação no ambiente isolado.
- Testes dirigidos: **8/8** aprovados em desktop e viewport Android, cobrindo envio único, confirmação válida, troca de conversa e logout durante a falha pendente.
- `npm run test:all`: **667 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 654 testes Playwright.
- As regressões confirmaram uma única chamada para a contestação de origem, nenhuma manifestação registrada após a falha e preservação integral do serviço, retorno e rascunho da conversa atual.
- O [CI #472](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48704847721) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **10/12/2026 23:23 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma manifestação foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- A entrega protege o estado da interface; análise administrativa, provas privadas e efeitos financeiros não foram automatizados.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **10/12/2026**, é inviável declarar conclusão integral enquanto a confirmação financeira depender da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega reduz um risco de concorrência no fluxo de contestação, mas não substitui essas integrações e decisões.

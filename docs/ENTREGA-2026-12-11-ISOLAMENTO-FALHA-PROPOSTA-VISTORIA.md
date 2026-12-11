# Entrega: isolamento da falha de proposta de vistoria

## Resultado funcional

A falha ao propor uma vistoria agora exige que a conta, a sessão e o serviço selecionado continuem sendo os mesmos que iniciaram a proposta. Se o prestador abrir outra conversa ou encerrar a sessão enquanto a chamada anterior está pendente, o erro tardio não substitui o retorno atual, não troca a conversa e não apaga a finalidade, data ou valor preenchidos no serviço atual. A chamada continua limitada ao serviço de origem e não cria proposta quando o backend devolve falha.

Commit funcional: [`0ecb50c9eff4b57f10af7a783c1888aafddb5188`](https://github.com/arlenramires/Servi-o-Certo-/commit/0ecb50c9eff4b57f10af7a783c1888aafddb5188)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O ambiente isolado estava sem o Chromium; o CDN primário retornou 403 e o espelho autorizado da Microsoft concluiu a instalação do navegador e do FFmpeg.
- Testes dirigidos: **8/8** aprovados em desktop e viewport Android, cobrindo envio único, confirmação válida, troca de conversa e logout durante a falha pendente.
- `npm run test:all`: **671 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 658 testes Playwright.
- As regressões confirmaram uma única chamada para o serviço de origem, nenhuma proposta registrada após a falha e preservação integral do serviço, retorno e campos da conversa atual.
- O [CI #474](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48712434875) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **11/12/2026 00:23 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma proposta foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- A proposta de vistoria não cria pagamento, cobrança nem confirmação de agendamento. O gateway sandbox não foi usado.
- Nenhum deploy, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **11/12/2026**, é inviável declarar conclusão integral enquanto a confirmação financeira depender da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega reduz um risco de concorrência no fluxo de vistoria, mas não substitui essas integrações e decisões.

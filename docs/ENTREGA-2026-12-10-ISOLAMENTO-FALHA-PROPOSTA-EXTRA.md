# Entrega: isolamento da falha de proposta de serviço extra

## Resultado funcional

A falha ao propor um serviço extra agora exige que a conta, a sessão e o serviço selecionado continuem sendo os mesmos que iniciaram a operação. Se o prestador abrir outra conversa ou encerrar a sessão enquanto a proposta anterior está pendente, o erro tardio não substitui o retorno atual, não troca a conversa e não apaga o novo rascunho. A chamada continua limitada ao serviço de origem e não cria extra quando o backend devolve falha.

Commit funcional: [`6be3c5be03ddc00fac6089ca7718276f134dbcc4`](https://github.com/arlenramires/Servi-o-Certo-/commit/6be3c5be03ddc00fac6089ca7718276f134dbcc4)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O runtime voltou a remover o Chromium antes da primeira tentativa dirigida; os testes não chegaram ao código. O CDN primário retornou 403 e o espelho autorizado da Microsoft concluiu a reinstalação no ambiente isolado.
- Testes dirigidos após a recuperação do runtime: **8/8** aprovados em desktop e viewport Android, cobrindo envio único, confirmação válida, troca de conversa e logout durante a falha pendente.
- `npm run test:all`: **659 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 646 testes Playwright.
- As regressões confirmaram uma única chamada para o serviço de origem, nenhum extra criado após a falha e preservação integral do serviço, retorno e rascunho da conversa atual.
- O [CI #468](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48661227243) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **10/12/2026 18:23 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma proposta foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- A entrega protege o estado da interface entre serviços; autorização e persistência dos extras continuam a cargo do backend.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **10/12/2026**, é inviável declarar conclusão integral enquanto a confirmação financeira depender da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega reduz um risco de concorrência no fluxo de execução, mas não substitui essas integrações e decisões.

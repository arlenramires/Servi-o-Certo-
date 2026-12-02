# Entrega: preservação da conversa durante atualização

## Resultado funcional

Quando uma conversa já aberta é atualizada, seu conteúdo confirmado agora permanece visível enquanto a nova carga aguarda resposta. Mensagens novas só substituem a visão anterior depois da confirmação do serviço. Ao trocar para outro serviço, a conversa anterior continua sendo ocultada para não misturar contextos privados.

Commit funcional: [`43ec9913e864166a3bf4531c690048add0dc5d0e`](https://github.com/arlenramires/Servi-o-Certo-/commit/43ec9913e864166a3bf4531c690048add0dc5d0e)

Ajuste de validação: [`d865f20c56c207d663abef7e4e33e5a018adbc42`](https://github.com/arlenramires/Servi-o-Certo-/commit/d865f20c56c207d663abef7e4e33e5a018adbc42), que ampliou de 15 para 25 minutos a margem do job completo sem reduzir a suíte.

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- Teste dirigido da preservação durante atualização: **2/2** cenários aprovados (desktop e Android).
- `npm run test:all`: **591 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 578 testes Playwright.
- O primeiro teste dirigido não executou porque o novo runtime não continha o Chromium. O navegador foi instalado pelo host autorizado e todas as validações posteriores passaram.
- O CI #399 foi cancelado pelo limite global de 15 minutos depois de **568/578** testes Playwright aprovados; o teste novo já havia passado em desktop e Android. Não houve falha funcional.
- Após ampliar somente a margem do job, o [CI #400](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/46984222653) concluiu com sucesso: instalação, 13 testes Node/PostgreSQL, 578 testes Playwright e armazenamento das evidências.
- Validação concluída em **02/12/2026 às 18:24 (America/Boa_Vista)**.

## Limites e segurança

- A validação de interface usou API controlada e o SQL foi executado somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão ou concessão de administrador foi realizado.
- A entrega não amplia acesso nem permissões; preserva somente conteúdo privado que já estava autorizado e visível para a mesma conta.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico. Gateway sandbox, credenciais de teste, definição do provedor, proprietário administrador verificado, revisão jurídica e homologação com contas confirmadas continuam externos a esta rodada. Sem liberação imediata desses itens, a homologação completa no prazo é inviável; esta entrega melhora a continuidade do fluxo principal, mas não substitui as integrações e validações pendentes.

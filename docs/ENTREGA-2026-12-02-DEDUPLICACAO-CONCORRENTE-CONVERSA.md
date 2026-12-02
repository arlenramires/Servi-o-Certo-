# Entrega: deduplicação concorrente da conversa

## Resultado funcional

A carga privada da mesma conversa agora possui uma trava central por serviço. Quando a atualização geral reabre a conversa selecionada, uma tentativa concorrente pelo cartão é descartada, o estado global de espera permanece ativo e somente uma chamada `mark_conversation_read` e uma carga privada seguem para o serviço. Conversas diferentes continuam independentes.

Commit funcional: [`84fae43b60b19abe45cd7da4171b536fc7686500`](https://github.com/arlenramires/Servi-o-Certo-/commit/84fae43b60b19abe45cd7da4171b536fc7686500)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- Teste dirigido da concorrência entre atualização e cartão: **2/2** cenários aprovados (desktop e Android).
- `npm run test:all`: **589 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 576 testes Playwright.
- O primeiro teste dirigido não executou por ausência do Chromium no runtime isolado; o navegador foi instalado pelo host autorizado. A primeira versão da fixture também tentou acessar uma função interna de um módulo; o cenário foi corrigido para usar apenas ações reais da interface. Todas as validações posteriores passaram.
- CI do commit funcional: [execução #397](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/46932905421) concluída com sucesso em **2min18s**.

## Limites e segurança

- A validação de interface usou API controlada e o SQL foi executado somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão ou concessão de administrador foi realizado.
- A entrega não amplia acesso nem permissões; apenas impede trabalho privado repetido para o mesmo serviço enquanto a primeira carga ainda está pendente.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico. Gateway sandbox, credenciais de teste, definição do provedor, proprietário administrador verificado, revisão jurídica e homologação com contas confirmadas continuam externos a esta rodada. Sem liberação imediata desses itens, a homologação completa no prazo é inviável; esta entrega reduz concorrência no fluxo principal, mas não substitui as integrações e validações pendentes.

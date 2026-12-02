# Entrega: bloqueio de abertura duplicada da conversa

## Resultado funcional

O botão **Abrir conversa** agora descarta eventos adicionais enquanto a primeira abertura ainda está em andamento. A área autenticada envia apenas uma chamada `mark_conversation_read` e faz somente uma carga privada da conversa; o botão permanece indisponível e a conversa fica oculta durante a espera, aparecendo com a mensagem após a resposta.

Commit funcional: [`bda190d335bab8496cfc10561e9f17003fbbdd4b`](https://github.com/arlenramires/Servi-o-Certo-/commit/bda190d335bab8496cfc10561e9f17003fbbdd4b)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- Teste dirigido da abertura duplicada: **2/2** cenários aprovados (desktop e Android).
- `npm run test:all`: **587 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 574 testes Playwright.
- O teste dirigido inicialmente falhou porque a nova fixture ainda não criava o serviço antes de localizar seu botão. A fixture foi corrigida para criar pedido e mensagem explícitos; o teste dirigido e a suíte integral passaram depois da correção.
- CI do commit funcional: [execução #395](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/46928149659) concluída com sucesso em **2min34s**.

## Limites e segurança

- A validação de interface usou API controlada e o SQL foi executado somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão ou concessão de administrador foi realizado.
- A entrega não amplia acesso nem permissões: mantém a autorização existente e evita repetir a marcação de leitura e a carga privada.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico. Gateway sandbox, credenciais de teste, definição do provedor, proprietário administrador verificado, revisão jurídica e homologação com contas confirmadas continuam externos a esta rodada. Sem liberação imediata desses itens, a homologação completa no prazo é inviável; esta entrega reduz um risco de duplicidade do fluxo principal, mas não substitui as integrações e validações pendentes.

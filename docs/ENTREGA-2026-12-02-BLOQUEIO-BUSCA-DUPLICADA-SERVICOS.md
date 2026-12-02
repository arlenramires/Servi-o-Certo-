# Entrega: bloqueio de busca duplicada de serviços

**Data local:** 02/12/2026 01:29:07 (Boa Vista)  
**Branch:** `desenvolvimento-login-supabase`  
**Commit funcional:** [0cd81be26bbb5f65bb21529d260cb46d89022616](https://github.com/arlenramires/Servi-o-Certo-/commit/0cd81be26bbb5f65bb21529d260cb46d89022616)  
**Commit de reparação da transferência:** [5bb1c4f9c306ed65a922e0dec057381041c8bad6](https://github.com/arlenramires/Servi-o-Certo-/commit/5bb1c4f9c306ed65a922e0dec057381041c8bad6)

## Entrega funcional

A busca da área autenticada agora descarta eventos adicionais enquanto a consulta de serviços está em andamento. Dois envios do formulário no mesmo ciclo iniciam somente uma carga adicional de pedidos e mensagens não lidas.

O botão de busca permanece desabilitado até a resposta. A lista confirmada continua visível durante a espera, e o resultado pesquisado só aparece após a conclusão da consulta única, sem alterar pedidos, mensagens ou permissões.

## Evidências

- Teste dirigido de concorrência em desktop e Android: **2/2 aprovados**.
- `npm ci --ignore-scripts`: concluído com sucesso.
- `npm run test:all`: **571 testes aprovados** — 13 testes Node/PostgreSQL e 558 testes Playwright.
- [CI Validar Serviço Certo #379](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/46816985012): **sucesso em 3min11s**.
- O teste segura artificialmente a consulta de `service_requests`, dispara dois eventos `submit`, confirma somente uma carga adicional de pedidos e contagens de mensagens e verifica que o controle permanece bloqueado até a resposta.
- A interface foi validada com API controlada e os testes PostgreSQL usaram somente o banco isolado da suíte; não houve homologação desta mudança com contas reais no Supabase conectado.

## Problema detectado e resolvido

O [CI #378](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/46816690456) falhou porque o arquivo grande de testes foi truncado durante a criação do blob remoto e chegou com conteúdo inválido. O código da aplicação não foi corrompido. O arquivo foi reenviado integralmente, seu blob remoto foi conferido contra o SHA local `6b79f419630b1ebeae96975cc70bf2cf03e4f89e`, e o CI #379 confirmou a correção. Nenhum force push foi usado.

## Escopo e segurança

- Nenhuma migração ou mutação foi aplicada ao banco de produção.
- Nenhuma publicação em produção, cobrança, pagamento ou gasto foi realizado.
- Nenhum documento, profissão ou usuário foi aprovado automaticamente.
- Nenhum administrador foi concedido e nenhuma credencial privilegiada foi exposta.
- `main`, versão pública, 82 profissões e identidade azul e branca permaneceram inalteradas.

## Risco de prazo e dependências

Restam **2 dias** até 04/12/2026. O risco tornou-se **crítico** e, no estado atual, concluir e homologar integralmente todas as funcionalidades até a data definida está **inviável sem resolução imediata das dependências externas**. Permanecem revisão jurídica, proprietário verificado, contas confirmadas para homologação conectada, definição e credenciais de gateway sandbox, além de validações hospedadas, e-mail real, push, GPS/ETA, LGPD, Android e preparação de produção.

A ação necessária do proprietário é destravar imediatamente responsáveis e acessos dessas frentes, começando por proprietário verificado, contas de homologação e gateway sandbox autorizado. A meta de 04/12/2026 permanece registrada sem extensão automática e sem redução de escopo; esta entrega reduz uma corrida do fluxo principal, mas não representa homologação ponta a ponta do projeto completo.

# Entrega: bloqueio de troca duplicada da ordenação

**Data local:** 02/12/2026 10:27:02 (Boa Vista)  
**Branch:** `desenvolvimento-login-supabase`  
**Commit funcional:** [914914fff0f4d3df1e78c1dbb12fec1407b869da](https://github.com/arlenramires/Servi-o-Certo-/commit/914914fff0f4d3df1e78c1dbb12fec1407b869da)

## Entrega funcional

O seletor de ordenação da lista **Meus serviços** agora descarta eventos adicionais enquanto a troca de ordem está em andamento. Dois eventos no mesmo ciclo iniciam somente uma carga adicional de pedidos e mensagens não lidas.

O seletor permanece desabilitado até a resposta, a ordem anterior confirmada fica preservada durante a espera e somente depois da consulta única passa a refletir a ordenação escolhida, sem alterar pedidos, mensagens, filtros ou permissões.

## Evidências

- Teste dirigido de concorrência em desktop e Android: **2/2 aprovados**.
- `npm ci --ignore-scripts`: concluído com sucesso.
- `npm run test:all`: **585 testes aprovados** — 13 testes Node/PostgreSQL e 572 testes Playwright.
- [CI Validar Serviço Certo #393](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/46902066922): **sucesso em 2min51s**.
- O teste mantém artificialmente a consulta de `service_requests` pendente, dispara dois eventos `change`, confirma somente uma carga adicional de pedidos e contagens de mensagens e verifica que a ordem mais recente permanece visível até a resposta e muda uma única vez para a ordem mais antiga depois dela.
- A interface foi validada com API controlada e os testes PostgreSQL usaram somente o banco isolado da suíte; não houve homologação desta mudança com contas reais no Supabase conectado.

## Escopo e segurança

- Nenhuma migração ou mutação foi aplicada ao banco de produção.
- Nenhuma publicação em produção, cobrança, pagamento ou gasto foi realizado.
- Nenhum documento, profissão ou usuário foi aprovado automaticamente.
- Nenhum administrador foi concedido e nenhuma credencial privilegiada foi exposta.
- `main`, versão pública, 82 profissões e identidade azul e branca permaneceram inalteradas.

## Risco de prazo e dependências

Restam **2 dias** até 04/12/2026. O risco permanece **crítico** e a homologação integral continua **inviável no estado atual sem resolução imediata das dependências externas**. Permanecem revisão jurídica, proprietário verificado, contas confirmadas para homologação conectada, definição e credenciais de gateway sandbox, além de validações hospedadas, e-mail real, push, GPS/ETA, LGPD, Android e preparação de produção.

A ação necessária do proprietário permanece destravar imediatamente responsáveis e acessos dessas frentes, começando por proprietário verificado, contas de homologação e gateway sandbox autorizado. A meta de 04/12/2026 permanece registrada sem extensão automática e sem redução de escopo; esta entrega elimina outra corrida de leitura, mas não representa homologação ponta a ponta do projeto completo.

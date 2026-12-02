# Entrega: bloqueio de carregamento progressivo duplicado

**Data local:** 02/12/2026 03:59:07 (Boa Vista)  
**Branch:** `desenvolvimento-login-supabase`  
**Commit funcional:** [683b0dc1841ea64b2c2443279b8712fa2d125d2a](https://github.com/arlenramires/Servi-o-Certo-/commit/683b0dc1841ea64b2c2443279b8712fa2d125d2a)

## Entrega funcional

A ação **Mostrar mais** da lista de serviços agora descarta eventos adicionais enquanto o próximo carregamento está em andamento. Dois eventos no mesmo ciclo iniciam somente uma carga adicional de pedidos e mensagens não lidas e avançam exatamente uma página.

O botão permanece desabilitado até a resposta, os dez itens já confirmados ficam preservados durante a espera e a lista passa de 10 para 20 itens depois da consulta única, sem saltar diretamente para o fim nem alterar pedidos, mensagens ou permissões.

## Evidências

- Teste dirigido de concorrência em desktop e Android: **2/2 aprovados**.
- `npm ci --ignore-scripts`: concluído com sucesso.
- `npm run test:all`: **577 testes aprovados** — 13 testes Node/PostgreSQL e 564 testes Playwright.
- [CI Validar Serviço Certo #385](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/46836783105): **sucesso em 2min31s**.
- O teste mantém artificialmente a consulta de `service_requests` pendente, dispara dois eventos `click`, confirma somente uma carga adicional de pedidos e contagens de mensagens e verifica o avanço exato de 10 para 20 itens após a resposta.
- A primeira execução dirigida não iniciou os cenários porque a instalação limpa removeu o Chromium. O runtime foi corrigido com a instalação isolada do navegador e o teste foi repetido com sucesso antes da suíte completa.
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

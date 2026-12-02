# Entrega: bloqueio de limpeza duplicada da busca

**Data local:** 02/12/2026 02:13:47 (Boa Vista)  
**Branch:** `desenvolvimento-login-supabase`  
**Commit funcional:** [6c6962f7c601939e593ec46e1eb023e771bc0bb8](https://github.com/arlenramires/Servi-o-Certo-/commit/6c6962f7c601939e593ec46e1eb023e771bc0bb8)

## Entrega funcional

A ação **Limpar busca** da área autenticada agora descarta eventos adicionais enquanto a consulta de serviços está em andamento. Dois eventos no mesmo ciclo iniciam somente uma carga adicional de pedidos e mensagens não lidas.

O campo é limpo imediatamente, o botão permanece desabilitado até a resposta e a lista confirmada só muda após a conclusão da consulta única, sem alterar pedidos, mensagens ou permissões.

## Evidências

- Teste dirigido de concorrência em desktop e Android: **2/2 aprovados**.
- `npm ci --ignore-scripts`: concluído com sucesso.
- `npm run test:all`: **573 testes aprovados** — 13 testes Node/PostgreSQL e 560 testes Playwright.
- [CI Validar Serviço Certo #381](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/46822620359): **sucesso em 2min38s**.
- O teste mantém artificialmente a consulta de `service_requests` pendente, dispara dois eventos `click`, confirma somente uma carga adicional de pedidos e contagens de mensagens e verifica que a lista só muda depois da resposta.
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

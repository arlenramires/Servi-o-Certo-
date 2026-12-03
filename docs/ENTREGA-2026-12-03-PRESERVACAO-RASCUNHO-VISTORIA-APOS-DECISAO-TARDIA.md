# Entrega: preservação do rascunho após decisão tardia de vistoria

## Resultado funcional

Quando uma decisão de vistoria termina depois que o cliente já abriu outra conversa, a confirmação tardia não apaga a mensagem digitada no serviço atual. A decisão continua vinculada somente à vistoria do serviço de origem e o aceite permanece pendente de pagamento, sem cobrança ou agendamento confirmado.

Commit funcional: [`dad376a5aa6926f0115ac9a9b26d31872ada40d2`](https://github.com/arlenramires/Servi-o-Certo-/commit/dad376a5aa6926f0115ac9a9b26d31872ada40d2)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O Chromium ausente foi identificado preventivamente e a revisão exigida foi reinstalada pelo host autorizado antes dos testes.
- Testes dirigidos: **4/4** cenários aprovados (desktop e Android), incluindo decisão única.
- `npm run test:all`: **613 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 600 testes Playwright.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #423](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47125974490) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, decisão administrativa, aprovação de documento/profissão ou concessão de administrador foi realizado.
- O aceite permanece `aceita_pendente_pagamento`; a entrega não confirma agendamento e apenas impede atualização visual fora de contexto.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Dependência externa e risco de prazo

A confirmação financeira e o agendamento da vistoria continuam bloqueados até a definição do gateway e a liberação de credenciais sandbox por meio seguro. A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico: proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também seguem externos a esta rodada. Sem liberação imediata desses itens, a homologação integral no prazo é inviável; esta correção protege a continuidade do fluxo, mas não substitui as integrações pendentes.

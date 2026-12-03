# Entrega: preservação do rascunho após decisão tardia de reagendamento

## Resultado funcional

Quando uma decisão de reagendamento termina depois que a parte já abriu outro serviço, a confirmação tardia não apaga a nova data nem o motivo digitados na conversa atual. A decisão confirmada continua vinculada somente ao serviço de origem. A retirada tardia de uma proposta de reagendamento também deixa de atualizar uma conversa diferente.

Commit funcional: [`85bd412533cc622379b787964cbde8ec7f20a865`](https://github.com/arlenramires/Servi-o-Certo-/commit/85bd412533cc622379b787964cbde8ec7f20a865)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira tentativa dirigida não iniciou testes porque o Chromium não estava mais presente no runtime; a revisão exigida foi reinstalada pelo host autorizado e o bloqueio foi resolvido.
- Testes dirigidos repetidos após a correção do runtime: **4/4** cenários aprovados (desktop e Android), incluindo ação única.
- `npm run test:all`: **609 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 596 testes Playwright.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #419](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47086872063) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, decisão administrativa, aprovação de documento/profissão ou concessão de administrador foi realizado.
- A decisão permanece ligada ao reagendamento de origem; a entrega apenas impede atualização visual fora de contexto e preserva o rascunho atual.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Dependência externa e risco de prazo

A homologação real do reagendamento e da execução ainda depende de contas confirmadas no ambiente conectado. A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico: gateway sandbox e credenciais, proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada também seguem externos a esta rodada. Sem liberação imediata desses itens, a homologação integral no prazo é inviável; esta correção protege a continuidade do fluxo, mas não substitui as integrações pendentes.

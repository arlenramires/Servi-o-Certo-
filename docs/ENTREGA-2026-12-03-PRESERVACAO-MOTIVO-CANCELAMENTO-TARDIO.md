# Entrega: preservação do motivo após cancelamento tardio

## Resultado funcional

Quando um cancelamento termina depois que o cliente já abriu o formulário de cancelamento de outro serviço, a confirmação tardia não fecha o novo formulário nem apaga o motivo em edição. O cancelamento continua vinculado somente ao pedido de origem e o segundo serviço permanece inalterado.

Commit funcional: [`420d3c876b9755dde93ae812154f58f7dba9dc43`](https://github.com/arlenramires/Servi-o-Certo-/commit/420d3c876b9755dde93ae812154f58f7dba9dc43)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira execução dirigida identificou a ausência do Chromium no runtime; a revisão exigida foi reinstalada pelo host autorizado e os mesmos testes foram repetidos.
- Testes dirigidos após a correção do runtime: **4/4** cenários aprovados em desktop e Android, incluindo o bloqueio de envio duplicado.
- `npm run test:all`: **615 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 602 testes Playwright.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #425](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47131035150) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, decisão administrativa, aprovação de documento/profissão ou concessão de administrador foi realizado.
- O cancelamento mantém a regra existente de não criar ou avaliar taxa automaticamente; esta entrega protege somente o contexto visual concorrente.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Dependência externa e risco de prazo

A confirmação financeira dos demais fluxos continua bloqueada até a definição do gateway e a liberação de credenciais sandbox por meio seguro. A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico: proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também seguem externos a esta rodada. Sem liberação imediata desses itens, a homologação integral no prazo é inviável; esta correção protege a continuidade do fluxo, mas não substitui as integrações pendentes.

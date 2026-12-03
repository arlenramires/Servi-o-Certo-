# Entrega: preservação do rascunho de orçamento após confirmação tardia

## Resultado funcional

Quando um orçamento termina de ser enviado depois que o prestador já abriu outro serviço, a confirmação tardia não apaga o valor nem o escopo digitados na conversa atual. O orçamento confirmado continua vinculado somente ao serviço em que o envio começou.

Commit funcional: [`93fb234154d768ef2e01e8492f579a60ca9513b2`](https://github.com/arlenramires/Servi-o-Certo-/commit/93fb234154d768ef2e01e8492f579a60ca9513b2)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- Teste dirigido da confirmação tardia: **2/2** cenários aprovados (desktop e Android).
- `npm run test:all`: **595 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 582 testes Playwright.
- O runtime isolado foi reiniciado sem Chromium; o navegador foi reinstalado pelo host autorizado e as validações posteriores passaram.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #405](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/46999341972) concluiu com sucesso: instalação, 13 testes Node/PostgreSQL, 582 testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão ou concessão de administrador foi realizado.
- A entrega não amplia acesso nem muda o destinatário: preserva somente o rascunho da conversa atualmente selecionada.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico. Gateway sandbox e credenciais de teste, definição do provedor, proprietário administrador verificado, revisão jurídica e homologação hospedada com contas confirmadas continuam externos a esta rodada. Sem liberação imediata desses itens, a homologação integral no prazo é inviável; esta correção melhora a continuidade do fluxo principal, mas não substitui as integrações pendentes.

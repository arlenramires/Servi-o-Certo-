# Entrega: preservação do rascunho de serviço extra após confirmação tardia

## Resultado funcional

Quando uma proposta de serviço extra termina de ser enviada depois que o prestador já abriu outro serviço, a confirmação tardia não apaga o valor nem a descrição digitados na conversa atual. A proposta confirmada continua vinculada somente ao serviço em que o envio começou.

Commit funcional: [`665f56dadf18aa40ca6341a80b3c31593924051f`](https://github.com/arlenramires/Servi-o-Certo-/commit/665f56dadf18aa40ca6341a80b3c31593924051f)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- Testes dirigidos da confirmação tardia e da submissão única: **4/4** cenários aprovados (desktop e Android).
- `npm run test:all`: **597 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 584 testes Playwright.
- O runtime isolado foi reiniciado sem Chromium; o navegador foi reinstalado pelo host autorizado e as validações posteriores passaram.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #407](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47035434962) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão ou concessão de administrador foi realizado.
- A entrega não amplia acesso nem muda o destinatário: preserva somente o rascunho da conversa atualmente selecionada.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico. Gateway sandbox e credenciais de teste, definição do provedor, proprietário administrador verificado, revisão jurídica e homologação hospedada com contas confirmadas continuam externos a esta rodada. Sem liberação imediata desses itens, a homologação integral no prazo é inviável; esta correção melhora a continuidade do fluxo principal, mas não substitui as integrações pendentes.

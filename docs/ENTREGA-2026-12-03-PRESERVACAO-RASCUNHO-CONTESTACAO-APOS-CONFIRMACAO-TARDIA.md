# Entrega: preservação do rascunho de contestação após confirmação tardia

## Resultado funcional

Quando uma contestação termina de ser registrada depois que a parte já abriu outro serviço, a confirmação tardia não apaga a categoria nem o relato digitados na conversa atual. A contestação confirmada continua vinculada somente ao serviço em que o envio começou.

Commit funcional: [`58ef82a56852db884612c56ba807c03010b43c51`](https://github.com/arlenramires/Servi-o-Certo-/commit/58ef82a56852db884612c56ba807c03010b43c51)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- Testes dirigidos da confirmação tardia e da submissão única: **4/4** cenários aprovados (desktop e Android).
- `npm run test:all`: **601 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 588 testes Playwright.
- O runtime isolado foi reiniciado sem Chromium; o navegador foi reinstalado pelo host autorizado e as validações posteriores passaram.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #411](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47044761067) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, decisão administrativa, aprovação de documento/profissão ou concessão de administrador foi realizado.
- A entrega não amplia acesso nem muda o destinatário: preserva somente o rascunho da conversa atualmente selecionada.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Dependência externa e risco de prazo

A análise administrativa das contestações continua bloqueada até o provisionamento seguro de um proprietário administrador verificado e a definição do armazenamento privado das provas. A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico: gateway sandbox e credenciais, revisão jurídica e homologação hospedada com contas confirmadas também seguem externos a esta rodada. Sem liberação imediata desses itens, a homologação integral no prazo é inviável; esta correção melhora a continuidade do fluxo, mas não substitui as integrações pendentes.

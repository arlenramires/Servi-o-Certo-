# Entrega: preservação do rascunho de avaliação após confirmação tardia

## Resultado funcional

Quando uma avaliação imutável termina de ser registrada depois que o cliente já abriu outro serviço concluído, a confirmação tardia não apaga a nota nem o comentário digitados na conversa atual. A avaliação confirmada continua vinculada somente ao serviço em que o envio começou.

Commit funcional: [`c4f66aaede77ceb6c61b3d343d4ec2cd6705f358`](https://github.com/arlenramires/Servi-o-Certo-/commit/c4f66aaede77ceb6c61b3d343d4ec2cd6705f358)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira tentativa dirigida não iniciou testes porque a revisão exigida do Chromium não estava no runtime; o navegador foi reinstalado pelo host autorizado e a falha de ambiente foi resolvida.
- Testes dirigidos repetidos após a correção do runtime: **4/4** cenários aprovados (desktop e Android), incluindo submissão única.
- `npm run test:all`: **607 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 594 testes Playwright.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #417](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47072799974) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, decisão administrativa, aprovação de documento/profissão ou concessão de administrador foi realizado.
- A avaliação permanece imutável e ligada ao serviço de origem; a entrega apenas impede atualização visual fora de contexto e preserva o rascunho atual.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Dependência externa e risco de prazo

A homologação real de conclusão e avaliações ainda depende de contas confirmadas no ambiente conectado. A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico: gateway sandbox e credenciais, proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada também seguem externos a esta rodada. Sem liberação imediata desses itens, a homologação integral no prazo é inviável; esta correção protege a continuidade do fluxo, mas não substitui as integrações pendentes.

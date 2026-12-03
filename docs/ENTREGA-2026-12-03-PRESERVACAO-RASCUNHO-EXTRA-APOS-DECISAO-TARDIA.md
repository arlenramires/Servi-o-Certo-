# Entrega: preservação do rascunho após decisão tardia de serviço extra

## Resultado funcional

Quando uma decisão de serviço extra termina depois que o cliente já abriu outra conversa, a confirmação tardia não apaga a mensagem digitada no serviço atual. A decisão confirmada continua vinculada somente ao extra do serviço de origem e permanece sem cobrança automática.

Commit funcional: [`467b0ca5d52ef20ea692de3d2f4a6bea005ea3d5`](https://github.com/arlenramires/Servi-o-Certo-/commit/467b0ca5d52ef20ea692de3d2f4a6bea005ea3d5)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A verificação preventiva encontrou o Chromium ausente no runtime; a revisão exigida foi reinstalada pelo host autorizado antes de iniciar os testes.
- Testes dirigidos: **4/4** cenários aprovados (desktop e Android), incluindo decisão única.
- `npm run test:all`: **611 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 598 testes Playwright.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #421](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47115449304) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, decisão administrativa, aprovação de documento/profissão ou concessão de administrador foi realizado.
- O aceite do extra permanece uma decisão registrada sem cobrança automática; a entrega apenas impede atualização visual fora de contexto e preserva o rascunho atual.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Dependência externa e risco de prazo

A integração financeira de serviços extras continua bloqueada até a definição do gateway e a liberação de credenciais sandbox por meio seguro. A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico: proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também seguem externos a esta rodada. Sem liberação imediata desses itens, a homologação integral no prazo é inviável; esta correção protege a continuidade do fluxo, mas não substitui as integrações pendentes.

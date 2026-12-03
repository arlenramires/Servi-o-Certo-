# Entrega: preservação do próximo pedido após confirmação tardia

## Resultado funcional

Quando a criação de um pedido termina depois que o cliente já começou a preencher o próximo, a confirmação tardia registra somente os dados capturados no pedido de origem. Profissão, descrição, cidade, estado, horário e urgência do novo rascunho permanecem intactos; a proteção também evita atualizar uma conta ou sessão que tenha mudado durante a espera.

Commit funcional: [`0faef285c8d523c7750cc7acfb16af15f37f5a9d`](https://github.com/arlenramires/Servi-o-Certo-/commit/0faef285c8d523c7750cc7acfb16af15f37f5a9d)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O Chromium não estava presente no runtime desta rodada; a revisão exigida foi reinstalada pelo host autorizado e a validação foi executada no ambiente isolado.
- Testes dirigidos: **4/4** cenários aprovados em desktop e Android, cobrindo a preservação do próximo pedido e o bloqueio de envio duplicado.
- `npm run test:all`: **617 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 604 testes Playwright.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #427](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47179022252) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, decisão administrativa, aprovação de documento/profissão ou concessão de administrador foi realizado.
- A entrega apenas protege o estado concorrente do formulário; não cria pagamentos nem altera regras de elegibilidade.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Dependência externa e risco de prazo

A confirmação financeira dos demais fluxos continua bloqueada até a definição do gateway e a liberação de credenciais sandbox por meio seguro. A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico: proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também seguem externos a esta rodada. Sem liberação imediata desses itens, a homologação integral no prazo é inviável; esta correção protege o fluxo principal, mas não substitui as integrações pendentes.

# Entrega: isolamento da confirmação de disponibilidade após fim da sessão

## Resultado funcional

A alteração de disponibilidade agora captura a conta e a geração de sessão de origem. Se o prestador encerrar ou trocar a sessão enquanto a resposta está pendente, a confirmação tardia não tenta atualizar um perfil já encerrado, não dispara uma atualização privada para a nova sessão e não substitui a mensagem de logout por erro.

Commit funcional: [`996f115a494b49bc2b2ab757243f8a662909e4f5`](https://github.com/arlenramires/Servi-o-Certo-/commit/996f115a494b49bc2b2ab757243f8a662909e4f5)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira execução dirigida identificou novamente a ausência do Chromium no runtime; a revisão exigida foi reinstalada pelo host autorizado e os testes foram repetidos no ambiente isolado.
- Testes dirigidos após a correção do runtime: **4/4** cenários aprovados em desktop e Android, cobrindo o fim de sessão durante a alteração e o bloqueio de ação duplicada.
- `npm run test:all`: **623 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 610 testes Playwright.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #433](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47209788673) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma disponibilidade foi alterada no Supabase conectado ou no banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- A entrega protege somente a confirmação visual concorrente; as políticas de autorização continuam a cargo do backend.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Dependência externa e risco de prazo

A confirmação financeira dos demais fluxos continua bloqueada até a definição do gateway e a liberação de credenciais sandbox por meio seguro. A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico: proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também seguem externos. Sem liberação imediata desses itens, a homologação integral no prazo é inviável; esta correção protege a sessão, mas não substitui as integrações pendentes.

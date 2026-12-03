# Entrega: preservação da próxima candidatura após confirmação tardia

## Resultado funcional

Quando o envio de uma candidatura de prestador termina depois que o cliente já começou a preencher a próxima, a confirmação tardia registra somente a profissão e a experiência capturadas na candidatura de origem. A nova profissão e a nova experiência permanecem intactas, e uma troca de conta ou sessão durante a espera impede a atualização tardia da interface.

Commit funcional: [`9ab3a16affbaf6a41f738794aca5468aa2aa49f8`](https://github.com/arlenramires/Servi-o-Certo-/commit/9ab3a16affbaf6a41f738794aca5468aa2aa49f8)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira execução dirigida identificou novamente a ausência do Chromium no runtime; a revisão exigida foi reinstalada pelo host autorizado e os testes foram repetidos no ambiente isolado.
- Testes dirigidos após a correção do runtime: **4/4** cenários aprovados em desktop e Android, cobrindo a preservação da próxima candidatura e o bloqueio de envio duplicado.
- `npm run test:all`: **619 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 606 testes Playwright.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #429](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47190058220) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- A candidatura permanece pendente de análise manual; esta entrega não concede papel ou acesso de prestador.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Dependência externa e risco de prazo

A confirmação financeira dos demais fluxos continua bloqueada até a definição do gateway e a liberação de credenciais sandbox por meio seguro. A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico: proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também seguem externos a esta rodada. Sem liberação imediata desses itens, a homologação integral no prazo é inviável; esta correção protege o cadastro de prestador, mas não substitui as integrações pendentes.

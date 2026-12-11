# Entrega: isolamento da reconciliação tardia de candidatura

## Resultado funcional

A consulta usada para reconciliar um envio incerto de candidatura agora revalida a conta e a geração de sessão antes de atualizar a lista privada ou apresentar uma falha. Se a consulta terminar depois do logout, tanto o resultado confirmado quanto o erro tardio são descartados na interface: a área pública permanece aberta, os dados privados não reaparecem e a mensagem `Sessão encerrada.` não é substituída. Na sessão válida, a reconciliação continua confirmando a candidatura sem repetir o envio.

Commit funcional: [`be8b164cc96fd61d31a63964f0bd5020e23e8464`](https://github.com/arlenramires/Servi-o-Certo-/commit/be8b164cc96fd61d31a63964f0bd5020e23e8464)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira execução dirigida não iniciou os cenários porque o Chromium não estava presente no runtime. O CDN primário retornou 403; o espelho autorizado da Microsoft instalou Chromium, headless shell e FFmpeg. A validação dirigida foi repetida integralmente após a recuperação.
- Testes dirigidos válidos: **8/8** aprovados em desktop e viewport Android, cobrindo reconciliação normal, envio único, confirmação tardia e falha tardia depois do logout.
- `npm run test:all`: **687 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 674 testes Playwright.
- As regressões confirmaram que uma candidatura já persistida pode permanecer no ambiente controlado sem repopular dados privados ou alterar `Sessão encerrada.` após o logout.
- O [CI #484](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48812525099) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **11/12/2026 11:20 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **11/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege o fluxo de candidatura, mas não substitui essas integrações e decisões.

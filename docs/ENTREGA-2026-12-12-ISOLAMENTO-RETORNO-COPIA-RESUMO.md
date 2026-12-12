# Entrega: isolamento do retorno tardio da cópia de resumo

## Resultado funcional

A cópia do resumo seguro de um serviço agora mantém o retorno assíncrono vinculado à conta e à geração que iniciaram a ação. Se a área de transferência terminar com sucesso ou falhar depois do logout, o retorno tardio é descartado: a área pública permanece aberta, o conteúdo privado continua oculto e a mensagem de sessão encerrada não é substituída. Na sessão ativa, a cópia e sua confirmação continuam funcionando normalmente, sem incluir a descrição privada ou dados dos participantes.

Commit funcional: [`ce73b3ed9a4f863c443022f04f6f2c21629b3517`](https://github.com/arlenramires/Servi-o-Certo-/commit/ce73b3ed9a4f863c443022f04f6f2c21629b3517)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira tentativa dirigida não executou os testes porque o cache horário não continha o Chromium; essa tentativa não foi contada como aprovação. O CDN primário retornou 403 e o espelho autorizado da Microsoft instalou Chromium, headless shell e FFmpeg, resolvendo o problema de runtime.
- Testes dirigidos repetidos após a correção do runtime: **6/6** aprovados em desktop e viewport Android, cobrindo a cópia normal e retornos tardios de sucesso e falha depois do logout.
- `npm run test:all`: **713 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 700 testes Playwright.
- As regressões atrasaram a resolução e a rejeição de `navigator.clipboard.writeText`, encerraram a sessão e confirmaram que nenhum retorno posterior substituiu `Sessão encerrada.` nem reabriu a área privada. O resumo copiado manteve o código e os dados operacionais seguros, sem descrição privada.
- O [CI #498](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48967961713) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **12/12/2026 07:18 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **12/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege uma ação do fluxo autenticado, mas não substitui essas integrações e decisões.

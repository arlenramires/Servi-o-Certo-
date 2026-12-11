# Entrega: isolamento do retorno tardio de link protegido

## Resultado funcional

O retorno de um link autenticado para a lista completa de serviços agora exige que a conta e a geração da sessão continuem sendo as mesmas que iniciaram a consulta. Se o participante encerrar a sessão enquanto a lista está sendo carregada, uma confirmação ou falha tardia não substitui a tela pública nem a mensagem de sessão encerrada. O link é retirado da URL no momento da ação, mas nenhuma resposta privada tardia reabre ou altera a área autenticada.

Commit funcional: [`b31fb84acc4039f35d0761e84d9458d715ec882d`](https://github.com/arlenramires/Servi-o-Certo-/commit/b31fb84acc4039f35d0761e84d9458d715ec882d)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O Chromium havia sido removido do runtime; a primeira execução dirigida foi interrompida antes dos cenários. O CDN primário retornou 403 e o espelho autorizado da Microsoft reinstalou Chromium, headless shell e FFmpeg; os testes foram repetidos desde o início.
- Testes dirigidos após a recuperação: **8/8** aprovados em desktop e viewport Android, cobrindo retornos válidos para a lista e sucesso/falha tardios depois do logout.
- `npm run test:all`: **675 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 662 testes Playwright.
- As regressões confirmaram que a consulta pode terminar sem reabrir conteúdo privado e sem substituir `Sessão encerrada.` após o logout.
- O [CI #476](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48743594425) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **11/12/2026 04:21 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **11/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega reduz um risco de concorrência na navegação autenticada, mas não substitui essas integrações e decisões.

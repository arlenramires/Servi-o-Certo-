# Entrega: isolamento da falha tardia na criação do pedido

## Resultado funcional

A criação de um pedido agora mantém conta e geração de sessão vinculadas durante o envio e a recarga da lista. Se o envio falhar depois do logout, a falha tardia é descartada e não substitui a tela pública nem a mensagem `Sessão encerrada.`. Confirmações válidas também revalidam o mesmo contexto antes de limpar o formulário, recarregar serviços ou apresentar sucesso. Enquanto a sessão de origem continua ativa, erros do envio permanecem visíveis normalmente.

Commit funcional: [`ebeaca9b629a5258eb71c89845a80b82ff6ed2cc`](https://github.com/arlenramires/Servi-o-Certo-/commit/ebeaca9b629a5258eb71c89845a80b82ff6ed2cc)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira execução dirigida não iniciou os cenários porque o Chromium não estava presente no runtime. O CDN primário retornou 403 e uma tentativa do headless shell sofreu `ECONNRESET`; o espelho autorizado da Microsoft instalou Chromium, headless shell e FFmpeg. Todos os testes foram repetidos desde o início após a recuperação.
- Testes dirigidos após a recuperação: **6/6** aprovados em desktop e viewport Android, cobrindo envio único, confirmação válida sem apagar o próximo rascunho e falha tardia depois do logout.
- `npm run test:all`: **681 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 668 testes Playwright.
- A regressão confirmou que a falha tardia não cria pedido no ambiente controlado, não reabre conteúdo privado e não substitui `Sessão encerrada.`.
- O [CI #480](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48762554122) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **11/12/2026 06:23 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma consulta ou alteração foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **11/12/2026**, é inviável declarar conclusão integral enquanto pagamentos dependerem da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega protege o início do fluxo principal autenticado, mas não substitui essas integrações e decisões.

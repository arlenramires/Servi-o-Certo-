# Entrega: isolamento da falha de proposta de acordo após fim da sessão

## Resultado funcional

O envio da proposta de acordo agora captura a conta, a geração de sessão e o serviço que iniciaram a operação. Se o prestador encerrar ou trocar a sessão enquanto a gravação está pendente, uma falha tardia não substitui a tela pública nem a mensagem `Sessão encerrada.`. Em uma sessão ainda válida, a recarga e a confirmação da nova versão também exigem que conta, geração e serviço continuem iguais antes e depois da recarga.

Commit funcional: [`688d33d52c23dda97895c18129b1f241f0371fc3`](https://github.com/arlenramires/Servi-o-Certo-/commit/688d33d52c23dda97895c18129b1f241f0371fc3)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A primeira tentativa dirigida não executou os cenários porque a manutenção do runtime havia removido o Chromium. O CDN primário retornou 403; o espelho autorizado da Microsoft concluiu a reinstalação no ambiente isolado.
- Testes dirigidos após a recuperação do runtime: **4/4** aprovados em desktop e viewport Android, cobrindo envio único e falha tardia após logout.
- `npm run test:all`: **651 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 638 testes Playwright.
- O teste de regressão confirmou uma única chamada de proposta, nenhum acordo criado após a falha e preservação de `Sessão encerrada.` com a área privada oculta.
- O [CI #462](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48591732068) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.
- Horário local da validação funcional: **10/12/2026 12:25 (America/Boa_Vista)**.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma proposta foi enviada ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- A entrega protege a interface após o fim da sessão; autorização e persistência dos acordos continuam a cargo do backend.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependências externas e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida. Em **10/12/2026**, é inviável declarar conclusão integral enquanto a confirmação financeira depender da definição do gateway e de credenciais sandbox fornecidas por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem pendências externas. Esta entrega reduz um risco de sessão no fluxo de acordos, mas não substitui essas integrações e decisões.

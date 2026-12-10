# Entrega: isolamento da confirmação de orçamento após fim da sessão

## Resultado funcional

O envio de orçamento agora captura a conta e a geração de sessão que iniciaram a operação. Se o prestador encerrar ou trocar a sessão enquanto a gravação está pendente, o orçamento iniciado pode ser persistido no serviço correto, mas a confirmação tardia não reabre a conversa, não consulta conteúdo privado nem substitui a tela pública ou a mensagem de sessão encerrada. Na sessão válida, a limpeza do formulário, a recarga da conversa e a mensagem de confirmação exigem que conta, geração e serviço continuem iguais antes e depois da recarga.

Commit funcional: [`e409c8699ce918875c48329c093ffcc3e4da8f90`](https://github.com/arlenramires/Servi-o-Certo-/commit/e409c8699ce918875c48329c093ffcc3e4da8f90)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- A manutenção do runtime removeu o Chromium antes da primeira tentativa dirigida; o navegador foi reinstalado no ambiente isolado. O CDN primário retornou 403 e o espelho autorizado da Microsoft concluiu a instalação.
- Testes dirigidos após a recuperação do runtime: **6/6** cenários aprovados em desktop e Android, cobrindo envio único, troca de conversa e logout durante a confirmação pendente.
- `npm run test:all`: **649 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 636 testes Playwright.
- O teste de regressão confirmou uma única inserção no serviço de origem e nenhuma marcação de leitura ou consulta privada após o logout, preservando `Sessão encerrada.`.
- O [CI #460](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48578807650) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhum orçamento foi enviado ao Supabase conectado ou ao banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- A entrega protege a interface e as consultas após o fim da sessão; autorização e persistência do orçamento continuam a cargo do backend.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependência externa e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida e, em **10/12/2026**, permanece inviável declarar conclusão integral. A confirmação financeira segue bloqueada até a definição do gateway e a liberação de credenciais sandbox por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também continuam externos. Esta correção reduz um risco de sessão no fluxo de orçamento, mas não substitui essas integrações e decisões pendentes.

# Entrega: isolamento da falha de decisão do acordo após fim da sessão

## Resultado funcional

O aceite e a recusa de uma versão do acordo agora mantêm a identidade da conta e a geração da sessão durante toda a decisão e a recarga do painel. Se o usuário encerrar ou trocar a sessão enquanto a operação está pendente, uma falha tardia do backend não substitui a tela pública nem a mensagem de sessão encerrada. Uma confirmação bem-sucedida também precisa continuar na mesma conta, sessão e serviço antes e depois da recarga privada para mostrar seu resultado.

Commit funcional: [`091c0a29bdef695166d3f15cd89b4935ebfc818c`](https://github.com/arlenramires/Servi-o-Certo-/commit/091c0a29bdef695166d3f15cd89b4935ebfc818c)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O Chromium exigido pelo Playwright foi instalado no ambiente isolado; o CDN primário retornou 403 e o espelho autorizado da Microsoft concluiu a instalação.
- Testes dirigidos: **4/4** cenários aprovados em desktop e Android, cobrindo aceite único e falha tardia depois do logout.
- `npm run test:all`: **645 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 632 testes Playwright.
- O teste de regressão confirmou que a falha atrasada não cria uma decisão, não reabre a área privada e preserva a mensagem `Sessão encerrada.`.
- O [CI #455](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/48513348041) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma versão de acordo foi aceita ou recusada no Supabase conectado ou no banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- A entrega protege a interface contra resultados tardios; autorização, hash, versionamento e persistência imutável dos aceites continuam a cargo do backend.
- `main`, a versão pública, o catálogo com 82 profissões e a identidade azul e branca não foram alterados.

## Dependência externa e risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** não foi atingida e, em **10/12/2026**, permanece inviável declarar conclusão integral. A confirmação financeira segue bloqueada até a definição do gateway e a liberação de credenciais sandbox por meio seguro. Proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também continuam externos. Esta correção reduz um risco de sessão no fluxo de acordos, mas não substitui essas integrações e decisões pendentes.

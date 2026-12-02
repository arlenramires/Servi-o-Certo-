# Entrega: preservação da conversa após envio tardio

## Resultado funcional

Quando uma mensagem termina de ser enviada depois que a pessoa já abriu outro serviço, a confirmação tardia não reabre a conversa anterior nem apaga o rascunho atual. A mensagem continua vinculada somente ao serviço originalmente selecionado.

Commit funcional: [`f23334bfcb1952e6d0df471c07f922fc4e647b9b`](https://github.com/arlenramires/Servi-o-Certo-/commit/f23334bfcb1952e6d0df471c07f922fc4e647b9b)

Restauração íntegra da suíte: [`cb046b6973dbca52be6f3896334d3000f3cf43fc`](https://github.com/arlenramires/Servi-o-Certo-/commit/cb046b6973dbca52be6f3896334d3000f3cf43fc)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- Teste dirigido da confirmação tardia: **2/2** cenários aprovados (desktop e Android).
- `npm run test:all`: **593 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 580 testes Playwright.
- O navegador ausente no runtime isolado foi instalado pelo host autorizado antes da validação.
- O CI #402 falhou porque o transporte inicial truncou o arquivo de teste ao enviá-lo ao GitHub; o arquivo local e os testes locais permaneceram íntegros.
- O arquivo foi reconstruído em partes e o blob remoto foi conferido pelo mesmo hash Git (`4f63695ab4d07d7ca271f62ee81d753399cf3572`) do arquivo local.
- O [CI #403](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/46986983827) concluiu com sucesso: instalação, 13 testes Node/PostgreSQL, 580 testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão ou concessão de administrador foi realizado.
- A entrega não amplia acesso: apenas impede que uma resposta tardia troque a conversa privada atualmente selecionada.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Risco de prazo

A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico. Gateway sandbox e credenciais de teste, definição do provedor, proprietário administrador verificado, revisão jurídica e homologação hospedada com contas confirmadas continuam externos a esta rodada. Sem liberação imediata desses itens, a homologação integral no prazo é inviável; esta correção melhora a segurança do fluxo principal, mas não substitui as integrações pendentes.

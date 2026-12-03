# Entrega: preservação do rascunho de andamento após confirmação tardia

## Resultado funcional

Quando um andamento do serviço termina de ser registrado depois que o prestador já abriu outra conversa, a confirmação tardia não apaga o percentual nem o resumo digitados no serviço atual. A atualização confirmada continua vinculada somente ao serviço em que a ação começou. A verificação foi aplicada ao ponto comum das ações de execução, evitando que outras confirmações tardias desse fluxo recarreguem uma conversa diferente.

Commit funcional: [`ea2ddc92da390f9c17a0a01a9a489f05ec797d83`](https://github.com/arlenramires/Servi-o-Certo-/commit/ea2ddc92da390f9c17a0a01a9a489f05ec797d83)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- Testes dirigidos da confirmação tardia e da submissão única: **4/4** cenários aprovados (desktop e Android).
- `npm run test:all`: **605 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 592 testes Playwright.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #415](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47062410357) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, decisão administrativa, aprovação de documento/profissão ou concessão de administrador foi realizado.
- A ação confirmada continua no serviço de origem; a entrega apenas impede atualização visual fora de contexto e preserva o rascunho atual.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Dependência externa e risco de prazo

A homologação real da execução e conclusão ainda depende de contas confirmadas no ambiente conectado. A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico: gateway sandbox e credenciais, proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada também seguem externos a esta rodada. Sem liberação imediata desses itens, a homologação integral no prazo é inviável; esta correção protege a continuidade do fluxo, mas não substitui as integrações pendentes.

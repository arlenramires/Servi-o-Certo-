# Entrega: isolamento da confirmação de restauração após fim da sessão

## Resultado funcional

A restauração de uma oportunidade ocultada agora captura a conta e a geração de sessão de origem. Se o prestador encerrar ou trocar a sessão enquanto a resposta está pendente, a confirmação tardia não atualiza a lista privada, não substitui a tela pública e não mostra a mensagem da restauração na conta seguinte. A restauração confirmada no backend permanece válida para a conta de origem.

Commit funcional: [`09e178094682fce8407875e07a29cb2ab720910e`](https://github.com/arlenramires/Servi-o-Certo-/commit/09e178094682fce8407875e07a29cb2ab720910e)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- O runtime perdeu o Chromium Headless Shell entre as validações; a falha ambiental foi confirmada pela mensagem de executável ausente. O Chromium foi reinstalado no ambiente isolado pelo espelho autorizado da Microsoft após o CDN primário retornar 403, e toda a suíte foi repetida.
- Testes dirigidos: **4/4** cenários aprovados em desktop e Android, cobrindo a restauração normal e o fim de sessão durante a resposta pendente.
- `npm run test:all`: **629 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 616 testes Playwright.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #439](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47276260459) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma oportunidade foi restaurada no Supabase conectado ou no banco de produção; nenhuma migração foi aplicada.
- Nenhum deploy, pagamento, cobrança, aprovação de documento/profissão, decisão administrativa ou concessão de administrador foi realizado.
- A entrega protege somente a confirmação visual concorrente; a autorização da restauração continua a cargo do backend.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Dependência externa e risco de prazo

A confirmação financeira dos demais fluxos continua bloqueada até a definição do gateway e a liberação de credenciais sandbox por meio seguro. Na data-limite de **04/12/2026**, proprietário administrador verificado, armazenamento privado de provas, revisão jurídica e homologação hospedada com contas confirmadas também permanecem externos. Portanto, a conclusão e homologação integral de todas as funcionalidades no prazo é inviável no estado atual; esta correção protege a restauração concorrente, mas não substitui as integrações e decisões pendentes.

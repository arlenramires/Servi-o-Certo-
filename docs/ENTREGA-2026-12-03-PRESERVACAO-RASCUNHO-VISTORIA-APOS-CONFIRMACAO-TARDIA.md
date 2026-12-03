# Entrega: preservação do rascunho de vistoria após confirmação tardia

## Resultado funcional

Quando uma proposta de vistoria termina de ser enviada depois que o prestador já abriu outro serviço, a confirmação tardia não apaga finalidade, data nem valor digitados na conversa atual. A proposta confirmada continua vinculada somente ao serviço em que o envio começou.

Commit funcional: [`97b719a2f5b1bbce747a89c023b79e63c6c3e2dd`](https://github.com/arlenramires/Servi-o-Certo-/commit/97b719a2f5b1bbce747a89c023b79e63c6c3e2dd)

## Evidências

- `npm ci --ignore-scripts`: concluído com sucesso.
- Testes dirigidos da confirmação tardia e da submissão única: **4/4** cenários aprovados (desktop e Android).
- `npm run test:all`: **599 testes aprovados**, sendo 13 testes Node/PostgreSQL isolado e 586 testes Playwright.
- O runtime isolado foi reiniciado sem Chromium; o navegador foi reinstalado pelo host autorizado e as validações posteriores passaram.
- Os blobs publicados foram conferidos pelos mesmos hashes Git dos arquivos locais.
- O [CI #409](https://github.com/arlenramires/Servi-o-Certo-/actions/runs/47041513430) concluiu com sucesso: instalação, testes Node/PostgreSQL, testes Playwright e armazenamento das evidências.

## Limites e segurança

- A interface foi validada com API controlada; o SQL rodou somente no PostgreSQL isolado dos testes.
- Nenhuma migração foi aplicada ao Supabase conectado ou ao banco de produção.
- Nenhum deploy, pagamento, cobrança, confirmação de agendamento, aprovação de documento/profissão ou concessão de administrador foi realizado.
- A entrega não amplia acesso nem muda o destinatário: preserva somente o rascunho da conversa atualmente selecionada.
- `main`, a versão pública, as 82 profissões e a identidade azul e branca não foram alteradas.

## Dependência externa e risco de prazo

O pagamento e a confirmação da vistoria continuam bloqueados até a definição do provedor e a disponibilização segura das credenciais autorizadas do gateway sandbox. A meta de concluir e homologar todas as funcionalidades até **04/12/2026** permanece em risco crítico: proprietário administrador verificado, revisão jurídica e homologação hospedada com contas confirmadas também seguem externos a esta rodada. Sem liberação imediata desses itens, a homologação integral no prazo é inviável; esta correção melhora a continuidade do fluxo, mas não substitui as integrações pendentes.

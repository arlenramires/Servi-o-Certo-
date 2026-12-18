# Homologação sem custo adicional

## Objetivo

Continuar a validação do Serviço Certo sem contratar plano Supabase Pro, sem criar branches pagas no Supabase e sem alterar o banco hospedado de produção.

## Ambiente de validação

- Repositório e branch de desenvolvimento do GitHub.
- GitHub Actions para executar testes automatizados em runner hospedado pelo GitHub, conforme a franquia e os limites da conta.
- PostgreSQL em WASM (PGlite) para os testes SQL isolados já existentes.
- Chromium/Playwright para os testes de interface com API controlada.
- Dados sintéticos e descartáveis; nenhum dado real de usuário.

## Limites de segurança

- Não aplicar migrations no projeto Supabase hospedado enquanto o histórico de migrations do repositório e o histórico aplicado no banco não forem reconciliados.
- Não usar credenciais service_role no navegador, nos workflows ou em arquivos versionados.
- Não executar pagamentos, e-mails reais ou operações financeiras durante os testes automatizados.
- Não publicar a branch de homologação no GitHub Pages nem alterar a branch main.
- Não fazer upgrade de plano, contratar serviços ou gerar custos adicionais.

## Critérios para avançar

1. Executar `npm ci --ignore-scripts`, `npm test` e `npm run test:ui` no CI.
2. Corrigir falhas reproduzíveis no código e nos testes isolados.
3. Revisar migrations e comparar com o histórico do Supabase sem aplicar alterações no banco hospedado.
4. Homologar autenticação, confirmação/recuperação de e-mail e fluxos PF/PJ em ambiente controlado.
5. Manter pagamentos e repasses bloqueados até existir integração sandbox validada, regras comerciais definidas e testes de idempotência/reconciliação.
6. Só propor publicação após revisão de segurança, LGPD, contratos, operação e testes ponta a ponta.

## Estado desta etapa

Esta branch é uma alternativa gratuita à branch de desenvolvimento do Supabase. A criação da branch no GitHub não cria recursos ou cobranças no Supabase. A execução do CI depende dos limites e permissões da conta GitHub; o resultado do workflow será a evidência de validação desta etapa.

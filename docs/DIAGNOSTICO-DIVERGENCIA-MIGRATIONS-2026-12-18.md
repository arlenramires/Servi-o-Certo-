# Diagnóstico de divergência de migrations — 18/12/2026

## Evidência consultada

Comparação somente de metadados entre:
- arquivos em `supabase/migrations` na branch `desenvolvimento-login-supabase`;
- histórico retornado pelo projeto Supabase `dywhbsolprtusoqeyiow`.

Resultado:
- 30 arquivos de migration no repositório;
- 27 versões registradas no histórico remoto;
- somente 3 versões coincidem exatamente: `20261019055155`, `20261019060528` e `20261019062428`;
- 23 arquivos locais têm versão que não aparece no histórico remoto;
- 24 versões remotas não aparecem como prefixo de arquivo local.

## Interpretação correta

Isso é divergência de histórico, não prova isolada de que 24 alterações estejam ausentes no banco. Algumas migrations podem ter sido consolidadas, renomeadas ou substituídas por outras. Também não é seguro marcar migrations como aplicadas nem executá-las automaticamente.

## Próximas verificações obrigatórias

1. Comparar o schema real atual (tabelas, colunas, constraints, índices, funções, triggers, grants e RLS) com o snapshot versionado e com o estado esperado pelas migrations.
2. Mapear cada versão remota para o SQL local equivalente, se existir, registrando equivalência e diferenças.
3. Verificar se migrations locais posteriores dependem de objetos que não existem no schema remoto.
4. Produzir um plano de reconciliação revisável, com backup e rollback, antes de qualquer alteração no banco hospedado.
5. Não executar migrations no projeto remoto nem alterar a tabela de histórico até a revisão estar concluída.

## Proteção de produção

Nenhuma migration foi aplicada nesta análise. O projeto Supabase permaneceu ativo e sem alteração. A validação gratuita continua isolada no GitHub Actions/PGlite/Playwright.

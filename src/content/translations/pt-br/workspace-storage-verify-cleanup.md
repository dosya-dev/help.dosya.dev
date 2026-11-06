---
{
  "articleId": "hc-workspace-storage-verify-cleanup",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir o armazenamento após a limpeza",
  "summary": "Confirme que a exclusão definitiva liberou armazenamento no espaço de trabalho. Diferencie a lixeira da exclusão e confira os bytes após estabilizar versões e atividades simultâneas.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-verify-cleanup",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/api/src/lib/files/purge.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/files/prune-versions.ts, apps/web/src/pages/dashboard.tsx e apps/api/src/lib/upload/measured-quota.ts. Nenhum arquivo em produção foi excluído.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "conferir armazenamento do espaço de trabalho após limpeza",
    "controles de armazenamento do espaço de trabalho",
    "ajuda do dosya",
    "armazenamento na nuvem para equipes"
  ],
  "sourceRevision": 5,
  "sourceHash": "b517d8b947873c2755977a7a7b4c9e612a502cf18f0a749426800ac81a224986"
}
---
Mover um arquivo para a lixeira não reduz `storage_used_bytes`. A capacidade só volta quando o objeto armazenado e as versões que contam no uso são excluídos definitivamente. Essa operação é irreversível.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: uso inicial, armazenamento inalterado após mover à lixeira, exclusão definitiva irreversível e conferência dos bytes atualizados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Anote o uso inicial, exclua definitivamente só os itens da lixeira já revisados e confira os totais atualizados com os bytes excluídos e as mudanças simultâneas. <a class="workflow-map-full" href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-verify-cleanup-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Selecione só itens dispensáveis e anote o tamanho dos arquivos e das versões antes de agir.
- Pause envios, cópias, importações e criação de versões durante a medição, ou considere seus efeitos na conta.
- A exclusão definitiva não permite recuperar o arquivo, suas versões, contexto de compartilhamento, comentários nem histórico relacionado.

## Etapas

1. Abra a visualização de armazenamento do espaço de trabalho de destino e anote os bytes usados antes da limpeza.
2. Mova o item selecionado para a lixeira e confirme que o uso não diminui nessa etapa.
3. Revise a seleção da lixeira, incluindo pastas e cada arquivo ou versão armazenada que contêm.
4. Escolha a ação de excluir definitivamente ou esvaziar a lixeira e confirme o aviso de irreversibilidade.
5. Aguarde o fim da exclusão e da atualização do contador de armazenamento. Atualize as visualizações do espaço de trabalho e da conta.
6. Subtraia o novo valor do uso inicial e confira o resultado com os bytes excluídos e as mudanças simultâneas no armazenamento.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Referência para conferir o armazenamento após a limpeza: distribuição do armazenamento da dosya: capacidade usada e disponível do espaço de trabalho." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Referência para conferir o armazenamento após a limpeza: distribuição do armazenamento da dosya: capacidade usada e disponível do espaço de trabalho. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que libera capacidade

A lixeira preserva conteúdo para recuperação, por isso ele continua contando no uso. A exclusão definitiva remove os objetos armazenados, os registros de arquivo e as versões correspondentes. Depois, reduz o contador do espaço de trabalho sem deixá-lo negativo. A remoção de versões pela regra de retenção também pode liberar bytes por conta própria.

O total pode ser arredondado. A indicação de cota em cache da verificação prévia pode ficar até cerca de 60 segundos desatualizada. Use tamanhos exatos e um teste sem outras atividades para comparar com precisão.

## Resultado esperado

O contador de uso fica igual após mover à lixeira e só diminui com a exclusão definitiva. A diferença medida pode ser explicada pelas versões excluídas e por gravações simultâneas.

## Solução de problemas

**O uso não mudou.** Confirme que o item foi excluído definitivamente e não ficou na lixeira. Atualize após o intervalo do cache de cota.

**A redução é menor que o tamanho visível do arquivo.** Confira se restam versões ou conteúdo nas pastas e se houve novos envios.

**A redução é maior que o esperado.** A remoção de versões ou a limpeza feita por outro administrador pode ter ocorrido ao mesmo tempo. Use a data e hora das atividades e os registros exatos dos itens.

## Guias relacionados

- [Revise a alocação de armazenamento](/workspaces/storage-allocation)
- [Entenda o uso do armazenamento](/uploading/storage-usage)

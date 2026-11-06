---
{
  "articleId": "hc-trash-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mover um arquivo para Excluídos",
  "summary": "Mova um arquivo para Excluídos, inclua ou não o vídeo da Live Photo, entenda o impacto no armazenamento e confira o resultado reversível da exclusão inicial.",
  "category": "files",
  "articleSlug": "trash-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/api/src/lib/files/purge.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "arquivo na lixeira",
    "lixeira e restauração",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "4301b5e2052ab8754fd82d0bda889f9dea8edbfdddd2cabbe0e8d71a5780e52c"
}
---
A exclusão de um arquivo ativo é reversível: a linha sai da pasta comum e entra em **Excluídos**. Os bytes continuam ocupando armazenamento do espaço de trabalho até a exclusão permanente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-file-workflow-map-2026-10-14.webp" alt="Mapa do fluxo de trabalho nos temas claro e escuro: escolher Delete, conferir nome do arquivo e vídeo opcional da Live Photo, confirmar e abrir Deleted." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa mostra a primeira exclusão, reversível, e não a exclusão permanente posterior. <a class="workflow-map-full" href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-file-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Em **Arquivos**, localize o arquivo ativo desejado e confira o nome, a pasta e os detalhes. A função precisa de `delete_any_file` ou de `delete_own_files` se o membro enviou o item.
2. Abra o menu da linha ou do visualizador e escolha **Excluir**. A operação é recusada para arquivo bloqueado, arquivo em pasta que exige desbloqueio ou conteúdo de um backup bloqueado do WordPress.
3. Em **Excluir arquivo?**, confira o nome do arquivo. O dosya informa que o item vai para a lixeira e continua ocupando armazenamento até ser excluído permanentemente.
4. Para a imagem de uma Live Photo, decida se mantém **Excluir também [nome do vídeo]** marcado. O vídeo é um arquivo separado na nuvem, mesmo se a biblioteca mostrar o par junto.
5. Escolha **Excluir** uma vez e aguarde **Excluído — Exclusão concluída: [nome].** O botão de confirmação fica desativado durante a requisição para impedir que um segundo clique exclua permanentemente o item recém-enviado à lixeira.
6. Abra **Excluídos** e encontre a linha. A pasta original não deve mais listá-la. Restaurar e Excluir permanentemente passam a ser as ações disponíveis nesse estado de exclusão.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Visualização Deleted do dosya com aviso de que a lixeira ainda ocupa armazenamento e três itens excluídos na lista." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Deleted é o local de recuperação após uma exclusão comum de arquivo. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Não foi possível excluir.** A API pode informar `This file is locked and cannot be deleted`, `This file is inside a locked folder. Unlock the folder to delete it.` ou `You don't have permission to delete this file`. Resolva a restrição indicada em vez de confirmar repetidamente.

## Resultado esperado

O arquivo selecionado sai da pasta ativa, aparece em Excluídos e continua recuperável. O uso do armazenamento não diminui nessa etapa, pois os bytes do arquivo continuam armazenados após a exclusão reversível.

## Guias relacionados

- [Restaurar um arquivo de Excluídos](/files/restore-deleted)
- [Entender a exclusão permanente irreversível](/files/permanently-delete-files)

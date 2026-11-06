---
{
  "articleId": "hc-trash-verify-storage-release",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir o armazenamento após a exclusão permanente",
  "summary": "Confirme que a lixeira ainda usa cota, remova permanentemente um item conhecido e confira os bytes liberados após a atualização da cota, considerando o cache de 60 segundos.",
  "category": "files",
  "articleSlug": "trash-verify-storage-release",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/api/src/lib/files/purge.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "conferir liberação de armazenamento da lixeira",
    "retenção e limpeza de itens excluídos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "9902e4d11586814e0eae042456f9c9bc58e83534eec3de3c25b428293cdbcbc1"
}
---
Mover conteúdo para Excluídos não reduz `storage_used_bytes`. Só uma remoção permanente concluída elimina os bytes retidos do arquivo e reduz o uso contabilizado no espaço de trabalho.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" alt="Mapa de quatro passos adaptado ao tema: registrar o armazenamento, excluir um item conhecido permanentemente, aguardar a conclusão e conferir a cota liberada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A conferência do armazenamento começa antes da operação irreversível e considera os valores de cota em cache. <a class="workflow-map-full" href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Anote o valor de armazenamento do espaço de trabalho e o tamanho exato em bytes de um arquivo excluído descartável. O tamanho exibido de uma pasta pode somar muitos descendentes. Um único arquivo permite uma conferência mais clara.
2. Confirme se o item já está em **Excluídos**. O aviso informa: `Items in the trash still count against your storage. Delete them permanently to free up space.`
3. Escolha **Excluir permanentemente**, leia o aviso de que não pode ser desfeito e confirme. Não faça este teste na única cópia de conteúdo necessário.
4. Aguarde a mensagem de sucesso ou resultado parcial. Uma pasta grande pode retornar progresso aceito, mas incompleto. Todas as etapas precisam terminar para que todos os bytes dela sejam removidos.
5. Recarregue a exibição de armazenamento após a remoção permanente concluída. O servidor invalida a cota em cache do espaço de trabalho. Sem isso, os valores de cota em cache duram 60 segundos.
6. Compare o novo valor considerando outros envios, restaurações, mudanças de versão ou remoções permanentes simultâneas durante o teste. Use os bytes exatos do item quando o número arredondado da interface não mudar visivelmente.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Página de itens excluídos com aviso de que a lixeira conta no armazenamento e precisa ser excluída permanentemente para liberar espaço." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O aviso do produto informa a regra de cota testada nesta verificação. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**O armazenamento das versões conta.** A remoção permanente elimina o registro do arquivo e todos os objetos armazenados de suas versões. Por isso, o valor liberado pode superar o tamanho da versão atual mostrado na lista. Uma remoção de pasta com erro ou cancelada pode já ter liberado alguns bytes e deixar o restante na lixeira.

## Resultado esperado

Após a exclusão permanente terminar e os valores serem atualizados, o armazenamento contabilizado não inclui mais o arquivo removido e suas versões. Só mover para a lixeira não reduz o uso. Resultados parciais de pasta liberam apenas o que foi realmente removido.

## Guias relacionados

- [Conferir o que resta nos itens excluídos](/files/review-deleted-items)
- [Restaurar conteúdo em vez de liberar seu armazenamento](/files/restore-deleted)

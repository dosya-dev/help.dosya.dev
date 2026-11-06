---
{
  "articleId": "hc-trash-delete-selected-permanently",
  "locale": "pt-br",
  "revision": 1,
  "title": "Excluir itens de teste selecionados permanentemente",
  "summary": "Exclua permanentemente raízes selecionadas na lixeira. Entenda o progresso e o cancelamento de pastas, confira resultados parciais e confirme que não há recuperação.",
  "category": "files",
  "articleSlug": "trash-delete-selected-permanently",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/api/src/lib/files/purge.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "excluir seleção da lixeira permanentemente",
    "retenção e limpeza de itens excluídos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "e0080d47ac0b0a8ea8ceb3c83e30dd897288a539b29e9d71d8095dc60d3f1cb0"
}
---
**Excluir permanentemente** remove as raízes selecionadas na lixeira e seus bytes armazenados. É irreversível. Uma pasta grande pode ser esvaziada em várias requisições limitadas antes de seu registro desaparecer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" alt="Mapa de quatro passos adaptado ao tema: selecionar raízes na lixeira, ler o aviso de exclusão permanente, acompanhar a remoção e conferir resultados completos ou parciais." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa destaca a confirmação irreversível e a possibilidade de progresso parcial na pasta. <a class="workflow-map-full" href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Abra **Arquivos** e escolha **Excluídos**. Confirme se cada linha selecionada é um item excluído no nível principal. Descendentes incluídos na exclusão de uma pasta são tratados por meio dela.
2. Selecione os arquivos e pastas descartáveis. Compare as contagens separadas de arquivos e pastas na confirmação e observe a contagem de arquivos associados a Live Photo, se houver.
3. Escolha **Excluir permanentemente**. Leia `This cannot be undone.` Uma pasta selecionada também remove permanentemente tudo que ainda está dentro dela.
4. Confirme **Excluir permanentemente** uma vez. Arquivos individuais são removidos com simultaneidade limitada. A remoção de pastas pode mostrar `N files removed so far…` enquanto as etapas repetidas no servidor continuam.
5. Para parar uma exclusão permanente em lote demorada, use a ação de cancelar no diálogo de progresso. Requisições já em andamento ainda podem terminar, e uma pasta parcialmente esvaziada continua nos itens excluídos.
6. Leia a mensagem de resultado antes de selecionar outra coisa. Ela distingue itens concluídos, itens com erro, pastas com esvaziamento incompleto e arquivos já removidos antes de um erro ou cancelamento.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Tela Deleted com uma pasta de campanha encerrada, um arquivo compactado ZIP e uma imagem PNG de renderização abaixo do aviso de uso de armazenamento." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Os itens excluídos ficam visíveis e contam no armazenamento até esta remoção permanente terminar. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Recusas comuns.** Arquivos ou descendentes bloqueados, restrições de acesso a itens ocultos, falta de permissão para excluir, pasta excluída junto com outra ou membro com acesso restrito à pasta ou a uma subpasta podem impedir a remoção. No último caso, altere o acesso do membro à pasta antes de tentar de novo.

## Resultado esperado

Os registros de arquivos removidos permanentemente e as raízes de pastas totalmente esvaziadas saem dos itens excluídos e não podem ser restaurados. Se a remoção da raiz for cancelada, ficar incompleta ou for recusada, ela continua visível com o conteúdo restante para conferência.

## Guias relacionados

- [Conferir entradas nos itens excluídos](/files/review-deleted-items)
- [Restaurar um item excluído em vez de removê-lo](/files/restore-deleted)

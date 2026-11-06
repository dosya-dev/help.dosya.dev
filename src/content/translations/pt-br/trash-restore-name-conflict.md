---
{
  "articleId": "hc-trash-restore-name-conflict",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver um conflito de nomes ao restaurar",
  "summary": "Resolva recusas por conflito de nomes ao restaurar arquivos. Entenda a numeração automática da raiz de uma pasta e confira o destino sem substituir outro registro.",
  "category": "files",
  "articleSlug": "trash-restore-name-conflict",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/api/src/lib/files/purge.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação. Verificação pontual do código em 2026-10-23: confirmadas a verificação prévia de arquivos e a resposta alternativa à violação de unicidade em apps/api/src/pages/api/files/[id]/index.ts, a recusa transacional da subárvore e a nomeação da raiz em apps/api/src/pages/api/folders/[id]/index.ts, além dos testes de conflito de nomes na restauração. Corrigida a afirmação obsoleta de coexistência com o mesmo nome. Mantida a data de revisão original do artigo completo. Nenhuma ação em produção. Verificação pontual do código em 2026-10-23: confirmada a escolha de nome disponível para a raiz em apps/api/src/lib/folder-trash.ts, apps/api/src/lib/workspace-do/repo/folders.ts e folder-trash.unit.test.ts: a busca por sufixo começa em (2), não em (1). Corrigidos ambos os exemplos. Mantida a data de revisão original do artigo completo. Nenhuma ação em produção.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "conflito de nomes ao restaurar da lixeira",
    "retenção e limpeza de itens excluídos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "820fce3cfdc591cfccf171eea6a55fe5a5bff19d9d8e32016ed0f5a355a27190"
}
---
A restauração varia conforme o tipo de item. Ao restaurar um arquivo, a presença de um arquivo ativo de mesmo nome no destino causa a recusa `409 name_conflict`. Nenhum dos dois é substituído nem renomeado sem aviso. A raiz de uma pasta recebe um nome disponível, como `Photos (2)`, mas um arquivo em conflito dentro da subárvore a restaurar ainda pode impedir toda a restauração.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" alt="Mapa de quatro passos adaptado ao tema: identificar um arquivo ou pasta excluído, conferir o destino, restaurar e ler o nome resultante." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa distingue a renomeação automática de pastas do caminho de restauração de arquivos. <a class="workflow-map-full" href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-name-conflict-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Em **Excluídos**, determine se o alvo é um arquivo ou uma pasta. Compare datas, horas e detalhes antes de agir sobre um nome repetido.
2. Confira o destino original, se souber qual é. Se já houver ali uma pasta com o nome desejado, espere que a pasta restaurada receba o próximo nome numerado disponível.
3. Escolha **Restaurar** na linha individual. Você precisa da permissão aplicável de excluir os próprios arquivos ou qualquer arquivo, pois o endpoint de restauração reutiliza essas verificações da função.
4. Para uma pasta, leia o nome retornado na mensagem. O dosya usa esse nome final escolhido pelo servidor, em vez do nome desatualizado da linha na lixeira.
5. Se a restauração de arquivo informar que o nome já existe, deixe o arquivo excluído na lixeira e examine o registro ativo no destino. Só renomeie ou mova o arquivo ativo em conflito após conferir sua identidade. Depois, tente Restaurar de novo. A restauração de pasta também pode informar um conflito de nome de arquivo na subárvore. Essa recusa deixa a subárvore na lixeira.
6. Só renomeie ou mova um item restaurado após confirmar qual registro é qual. Nomes de arquivo aceitam até 255 caracteres. Nomes de pasta aceitam até 100 e precisam continuar como um único segmento de caminho.

**Outros impedimentos à restauração.** Um arquivo cuja pasta ainda está na lixeira gera o erro `This file's folder is in the trash - restore the folder first`. Uma pasta excluída como parte de outra precisa ser restaurada pela raiz dessa pasta superior na lixeira.

## Resultado esperado

A raiz de uma pasta pode voltar com um nome disponível, como `Name (2)`. Um conflito com arquivo ativo de mesmo nome é informado, sem criar nomes duplicados nem substituir bytes. Resolva o conflito com o registro ativo correto antes de tentar de novo e confira o destino final restaurado.

## Guias relacionados

- [Examinar itens excluídos antes de restaurar](/files/review-deleted-items)
- [Restaurar arquivos e pastas excluídos](/files/restore-deleted)

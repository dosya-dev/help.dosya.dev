---
{
  "articleId": "hc-folder-name-conflict",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver um conflito de nome de pasta",
  "summary": "Resolva conflitos de nomes ao criar, renomear, mover ou restaurar pastas, escolhendo um nome único e entendendo os sufixos automáticos de restauração do dosya.",
  "category": "files",
  "articleSlug": "folder-name-conflict",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com base em apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/[id]/rename.ts, apps/api/src/pages/api/folders/[id]/move.ts, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/migrations/0068_folders_unique_root.sql, apps/api/src/lib/repo/repo-d1/folders.ts, apps/api/src/lib/workspace-do/schema/002_tree.ts, apps/api/src/lib/workspace-do/repo/folders.ts, apps/api/src/lib/folder-trash.ts e seus testes de conflito. O comportamento em produção não foi testado nesta atualização da documentação.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "conflito de nome de pasta",
    "gerenciamento de pastas",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "c45809f9d106ba61be942a9ad5bace1ae20c453e3c3f4e1a59c44ecd682cdfbb"
}
---
O dosya permite uma pasta não excluída com cada nome dentro da mesma pasta superior. Criação, renomeação, movimentação e restauração tratam conflitos de formas diferentes. A solução depende da ação que gerou a mensagem.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" alt="Mapa de decisão para conflitos ao criar, renomear, mover pastas e restaurar itens de Deleted." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A criação reutiliza um caminho existente, a renomeação e a movimentação recusam conflitos, e a restauração escolhe um nome numerado disponível. <a class="workflow-map-full" href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Compare o caminho de navegação inteiro. Nomes iguais são permitidos em pastas superiores diferentes.
- Os nomes de pastas perdem os espaços nas pontas, têm limite de 100 caracteres e não podem ser `.` ou `..`, conter `/` ou `\`, nem incluir caracteres de controle.
- O campo de criação aceita caminhos de até 500 caracteres. Barras e barras invertidas dividem o caminho em segmentos de pastas, em vez de fazer parte do nome.
- O servidor usa a comparação `BINARY` do SQLite para nomes na mesma pasta, que diferencia maiúsculas de minúsculas. `Foo` e `foo` são nomes distintos. Confira também as maiúsculas ao identificar a pasta que causou o conflito.

## Passos

1. Identifique a ação e siga sua regra:
   - **Criar nova pasta:** inserir um caminho existente funciona e retorna a última pasta já existente do caminho. `created_count` pode ser zero. Nenhuma duplicata é criada.
   - **Renomear:** o dosya recusa a alteração com **A folder with this name already exists in this folder**.
   - **Mover para a pasta:** o dosya mantém a origem intacta e retorna **A folder with this name already exists in the target folder**.
   - **Restaurar:** o dosya usa automaticamente o nome original, depois `name (2)`, `name (3)`, até `name (99)`. Um conjunto excepcionalmente maior de conflitos recebe um sufixo com data e hora.
2. Se a renomeação ou a movimentação for recusada, abra a pasta superior de destino e decida qual pasta deve manter o nome desejado.
3. Renomeie uma das pastas com um nome único e significativo. Evite textos temporários separados por barras, pois a renomeação aceita só um segmento.
4. Repita a movimentação ou renomeação original e atualize a pasta superior.
5. Após restaurar, leia o nome usado na notificação **Restaurado** e use esse nome para localizar a árvore recuperada.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Seletor de destino do dosya com nomes de pastas antes de resolver um conflito na pasta superior de destino." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Confira o próprio destino antes de alterar nomes. Uma pasta de nome parecido em outro local não causa esse conflito. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A pasta superior contém um registro não excluído por nome. Uma renomeação ou movimentação recusada não muda nada. Reutilizar um caminho na criação preserva a pasta e seu conteúdo. A restauração mantém a subárvore recuperada intacta e dá apenas à raiz um nome livre na pasta superior.

## Solução de problemas

- **A criação informa que a pasta existe após uma requisição simultânea.** Uma rara disputa pode retornar **A folder named “…” already exists here**. Atualize. Se o caminho desejado existir, abra-o em vez de criar de novo.
- **O nome é recusado antes da verificação de conflitos.** Siga **O nome é obrigatório**, **Name too long (max 100)**, **O nome contém caracteres inválidos.** ou as mensagens equivalentes de criação de caminho que indicam o segmento inválido.
- **Mover ainda falha após renomear o destino.** Confirme que a origem não está sendo movida para dentro de si mesma nem de uma descendente e que o seletor atualizou a árvore de pastas.
- **A restauração usou a raiz do espaço de trabalho.** A pasta superior original continua excluída ou não existe mais. Restaure ou recrie essa pasta e mova a pasta recuperada para ela.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Mover e renomear arquivos](/files/move-and-rename)

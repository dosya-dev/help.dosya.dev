---
{
  "articleId": "hc-api-folder-operations",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie e mova pastas com a API REST",
  "summary": "Crie, renomeie e mova pastas pelos endpoints REST exatos e confira a pasta pai final, preservando nomes e evitando conflitos na árvore.",
  "category": "developers",
  "articleSlug": "api-folder-operations",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/[id]/rename.ts, apps/api/src/pages/api/folders/[id]/move.ts, apps/api/src/lib/entity-name.ts e apps/api/src/pages/api/folders/[id]/move.conflict.unit.test.ts. Status em produção: a sequência revisada de criar, renomear e mover aguarda verificação ao vivo.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "operações de pastas na API",
    "fluxos de trabalho de arquivos da API REST",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "57e7793c2962170f754cfe3e2f1bd12ff301a8f51d988d728a62add1dbbe8b67"
}
---
O dosya tem rotas separadas para criar, renomear e mover pastas. Mover também pode aplicar o nome final de forma atômica, evitando colisão intermediária no destino.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" alt="Quatro painéis: criar pasta de origem, renomear, mover e renomear atomicamente e confirmar o mesmo ID sob a pasta pai final." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: criar pasta de origem, renomear, mover e renomear atomicamente e confirmar o mesmo ID sob a pasta pai final. <a class="workflow-map-full" href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Permissões e nomes

Use uma credencial de API **Acesso total** com REST ativado. Criar exige a permissão de função `create_folders`. Renomear e mover exigem `rename_folders`. Verificar por listagem exige `access_files`. É possível fixar a chave em um espaço de trabalho, mas chaves com pasta de acesso restrito não funcionam por REST.

O caminho de criação pode ter 500 caracteres em vários segmentos. Nomes para renomear e mover têm um só segmento e até 100 caracteres.

## Etapas

1. Crie uma origem descartável com `POST /api/folders`. Guarde o ID da pasta final retornada e seu `parent_id` original.
2. Renomeie por `PUT /api/folders/:id/rename` usando `{ "name":"Quarterly archive" }` e exija `{ "ok":true,"name":"Quarterly archive" }`.
3. Selecione uma pasta de destino visível, fora da subárvore de origem e que ainda não contenha o nome final.
4. Mova com `PUT /api/folders/:id/move` e `{ "parent_id":"fld_destination","name":"Published archive" }`. Use null para mover à raiz do espaço de trabalho.
5. Confirme que a resposta informa o `name` final, incluindo a renomeação atômica opcional, não o nome antigo.
6. Liste os filhos diretos do destino e confira se o ID aparece uma vez e não consta mais na listagem da pasta pai antiga.

## Recusas a tratar

Usar a própria pasta como destino gera a resposta `Cannot move a folder into itself`. Usar uma descendente gera a resposta `Cannot move a folder into its own subfolder`. O dosya informa `Destination folder not found` se o destino estiver ausente ou oculto e `You don't have permission to move folders` se a função atual não permitir a operação.

Mover sem mudar nada retorna `Folder is already here`. Colisão de nome no destino retorna HTTP 409 com `A folder with this name already exists in the target folder`. Em árvores de backup bloqueadas, renomear ou mudar de local é recusado. Não troque automaticamente por outros nomes, a menos que quem faz a chamada aceite esse comportamento.

Efetivar a movimentação e renomeação muda a árvore compartilhada e invalida as listagens afetadas. Outra operação autorizada pode reverter a mudança, mas os clientes podem ver o novo caminho imediatamente.

## Resultado esperado

O mesmo ID mantém a identidade da pasta, a resposta informa o nome final e a listagem do destino mostra a nova relação com a pasta pai, sem duplicata na origem.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="Referência para criar e mover pastas com a API REST: seletor de permissões de chave de API do dosya com o acesso concedido a uma integração." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>Referência para criar e mover pastas com a API REST: seletor de permissões de chave de API do dosya com o acesso concedido a uma integração. <a href="/screenshots/api-key-permission-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Início rápido da API REST](/developers/rest-api-quickstart)
- [Escopos de chaves de API](/developers/api-key-scopes)

---
{
  "articleId": "hc-api-create-folder-verify-parent",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie uma pasta pela API e confira sua pasta pai",
  "summary": "Crie uma pasta pela API REST, interprete segmentos de caminho reutilizados e confira se a pasta retornada está diretamente sob a pasta pai desejada.",
  "category": "developers",
  "articleSlug": "api-create-folder-verify-parent",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/children.ts, apps/api/src/lib/listing/folder-children-core.ts e apps/api/src/pages/api/folders/index.create-gated.unit.test.ts. Status em produção: o fluxo reescrito de verificação da pasta pai ainda não foi conferido ao vivo.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "criar pasta pela API e conferir pasta pai",
    "proteções de alterações da API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebf9363cdb9bcaa1678d0fef6fcaee6f529478530841433f04c82f9c2b890b32"
}
---
A criação de pastas aceita um nome ou um caminho aninhado. A resposta distingue a pasta final que agora existe dos segmentos que esta requisição inseriu de fato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" alt="Quatro painéis: escolher ID da pasta pai, enviar nome único por POST, ler pasta final e created_count da resposta 201 e conferir o ID na resposta de filhos diretos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: escolher ID da pasta pai, enviar nome único por POST, ler pasta final e created_count da resposta 201 e conferir o ID na resposta de filhos diretos. <a class="workflow-map-full" href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Requisitos de acesso

Use uma chave **Acesso total** com a interface **API REST** para criar e depois ler com a mesma credencial. **Somente envio** pode chamar a rota de criação, mas não o GET de verificação. É possível fixar a chave no espaço de trabalho de destino. Adicionar uma pasta de acesso restrito desativa o uso por REST.

A função do membro precisa de `create_folders` para alterar e `access_files` para listar pastas filhas.

## Etapas

1. Escolha uma pasta pai visível e copie seu identificador `fld_…`, ou planeje omitir `parent_id` para criar na raiz do espaço de trabalho.
2. Escolha um nome de teste único, com um segmento e no máximo 100 caracteres, para o `created_count` esperado não ser ambíguo.
3. Envie `POST /api/folders` com `{ "workspace_id":"wks_…", "parent_id":"fld_…", "name":"API verification" }`.
4. Exija HTTP 201 e registre `folder.id`, `folder.parent_id`, `created_count` e o array `created_folders` da resposta.
5. Chame `GET /api/folders/children?workspace_id=wks_…&parent_id=fld_…`. Omita `parent_id` só se a pasta pai escolhida for a raiz do espaço de trabalho.
6. Encontre exatamente uma pasta retornada com ID igual a `folder.id`. Compare nome e pasta pai antes de manter a pasta de teste ou movê-la à lixeira.

## Comportamento do caminho

A rota de criação separa tanto `/` quanto `\`, então `Reports/2026/October` pode criar vários níveis em uma requisição. O caminho completo aceita até 500 caracteres e cada segmento até 100. Segmentos existentes são reutilizados: repetir com sucesso pode retornar `created_count:0`, e um caminho misto pode informar menos pastas criadas que segmentos.

O corpo da resposta 201 contém a pasta final em `folder:{id,name,parent_id,workspace_id}`. `created_folders` contém só linhas inseridas por essa requisição. Criar muda a árvore do espaço de trabalho imediatamente. Remover o teste depois é outra alteração.

## Resultado esperado

A pasta final retornada na resposta de criação aparece pelo ID como filha direta da pasta pai solicitada. Um teste com nome único de um segmento retorna `created_count:1` e uma entrada em `created_folders`.

## Solução de problemas

`workspace_id is required` ou `Folder name is required` indica corpo incompleto. Falhas de participação e função exibem `Not a member of this workspace` ou `You don't have permission to create folders`. Destinos ausentes e bloqueados retornam `Parent folder not found` ou resposta estruturada `folder_locked`. Uma disputa entre requisições pode causar 409 `A folder named "<part>" already exists here`. Liste a pasta pai antes de decidir repetir.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para criar pasta pela API e conferir a pasta pai: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para criar pasta pela API e conferir a pasta pai: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Use operações de pastas](/developers/api-folder-operations)
- [Início rápido da API REST](/developers/rest-api-quickstart)

---
{
  "articleId": "hc-api-list-folder-children",
  "locale": "pt-br",
  "revision": 1,
  "title": "Liste pastas filhas diretas com a API REST",
  "summary": "Liste só as pastas filhas diretas sob uma pasta pai, interprete cada linha e use o endpoint separado de listagem de arquivos quando também precisar de arquivos.",
  "category": "developers",
  "articleSlug": "api-list-folder-children",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/folders/children.ts, apps/api/src/lib/listing/folder-children-core.ts, apps/api/src/lib/repo/types.ts e apps/api/src/pages/api/folders/hidden-gate.routes.unit.test.ts. Status em produção: a saída de filhos diretos ao vivo ainda precisa ser conferida após esta mudança.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "listar pastas filhas na API",
    "fluxos de trabalho de leitura da API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "8cd12fb74f2196fc76a17287a4593b159205b7de9ffdbeabde5c9675ea3921cb"
}
---
O endpoint de pastas filhas retorna apenas diretórios. Use-o para carregar um nível da árvore sob demanda. Use a listagem de arquivos se também precisar de arquivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" alt="Quatro painéis: escolher pasta pai, requisitar filhos diretos, usar has_children para expandir e recorrer a GET files se precisar de linhas de arquivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: escolher pasta pai, requisitar filhos diretos, usar has_children para expandir e recorrer a GET files se precisar de linhas de arquivos. <a class="workflow-map-full" href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Contrato do endpoint

Chame `GET /api/folders/children?workspace_id=wks_…&parent_id=fld_…`. Omitir `parent_id` pede as pastas da raiz. A resposta é `{ok:true,folders:[…]}`, só com filhos diretos e sem paginação.

Cada linha fornece `id`, `name`, `parent_id`, `file_count` e `has_children`. As colunas internas de estado oculto são removidas antes da serialização.

## Etapas

1. Use uma chave **Somente leitura** ou **Acesso total** que permita REST, sem restrição a pasta e com função que tenha `access_files`.
2. Escolha um ID conhecido de pasta pai obtido de uma resposta confiável ou omita o parâmetro de propósito para a raiz do espaço de trabalho.
3. Envie a requisição de filhos com `workspace_id` e `parent_id` opcional. Exija HTTP 200 e `ok:true`.
4. Confirme que toda linha tem o `parent_id` solicitado. Use `has_children` para decidir se a interface deve oferecer expansão.
5. Trate `file_count` como metadados de linha de pasta. Não espere objetos de arquivo nem campo de continuação.
6. Se precisar de arquivos, chame `GET /api/files?workspace_id=wks_…&folder_id=fld_…` e confira os dados separados de `folders`, `files` e paginação.

## Acesso e privacidade

A ausência de `workspace_id` retorna `workspace_id is required`. A falta de participação gera a resposta `Not a member`. Uma pasta pai oculta para quem requisita retorna 404 `Folder not found`. Uma pasta pai fora da subárvore de acesso restrito do membro retorna `This folder is outside the folder you're confined to`.

Para um membro restrito a uma pasta, omitir `parent_id` define sua pasta de acesso restrito como raiz da listagem. É diferente da restrição de pasta da chave de API: uma credencial comum restrita a uma pasta é recusada por REST e precisa usar WebDAV ou S3.

O endpoint não retorna descendentes recursivamente. Chame de novo para um ID retornado cujo `has_children` seja avaliado como verdadeiro.

## Resultado esperado

O corpo contém só as pastas visíveis imediatamente abaixo da pasta pai escolhida. Busca de arquivos, paginação de arquivos e expansão de níveis seguintes usam requisições próprias explícitas.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para listar pastas filhas diretas: visão geral da API REST do dosya com links para obter chave de API e abrir a documentação dos SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral da API REST fornece os acessos às credenciais e aos SDKs usados antes de requisitar pastas filhas diretas. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Liste arquivos com a API](/developers/api-list-files)
- [Trate erros da API](/developers/api-errors-pagination)

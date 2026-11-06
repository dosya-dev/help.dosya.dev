---
{
  "articleId": "hc-api-list-files-pagination",
  "locale": "pt-br",
  "revision": 1,
  "title": "Percorra as páginas de arquivos da API REST",
  "summary": "Percorra páginas numéricas de arquivos REST da página 1 até total_pages, respeite o limite de 10–500 itens por página e evite processar duplicatas durante alterações.",
  "category": "developers",
  "articleSlug": "api-list-files-pagination",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/files/index.ts, apps/api/src/lib/paging.ts, apps/api/src/lib/listing/folder-listing-core.ts e src/pages/developer/api.astro. Status em produção: a paginação numérica ao vivo ainda não foi observada após esta reescrita.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "paginação da listagem de arquivos da API",
    "fluxos de trabalho de leitura da API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "722da09bba46cefd9876ca24d82b2c08bd50888cf0bf0f086459b594e6eaffbc"
}
---
A listagem de arquivos usa páginas numéricas por deslocamento. `GET /api/files` não fornece token de continuação, cursor nem valor de próxima página para salvar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" alt="Quatro painéis: fixar a consulta de listagem, ler metadados de paginação numérica, percorrer páginas até total_pages e conferir os IDs únicos dos arquivos após a execução." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: fixar a consulta de listagem, ler metadados de paginação numérica, percorrer páginas até total_pages e conferir os IDs únicos dos arquivos após a execução. <a class="workflow-map-full" href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Requisição e resposta

Chame `GET /api/files?workspace_id=wks_…&folder_id=fld_…&page=1&per_page=100`. Omita `folder_id` para a raiz do espaço de trabalho. `page` começa em 1 por padrão. `per_page` tem o valor padrão 100 e é limitado a 10–500. O número da página é limitado a 10.000.000, frações são arredondadas para baixo e valores malformados são substituídos por um padrão seguro.

A resposta contém `folders`, `files` paginado, `breadcrumbs`, `workspace_id` e `folder_id` resolvidos, `can_lock`, `can_hide`, `folder_view_only` e `pagination`.

## Etapas

1. Mantenha fixos o espaço de trabalho, a pasta, o filtro, a busca e a ordenação durante o percurso. Escolha um valor de `per_page` entre 10 e 500.
2. Faça a requisição com `page=1`, confirme `ok:true` e registre `pagination.page`, `per_page`, `total_files` e `total_pages`.
3. Processe cada elemento de `files` pelo `id` estável. Trate o array `folders` como contexto de diretório, não como parte da contagem da página de arquivos.
4. Incremente o número da página e repita a consulta idêntica até a página retornada ser igual a `pagination.total_pages`.
5. Elimine IDs de arquivos duplicados e evite envios, movimentações ou exclusões simultâneos quando a execução precisar representar uma exportação estável.
6. Confira o total de IDs únicos processados com o conjunto visível de resultados. Guarde qualquer falha de página 403, 404, 429 ou 503 para recuperação.

## Detalhes da paginação

`pagination.total_files` conta arquivos, não pastas. `total_pages` é pelo menos 1, mesmo sem resultados correspondentes. Como a paginação usa limite e deslocamento, alterações durante a execução podem mover linhas entre páginas. Eliminar duplicatas pelo ID evita processar o mesmo arquivo duas vezes, mas não recria uma cópia instantânea histórica.

O endpoint aceita ETags de resposta. Uma requisição condicional pode retornar HTTP 304 se a listagem serializada não mudou.

Use uma chave **Somente leitura** ou **Acesso total**, com REST ativado e uma função que tenha `access_files`. Somente envio é recusado com `This credential's scope is 'upload' and cannot perform GET /api/files`. Chaves restritas a uma pasta não podem usar esta rota REST.

## Resultado esperado

O cliente percorre as páginas de 1 a `total_pages`, processa cada ID de arquivo visível uma vez para a consulta escolhida e não espera um campo de continuação que a API não retorna.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para percorrer páginas de arquivos da API REST: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para percorrer páginas de arquivos da API REST: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Liste arquivos com a API](/developers/api-list-files)
- [Trate erros da API](/developers/api-errors-pagination)

---
{
  "articleId": "hc-api-get-file-metadata",
  "locale": "pt-br",
  "revision": 1,
  "title": "Busque metadados de um arquivo pelo identificador na API",
  "summary": "Busque um registro de arquivo pelo identificador, interprete os campos de metadados e valores nulos e diferencie respostas de ausência, conteúdo oculto, bloqueio e recusa.",
  "category": "developers",
  "articleSlug": "api-get-file-metadata",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/repo/types.ts, apps/api/src/pages/api/files/[id]/index.content-hash.unit.test.ts e apps/api/src/pages/api/files/[id]/index.folder-lock.unit.test.ts. Status em produção: a lista de campos atualizada ainda não foi revalidada com uma resposta ao vivo.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "buscar metadados de arquivo na API",
    "fluxos de trabalho de leitura da API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "32b5ec8a47882ca7033034815847aeef766bf5b6a097d87faa2dd905894358ae"
}
---
O endpoint de arquivo único retorna em um registro dados de identidade, armazenamento, local, versão e visibilidade, além de contagens de colaboração. Campos nulos são dados válidos, não necessariamente uma falha de consulta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" alt="Quatro painéis: obter um ID de arquivo confiável, chamar o endpoint de metadados, conferir identidade e bytes e tratar valores nulos, bloqueios, conteúdo oculto ou recusas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: obter um ID de arquivo confiável, chamar o endpoint de metadados, conferir identidade e bytes e tratar valores nulos, bloqueios, conteúdo oculto ou recusas. <a class="workflow-map-full" href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Requisitos de acesso

Chame `GET https://api.dosya.dev/api/files/:id` com uma chave **Somente leitura** ou **Acesso total** com uso permitido em **API REST**. A chave pode ser fixada em um espaço de trabalho, mas uma pasta de acesso restrito torna REST indisponível. A função atual do membro precisa incluir `access_files`.

## Etapas

1. Obtenha um ID `file_…` conhecido de uma listagem confiável, resposta de envio ou webhook. Guarde junto a ele o espaço de trabalho esperado.
2. Envie `GET /api/files/:id` com o cabeçalho Bearer e confirme que recebe JSON, em vez de usar um valor formatado para a interface.
3. Confira `file.id`, `workspace_id`, `folder_id` e `name` com o registro selecionado pela integração.
4. Compare `size_bytes`, `mime_type`, `extension`, `region`, `current_version`, `etag` e `content_hash` com a operação verificada.
5. Interprete `created_at` e `updated_at` como segundos Unix e aceite valores nulos, como `uploader_name` ou `content_hash`.
6. Registre os metadados necessários ao app, omita detalhes de visibilidade ou identidade dos registros públicos e trate 403/404 conforme o corpo exato.

## Campos do arquivo retornados

O corpo de sucesso é `{ok:true,file:{…}}`. O objeto do arquivo inclui `id`, `name`, `size_bytes`, `mime_type`, `extension`, `region`, `uploaded_by`, `uploader_name`, `created_at`, `updated_at`, `deleted_at`, `lock_mode`, `is_hidden`, `hidden_mode`, `current_version`, `workspace_id`, `folder_id`, `content_hash`, `etag`, `share_count` e `comment_count`.

`content_hash:null` é esperado quando o arquivo ainda não recebeu um hash verificado ou calculado sob demanda. A ausência do registro de quem enviou pode tornar `uploader_name` nulo enquanto `uploaded_by` continua presente.

## Resultado esperado

HTTP 200 retorna o mesmo ID de arquivo e espaço de trabalho esperados por quem faz a chamada, com tamanho em bytes e metadados de versão adequados a uma decisão de integridade ou sincronização.

## Solução de problemas

`Missing file ID` é um erro 400 de entrada da rota. `File not found` pode indicar ausência ou ocultação por privacidade/restrição a uma pasta. Um 403 pode citar participação, permissão de acesso à página de arquivos, restrição do membro a uma pasta, bloqueio completo de pasta, escopo da chave, protocolo ou espaço de trabalho fixado. Não responda a condições distintas com tentativas genéricas repetidas.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para buscar metadados de arquivo pelo identificador na API: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para buscar metadados de arquivo pelo identificador na API: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Liste arquivos com a API](/developers/api-list-files)
- [Trate erros da API](/developers/api-errors-pagination)

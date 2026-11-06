---
{
  "articleId": "hc-api-errors-pagination",
  "locale": "pt-br",
  "revision": 1,
  "title": "Trate erros e paginação da API REST",
  "summary": "Processe páginas numéricas sem pular arquivos, classifique falhas da API do dosya pelo status e corpo e repita apenas operações que possam ser repetidas com segurança.",
  "category": "developers",
  "articleSlug": "api-errors-pagination",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/middleware.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/paging.ts e src/pages/developer/api.astro. Status em produção: o fluxo reescrito de erros e paginação ainda não foi comparado com respostas ao vivo.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "erros e paginação da API",
    "fluxos de trabalho de arquivos da API REST",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "1fb18880cb47b46482b7657bc5d8b4260b6a916e90af7443f899ea4d2edab84b"
}
---
Um cliente confiável diferencia o estado da paginação, as falhas de autenticação, as recusas de autorização, os conflitos e os limites temporários. O dosya não usa token de continuação para listas de arquivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" alt="Quatro painéis: pedir página 1, avançar por total_pages, classificar erro com cabeçalhos e conferir IDs únicos dos arquivos após novas tentativas seguras." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: pedir página 1, avançar por total_pages, classificar erro com cabeçalhos e conferir IDs únicos dos arquivos após novas tentativas seguras. <a class="workflow-map-full" href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Modelo de resposta

O JSON de sucesso normalmente inclui `ok:true`. Falhas normalmente usam `{ "ok":false, "error":"…" }`. Erros estruturados, como `folder_locked`, podem adicionar campos. Guarde o status HTTP e o corpo completo do erro em registros sem dados sensíveis.

`GET /api/files` usa `page` e `per_page`. O objeto `pagination` da resposta fornece `page`, `per_page`, `total_files` e `total_pages`.

## Etapas

1. Peça a página 1 com o espaço de trabalho, a pasta, o filtro, a ordenação e `per_page` fixos. Mantenha esses valores de consulta durante a execução.
2. Processe cada arquivo por `id`, salve a página numérica atual e leia `pagination.total_pages` da mesma resposta.
3. Incremente `page` até a página processada ser igual a `total_pages`. Não procure cursor, continuação nem campo `next_page`.
4. Se a resposta não for de sucesso, registre o status, `error`, `Retry-After` e os cabeçalhos de limite de requisições sem guardar a chave Bearer.
5. Após respostas 429 e 503 que aceitem nova tentativa, repita a requisição respeitando `Retry-After`. Repita requisições GET, HEAD ou tentativas documentadas de envio de uma parte em um envio em várias partes. Inspecione o estado antes de repetir uma alteração.
6. Confira os IDs de arquivos processados ao final. Mantenha falhas não resolvidas visíveis em vez de marcar toda a página como concluída.

## Regras de status e espera

401 `Invalid or expired API key` exige investigar a credencial ou a validade. Já uma falha temporária na consulta de autenticação retorna 503 `Service temporarily unavailable` com `Retry-After: 5`. Um 403 pode vir de escopo, protocolo, espaço de trabalho fixado, função, bloqueio ou outra regra de acesso. Um 404 pode ocultar de propósito um recurso oculto ou restrito a uma pasta. Um 409 informa conflito de estado. O corpo de 429 diz `Too many requests`.

A maioria das respostas da API expõe `X-RateLimit-Limit`, `X-RateLimit-Remaining` e `X-RateLimit-Reset`. Consultas periódicas autenticadas à lista de arquivos têm limite de 600 por minuto por usuário e ainda passam pelo controle de 600 por 60 segundos por IP. O tráfego REST geral e o início de envio têm limite de 300 por minuto por usuário. Um limite inferior do plano ou da chave pode ser atingido antes.

Como a paginação usa deslocamento, inserções e exclusões durante o percurso podem mudar páginas posteriores. Pause alterações simultâneas para uma exportação estável e elimine duplicatas pelo ID do arquivo se não for possível pausar.

## Resultado esperado

Cada página numérica é tratada no máximo uma vez na execução, e cada ID de arquivo é conferido. Nas respostas que aceitam nova tentativa, o cliente aguarda o prazo do servidor. Recusas permanentes ficam visíveis para resolução.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="Referência para tratar erros e paginação da API REST: seletor de permissões de chave de API do dosya com o acesso concedido a uma integração." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>Referência para tratar erros e paginação da API REST: seletor de permissões de chave de API do dosya com o acesso concedido a uma integração. <a href="/screenshots/api-key-permission-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Início rápido da API REST](/developers/rest-api-quickstart)
- [Escopos de chaves de API](/developers/api-key-scopes)

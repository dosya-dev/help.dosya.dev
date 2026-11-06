---
{
  "articleId": "hc-s3-list-prefixes",
  "locale": "pt-br",
  "revision": 1,
  "title": "Listar pastas e prefixos por S3",
  "summary": "Liste um espaço de trabalho do dosya por prefixo e barra delimitadora. Percorra todas as páginas de 1.000 chaves e distinga objetos de arquivo de prefixos comuns de pasta.",
  "category": "integrations",
  "articleSlug": "s3-list-prefixes",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local de “Listar pastas e prefixos por S3” conforme a implementação lançada em 2026-10-14: `apps/api/src/lib/s3/operations/list-buckets.ts`, `apps/api/src/lib/s3/operations/list-objects.ts`, `apps/api/src/pages/s3/[...path].ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 listar prefixos",
    "operações de cliente compatível com S3",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "15d9bc46f354a22e3e8cea0fa790f6b8600c7f3b6884266d307bdefec36a46b4"
}
---
O dosya associa cada espaço de trabalho a um bucket S3 com o ID do espaço como nome. Nomes de arquivos e pastas viram chaves. Uma barra delimitadora retorna arquivos do nível atual como objetos e pastas desse nível como `CommonPrefixes`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para listar pastas e prefixos por S3: use o ID exato do espaço de trabalho como bucket, não o nome exibido. Liste com barra delimitadora e limite por página, peça no máximo 1.000 chaves. Restrinja a um prefixo filho com maiúsculas e minúsculas exatas e barra final. Siga os tokens de continuação página a página, pare quando IsTruncated for false." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como listar pastas e prefixos por S3: de “Use o ID exato do espaço de trabalho como bucket, não o nome exibido.”, passa por “Liste com barra delimitadora e limite por página, peça no máximo 1.000 chaves.” e “Restrinja a um prefixo filho com maiúsculas e minúsculas exatas e barra final.” e termina em “Siga os tokens de continuação página a página, pare quando IsTruncated for false.”. <a class="workflow-map-full" href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Use uma chave de API com leitura ou acesso total e S3 permitido. Uma chave só de envio lista buckets para a negociação inicial do cliente, mas listar objetos retorna **AccessDenied: API key scope 'upload' cannot list files**. A função do membro deve permitir tanto S3 quanto acesso a arquivos.

Uma chave restrita a uma pasta usa essa pasta como raiz lógica. Prefixos são relativos a ela. Não acrescente no início o caminho oculto das pastas superiores.

## Etapas

1. Liste os buckets e selecione o valor `wks_…` exato do espaço de trabalho. Nunca use o nome exibido no lugar dele.
2. Peça a raiz com `delimiter=/` e `max-keys` menor ou igual a `1000`.
3. Separe as entradas `Contents` retornadas de `CommonPrefixes`. Um prefixo comum termina em `/` e representa uma pasta do dosya.
4. Escolha um prefixo filho, como `photos/`, e faça a próxima listagem preservando maiúsculas, minúsculas e a barra final.
5. Quando `IsTruncated` for true, passe `NextContinuationToken` à próxima requisição V2. Clientes V1 devem continuar com `NextMarker`.
6. Pare só após a última página informar que não há truncamento. Compare então o conjunto completo com a pasta permitida no dosya.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referência para listar pastas e prefixos por S3: visão geral do acesso compatível com S3 do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para listar pastas e prefixos por S3: visão geral do acesso compatível com S3 do dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cliente percorre a árvore acessível do dosya sem pular entradas após os primeiros 1.000 resultados. Um prefixo com o nome exato de um arquivo retorna só esse arquivo. Prefixos de nome parcial filtram itens do mesmo nível. Um prefixo inexistente retorna resultado vazio, sem ampliar a busca à raiz do bucket.

Se o bucket aparecer sem o conteúdo, confira o escopo da chave de API, a permissão de arquivos da função do membro, as regras de arquivos ocultos e a pasta de acesso restrito. Uma chave vinculada a um espaço de trabalho só lista esse espaço.

## Guias relacionados

- [Conectar um cliente S3](/integrations/s3-connect)
- [Restringir permissões S3](/developers/s3-permissions)

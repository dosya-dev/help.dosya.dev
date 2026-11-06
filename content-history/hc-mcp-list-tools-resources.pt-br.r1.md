---
{
  "articleId": "hc-mcp-list-tools-resources",
  "locale": "pt-br",
  "revision": 1,
  "title": "Liste as ferramentas e recursos MCP do dosya",
  "summary": "Confira as nove ferramentas MCP só de leitura do dosya, seus esquemas e escopos necessários. Entenda por que o servidor ainda não publica recursos MCP.",
  "category": "developers",
  "articleSlug": "mcp-list-tools-resources",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com base em apps/mcp/src/server.ts, apps/mcp/src/tools/index.ts, apps/mcp/src/tools/simple-tools.ts, apps/mcp/src/tools/list-folder.ts, apps/mcp/src/tools/search-files.ts, apps/mcp/src/tools/read-file.ts, apps/mcp/src/tools/research.ts, apps/mcp/src/tools/paging.ts, apps/mcp/src/index.ts e apps/api/src/mcp-gateway.ts. O comportamento de produção de “Liste as ferramentas e recursos MCP do dosya” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "listar ferramentas e recursos MCP",
    "detalhes de operação do cliente MCP",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "172b56858dbb989f31d17305bf044de2a1eed10a93473d5efc5afdd63f72bbfd"
}
---
O dosya publica ferramentas MCP, mas não objetos de recurso MCP. A URL do recurso protegido `https://mcp.dosya.dev/mcp` identifica o destinatário OAuth. Isso não implica que `resources/list` contenha arquivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" alt="Quatro painéis: atualizar capacidades MCP do dosya, conferir os nove nomes de ferramentas, examinar anotações só de leitura e confirmar que não há recursos MCP publicados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis mostram como atualizar capacidades MCP do dosya, conferir os nove nomes de ferramentas, examinar anotações só de leitura e confirmar que não há recursos MCP publicados. <a class="workflow-map-full" href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-list-tools-resources-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra o servidor dosya conectado no cliente MCP e atualize suas capacidades. Confirme que o servidor se identifica como **dosya** e que a conexão está autenticada com o acesso obrigatório `files.read`.
2. Confira as ferramentas básicas de navegação: `list_workspaces`, `list_folder`, `search_files` e `get_file_info`. `list_folder` aceita omitir `folder_id` para o nível superior e um `workspace_id` opcional retornado por `list_workspaces`.
3. Confira as ferramentas de conteúdo: `read_file` e `get_download_link`. `read_file` retorna texto limitado com cursor de continuação. `get_download_link` cria uma nova URL acessível a quem a tiver, válida por cinco minutos. Por isso, é só de leitura, mas não idempotente.
4. Confira `get_account_info`. É a única ferramenta atual que exige o escopo opcional `account.read`. O cliente pode abrir um pedido de escopo OAuth se essa permissão não tiver sido autorizada no início.
5. Confira os adaptadores de pesquisa `search` e `fetch`. Oferecem busca por nome e leitura de texto de documentos nos formatos exigidos pelos clientes de pesquisa. Não acrescentam capacidade de gravação às funções de `search_files` e `read_file`.
6. Examine as anotações e a visualização de recursos. As nove ferramentas declaram `readOnlyHint: true` e `destructiveHint: false`. É esperado que a visualização de recursos MCP esteja vazia ou seja incompatível, pois o servidor não registra recursos.

As listagens têm limites. `list_folder` retorna 25 entradas combinadas por padrão e aceita até 100. `search_files` pagina pastas e arquivos separadamente. Por padrão, retorna até 25 pastas mais 25 arquivos. O máximo é 100 pastas mais 100 arquivos.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para listar ferramentas e recursos MCP do dosya: visão geral da API REST com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para listar ferramentas e recursos MCP do dosya: visão geral da API REST com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cliente mostra nove ferramentas do dosya, com esquemas de entrada e anotações só de leitura. Não aparece ferramenta para alterar dados. A ausência de objetos de recurso MCP faz parte da implementação atual do servidor e não indica falha da conexão.

**Falta uma ferramenta.** Atualize a definição do servidor ou reconecte o cliente. Se só `get_account_info` falhar, autorize **Ver seu plano e armazenamento**, sem substituir a conexão inteira às cegas.

**Arquivos não aparecem em Resources.** Use `list_folder` ou `search_files`. Nesta versão, os arquivos do dosya são retornados por ferramentas.

## Guias relacionados

- [Conecte um cliente MCP](/developers/mcp-connect)
- [Resolva problemas do MCP](/troubleshooting/mcp)

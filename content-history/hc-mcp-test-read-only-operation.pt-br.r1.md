---
{
  "articleId": "hc-mcp-test-read-only-operation",
  "locale": "pt-br",
  "revision": 1,
  "title": "Teste uma operação MCP só de leitura do dosya",
  "summary": "Execute list_workspaces e list_folder no espaço de trabalho vinculado, confira os campos de paginação estruturados e confirme que nenhum conteúdo armazenado muda.",
  "category": "developers",
  "articleSlug": "mcp-test-read-only-operation",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com base em apps/mcp/src/tools/list-folder.ts, apps/mcp/src/tools/simple-tools.ts, apps/mcp/src/tools/paging.ts, apps/mcp/src/tools/result.ts, apps/mcp/src/tools/index.unit.test.ts, apps/mcp/src/index.ts, apps/api/src/mcp-gateway.ts e apps/api/src/lib/plans.ts. O comportamento de produção de “Teste uma operação MCP só de leitura do dosya” não foi testado. Esta revisão aguarda publicação. Verificação pontual do código em 2026-10-23: conferidos listFolder em apps/api/src/mcp-gateway.ts e suas chamadas folderListingCore/folderChildrenCore. Omitir folder_id leva um membro com acesso restrito a pasta à pasta permitida. As etapas de listagem e comparação e o resultado esperado foram qualificados para essa raiz acessível. Data original de revisão do artigo inteiro mantida. Sem cliente externo nem chamada em produção.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "testar operação MCP só de leitura",
    "detalhes de operação do cliente MCP",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "c9bb894ebb4bd99f768b83a052ef8c4355cb8a74e238a350d8ea5618306c0d2b"
}
---
Use uma chamada de listagem no primeiro teste MCP. Ela comprova autenticação, restrição ao espaço de trabalho, saída estruturada e comportamento só de leitura sem baixar bytes de arquivo nem gastar a cota diária de leitura de conteúdo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" alt="Quatro painéis: chamar list_workspaces, listar a raiz do espaço de trabalho escolhido, ler campos estruturados de paginação e confirmar arquivos armazenados intactos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis mostram a chamada list_workspaces, a listagem da raiz do espaço de trabalho escolhido, a leitura de campos estruturados de paginação e os arquivos armazenados intactos. <a class="workflow-map-full" href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-test-read-only-operation-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. No cliente MCP conectado, chame `list_workspaces` sem argumentos. Registre o `workspace_id` retornado. Uma autorização válida lista só o espaço de trabalho escolhido na tela de consentimento OAuth.
2. Chame `list_folder` com esse `workspace_id` e omita `folder_id` para pedir a raiz acessível. Para um membro com acesso restrito a uma pasta, ela é a pasta permitida, sem ser a raiz inteira do espaço de trabalho. Omita também a paginação para usar a página 1 e uma janela de 25 entradas por padrão.
3. Examine `structuredContent.entries`. Linhas de pastas e arquivos incluem `kind`, `id`, `name`, `folder_id` e URL do app. Arquivos também informam tamanho em bytes, tipo MIME e data e hora da alteração, quando disponíveis.
4. Leia `page` e `next_page`. Se `next_page` for um número, chame a mesma ferramenta com essa página. Pare quando for `null`. O cliente pode pedir de 1 a 100 entradas por página.
5. Abra o dosya à parte com a mesma conta e compare os nomes retornados com sua raiz acessível no espaço de trabalho escolhido. Para um membro com acesso restrito a uma pasta, compare a pasta permitida. Conteúdo oculto ou excluído fica de fora. A conexão não pode revelar outro espaço de trabalho nem Espaço criptografado de ponta a ponta.
6. Atualize a listagem web e confirme que nenhum arquivo, pasta, compartilhamento nem versão mudou. O servidor MCP não oferece ferramenta para alterar dados. Toda operação registrada se declara só de leitura e não destrutiva.

`list_folder` usa a capacidade de requisições da API, sem contar como leitura de conteúdo. Se depois testar `read_file`, os padrões atuais são uma janela de 100.000 caracteres, um limite de conversão de 25 MiB e um prazo de 45 segundos. O padrão do plano Free é 100 leituras de arquivo e 25 conversões de imagem por dia UTC. Em planos pagos, o padrão é ilimitado.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para testar operação MCP só de leitura do dosya: visão geral da API REST com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para testar operação MCP só de leitura do dosya: visão geral da API REST com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

`list_workspaces` retorna o espaço de trabalho vinculado. `list_folder` retorna uma cópia instantânea estruturada e paginada da raiz acessível ao membro, incluindo a pasta permitida para quem tem acesso restrito a uma pasta. Conferir de novo o dosya mostra que a operação não criou, alterou, compartilhou nem excluiu nada.

**O resultado informa `Not visible to this connection.`** Confirme que o ID é do espaço de trabalho escolhido no consentimento OAuth e que o membro conectado ainda tem acesso.

**O serviço informa estar indisponível.** Tente de novo em breve sem reconectar. Falhas temporárias do gateway geram intencionalmente `dosya could not be reached just now`, sem invalidar a credencial.

## Guias relacionados

- [Conecte um cliente MCP](/developers/mcp-connect)
- [Resolva problemas do MCP](/troubleshooting/mcp)

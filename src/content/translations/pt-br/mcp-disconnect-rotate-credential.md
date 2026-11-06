---
{
  "articleId": "hc-mcp-disconnect-rotate-credential",
  "locale": "pt-br",
  "revision": 1,
  "title": "Desconecte o MCP e substitua sua credencial",
  "summary": "Revogue a autorização OAuth MCP em Apps de IA conectados, aguarde o breve prazo do cache de validação e reconecte com uma nova autorização com segurança.",
  "category": "developers",
  "articleSlug": "mcp-disconnect-rotate-credential",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com base em apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/pages/api/me/ai-connections/[id].ts, apps/api/src/lib/oauth/token-cache.ts, apps/mcp/src/tools/result.ts e apps/api/src/lib/oauth/connections.ts. O comportamento de produção de “Desconecte o MCP e substitua sua credencial” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "desconectar MCP e substituir credencial",
    "detalhes de operação do cliente MCP",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "05147ff912aefe719ec74ba54930640bf6b47e10fa9aa6218bcea38f4ae33cd7"
}
---
Uma conexão MCP é uma autorização OAuth, sem chave de API. Remover uma entrada do cliente local não revoga o acesso ao dosya. Use **Apps de IA conectados** para invalidar a autorização no servidor. Reconecte se a integração precisar continuar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" alt="Quatro painéis: localizar a linha exata em Connected AI apps, desconectar a autorização OAuth, aguardar o cache de validação e reconectar com novo consentimento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis mostram como localizar a linha exata em Connected AI apps, desconectar a autorização OAuth, aguardar o cache de validação e reconectar com novo consentimento. <a class="workflow-map-full" href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-disconnect-rotate-credential-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Configurações → Apps de IA conectados** numa sessão interativa do navegador. Chaves de API e apps de IA conectados não podem listar nem gerenciar essas autorizações por você.
2. Confira a linha pelo nome do cliente, espaço de trabalho, tempo desde a conexão e selos de escopo, como **Ler arquivos** ou **Plano e armazenamento**. Cada linha é uma autorização vinculada a um espaço de trabalho.
3. Pare o trabalho atual nesse cliente de IA e selecione **Desconectar** na linha exata. O dosya revoga a autorização e informa **App desconectado** com `_client_ can no longer read _workspace_.`
4. Aguarde até 60 segundos antes de testar o token antigo. Um worker que o validou recentemente pode usar a validação em cache até o registro de um minuto expirar. Depois, uma chamada de ferramenta retorna `This connection is not authenticated. Sign in to dosya again to reconnect.`
5. Se ainda precisar de acesso, inicie uma nova conexão pelo cliente MCP com `https://mcp.dosya.dev/mcp`. Escolha de novo o espaço de trabalho e o escopo opcional da conta. Não há substituição da credencial na mesma autorização.
6. Execute `list_workspaces` pela conexão nova e teste a antiga após o prazo do cache. A nova autorização deve listar o espaço de trabalho escolhido. A revogada deve continuar sem autenticação.

Só é possível reverter a desconexão com novo consentimento. Ela não exclui arquivos nem altera chaves de API não relacionadas, mas a autorização OAuth antiga em si não pode ser restaurada.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para desconectar o MCP e substituir a credencial: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para desconectar o MCP e substituir a credencial: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A autorização escolhida some de **Apps de IA conectados** e já não autoriza chamadas MCP quando o prazo do cache de validação termina. A conexão substituta tem autorização distinta, com espaço de trabalho e escopos escolhidos de novo.

**Não foi possível desconectar** indica que o dosya não pôde revogar a autorização naquele momento. Mantenha o cliente parado, recarregue **Apps de IA conectados** e repita só enquanto a linha ainda estiver lá.

**O cliente antigo funciona por pouco tempo.** Aguarde os 60 segundos completos antes de considerar que a revogação falhou. A implementação mantém intencionalmente a validação bem-sucedida de um token em cache por um minuto.

## Guias relacionados

- [Conecte um cliente MCP](/developers/mcp-connect)
- [Resolva problemas do MCP](/troubleshooting/mcp)

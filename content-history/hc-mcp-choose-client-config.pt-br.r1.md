---
{
  "articleId": "hc-mcp-choose-client-config",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolha a configuração de um cliente MCP do dosya",
  "summary": "Escolha um cliente MCP remoto com OAuth, adicione a URL do conector do dosya, autorize um espaço de trabalho e verifique ferramentas só de leitura sem chave de API.",
  "category": "developers",
  "articleSlug": "mcp-choose-client-config",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em src/lib/mcp-integration.ts, src/lib/mcp-integration.unit.test.ts, apps/web/src/pages/profile/ai-apps.tsx, apps/mcp/src/index.ts, apps/mcp/src/server.ts, apps/mcp/src/tools/index.ts, apps/api/src/mcp-gateway.ts, apps/api/src/middleware.ts e apps/api/src/lib/oauth/token-shape.ts. OAuth de produção não foi autorizado.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "escolher configuração de cliente MCP",
    "detalhes de operação do cliente MCP",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "b307e7b022330179a0e05a6c90daf5404c0b001b766f9237376bd70e41f8b889"
}
---
O MCP do dosya é um conector remoto hospedado, com OAuth, em `https://mcp.dosya.dev/mcp`. Não é um servidor stdio local e não aceita chave de API REST do dosya, segredo de cliente nem comando de shell na configuração do cliente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" alt="Quatro painéis: escolher cliente remoto com OAuth, inserir a única URL MCP, autorizar um espaço de trabalho e testar uma busca só de leitura." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra a escolha de cliente remoto com OAuth, a única URL MCP, a autorização de um espaço de trabalho e uma busca só de leitura. <a class="workflow-map-full" href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-choose-client-config-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Escolha um cliente compatível com servidores MCP HTTP remotos e OAuth. No Claude, o caminho é **Settings → Connectors → Add custom connector**. O ChatGPT usa conectores ou apps personalizados após ativar o modo de desenvolvedor, conforme a disponibilidade no plano.
- A autorização vincula a conexão a um único espaço de trabalho do dosya.
- O conector oferece nove ferramentas só de leitura. Operações básicas de arquivo usam `files.read`. Dados da conta exigem autorização adicional de `account.read`, em separado.

## Etapas

1. Abra as configurações de conectores do cliente. Se só aceitar comando local, executável stdio ou token Bearer estático, escolha um cliente remoto com OAuth.
2. Adicione um conector personalizado usando exatamente a URL de servidor `https://mcp.dosya.dev/mcp`. Deixe vazios os campos de chave de API, segredo de cliente, comando e ambiente.
3. Inicie o fluxo OAuth, entre no dosya, confira os escopos pedidos e selecione o espaço de trabalho desejado. Não autorize um espaço apenas por conveniência sem conferir o nome.
4. Volte ao cliente e confirme que o conector aparece como conectado. Se o cliente mostrar as ferramentas disponíveis, confira o conjunto esperado só de leitura antes de compartilhar contexto com um modelo.
5. Execute uma listagem ou busca de arquivos de baixo impacto. Confirme que os resultados são do espaço de trabalho vinculado e que não há ferramenta para criar, renomear, mover, enviar, compartilhar nem excluir.
6. Peça dados da conta só se precisar e aprove a autorização adicional de `account.read` de forma deliberada. Remova e reconecte o conector para mudar o espaço de trabalho vinculado.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Visão geral para desenvolvedores do dosya com referências de API e SDK para configurar um cliente MCP." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral para desenvolvedores fornece as referências de API e SDK de “Escolha a configuração de um cliente MCP do dosya”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cliente conclui o fluxo OAuth remoto, lista as ferramentas só de leitura do dosya e retorna dados apenas do espaço de trabalho autorizado na conexão. Nenhuma chave de API REST aparece na configuração do cliente.

## Resolva problemas

**O cliente pede comando ou pacote stdio.** Ele não aceita o formato do conector remoto do dosya. Use um cliente com MCP HTTP remoto e OAuth.

**A autenticação da API REST falha na URL MCP.** Remova a chave de API. Tokens MCP são restritos ao destinatário `mcp.dosya.dev`, e o middleware da API REST os rejeita no sentido inverso.

**Aparece o espaço de trabalho errado.** Desconecte e autorize de novo, escolhendo o espaço correto no OAuth. Um argumento de ferramenta não pode ultrapassar a autorização vinculada.

## Guias relacionados

- [Conecte um cliente MCP](/developers/mcp-connect)
- [Resolva problemas do MCP](/troubleshooting/mcp)

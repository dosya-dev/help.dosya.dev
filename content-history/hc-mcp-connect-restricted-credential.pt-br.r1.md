---
{
  "articleId": "hc-mcp-connect-restricted-credential",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conecte o MCP com uma credencial restrita",
  "summary": "Conecte um cliente de IA via OAuth do dosya, vincule-o a um espaço de trabalho com acesso de leitura, limite dados opcionais da conta e verifique o limite de leitura autorizado.",
  "category": "developers",
  "articleSlug": "mcp-connect-restricted-credential",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14 com base em apps/web/src/pages/connect/ai.tsx, apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/lib/oauth/consent.ts, apps/api/src/pages/api/oauth/consent.ts, apps/api/src/lib/oauth/server.ts, apps/api/src/mcp-principal.ts, apps/api/src/mcp-gateway.ts e apps/mcp/src/tools/index.ts. O comportamento de produção de “Conecte o MCP com uma credencial restrita” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mcp-connect",
    "hc-mcp-troubleshoot"
  ],
  "keywords": [
    "conectar MCP com credencial restrita",
    "detalhes de operação do cliente MCP",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "1370e546737330a0c4ccf8e93f7416da4f1d05ee5ec05a1fc5d4a00e2e37f7c7"
}
---
O MCP do dosya usa OAuth, sem pedir que você cole uma chave de API. A autorização fica vinculada a um espaço de trabalho com acesso de leitura, exige leitura de arquivos e não permite alterar, compartilhar nem excluir conteúdo armazenado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" alt="Quatro painéis: inserir a URL do servidor MCP do dosya, escolher um espaço de trabalho legível, limitar acesso opcional à conta e autorizar OAuth." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis mostram como inserir a URL do servidor MCP do dosya, escolher um espaço de trabalho legível, limitar acesso opcional à conta e autorizar a conexão OAuth. <a class="workflow-map-full" href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-restricted-credential-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. No cliente MCP, adicione a URL do servidor `https://mcp.dosya.dev/mcp`. Conclua o login no navegador aberto pelo cliente. Não crie nem cole uma chave de API `dos_…`, pois o dosya rejeita chaves de API e tokens de celular como credenciais MCP.
2. Na tela de consentimento, confira o app solicitante e o destino. Um retorno reconhecido mostra **Verified**. Um cliente local avisa que o acesso vai para um app no seu computador. Qualquer outro app com registro próprio mostra **Not verified** e informa o host de redirecionamento.
3. Em **Espaço de trabalho para leitura**, escolha o único espaço de trabalho necessário à conexão. Espaços criptografados de ponta a ponta são excluídos porque o dosya não pode descriptografar seus arquivos. A versão atual não tem autorização MCP no nível de pasta.
4. Mantenha a permissão obrigatória **Find and read files in _workspace_**. Desmarque a opção **Ver seu plano e armazenamento**, a menos que o cliente precise de `get_account_info`. Selecioná-la adiciona `account.read` ao escopo obrigatório `files.read`.
5. Selecione **Allow _app_** antes de a transação de consentimento de dez minutos expirar. **Negar** devolve o controle sem criar autorização. Uma solicitação expirada mostra `This request expired. Go back to your AI app and connect again.`
6. Volte ao cliente e execute `list_workspaces`. O resultado estruturado deve citar só o espaço de trabalho escolhido no consentimento, comprovando que a conexão não pode enumerar outro espaço nem o Vault.

O token de acesso OAuth fica no cliente MCP. A tela de consentimento do dosya nunca revela um segredo reutilizável para guardar manualmente. Escopos desconhecidos enviados pelo cliente são descartados, sem autorização.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para conectar o MCP com credencial restrita: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para “Conecte o MCP com uma credencial restrita”: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cliente se conecta ao recurso MCP do dosya com `files.read`, vê o único espaço de trabalho não criptografado escolhido e não pode alterar dados. `get_account_info` só funciona se **Ver seu plano e armazenamento** tiver sido autorizado.

**Não há espaço de trabalho disponível.** A tela de consentimento informa `You have no workspace this app can read. End-to-end encrypted Spaces cannot be connected.` Entre em um espaço de trabalho padrão ou crie um antes de reiniciar pelo cliente de IA.

**O retorno de autenticação parece desconhecido.** Escolha **Negar**. Reinicie só com um cliente e um destino de redirecionamento que você reconheça.

## Guias relacionados

- [Conecte um cliente MCP](/developers/mcp-connect)
- [Resolva problemas do MCP](/troubleshooting/mcp)

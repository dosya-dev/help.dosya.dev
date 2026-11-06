---
{
  "articleId": "hc-zapier-reconnect-dosya-account",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reconecte o dosya no Zapier",
  "summary": "Reconecte o Zapier ao dosya com uma chave de API atual, acesso total e sem restrição a pasta. Confira o acesso ao espaço de trabalho antes de repetir fluxos com falha.",
  "category": "integrations",
  "articleSlug": "zapier-reconnect-dosya-account",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/zapier/src/authentication.js, apps/zapier/src/middleware.js, apps/zapier/src/dropdowns/workspace.js, apps/zapier/test/authentication.test.js. O comportamento de “Reconecte o dosya no Zapier” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "zapier reconectar conta do dosya",
    "confiabilidade dos fluxos de trabalho no Zapier",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "c14317b71252be8844c030ff980b2ae2f9ab8aafb5f6de39d939a960f7912426"
}
---
O dosya converte `401` da API no erro do Zapier que exige reconexão. A recuperação exige outra chave de API. A reconexão com uma chave de leitura, envio ou restrita a pasta fica incompleta ou falha ao inscrever o Zap ou fazer chamadas REST.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" alt="Quatro painéis: listar Zaps afetados, criar chave com acesso total ao espaço sem restrição a pasta, resolver o teste e testar cada Zap antes de revogar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: listar Zaps afetados, criar chave com acesso total ao espaço sem restrição a pasta, resolver o teste e testar cada Zap antes de revogar. <a class="workflow-map-full" href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-reconnect-dosya-account-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra a conexão afetada no Zapier e registre quais Zaps a usam. No dosya, abra `https://app.dosya.dev/profile/api` na conta desejada.
2. Crie uma chave com escopo **full**. Não escolha restrição a pasta. Chaves restritas a pasta só funcionam com WebDAV ou S3, e a integração com o Zapier usa a API REST.
3. Se precisar limitar o acesso, restrinja a chave ao único espaço de trabalho necessário aos Zaps. Copie o segredo na criação e guarde-o no campo **dosya API key** do Zapier, sem usar uma entrada do Zap.
4. Execute o teste da conexão. Uma chave sem acesso total gera a mensagem **This key has “<scope>” scope… Create a full-scope key and reconnect.** Para uma chave restrita a pasta, o teste pede uma chave com acesso total sem essa restrição.
5. Teste de novo o seletor de espaço de trabalho de cada gatilho e uma busca só de leitura antes de ativar gravações. A chave restrita deve mostrar o espaço desejado e recusar os demais.
6. Após todos os Zaps dependentes usarem a nova conexão, revogue a chave antiga no dosya. Acompanhe o primeiro evento real ou ação controlada e preserve qualquer status diferente de sucesso.

A integração rotula a conexão com o email do usuário do dosya retornado por `/api/me`. Use o rótulo para conferir a conta. Depois, confirme o escopo real pelo seletor de espaço de trabalho ou por uma recusa da chave restrita.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referência de “Reconecte o dosya no Zapier”: visão geral da integração dosya com Zapier." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Reconecte o dosya no Zapier”: visão geral da integração dosya com Zapier. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O Zapier autentica na conta do dosya desejada com uma chave de acesso total e alcança o espaço de trabalho escolhido. Os Zaps existentes foram testados antes de revogar a chave antiga. Assim, a troca não deixa silenciosamente um webhook ou uma etapa de gravação sem acesso.

## Guias relacionados

- [Conecte o dosya ao Zapier](/integrations/zapier)
- [Resolva problemas no Zapier](/troubleshooting/zapier)

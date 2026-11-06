---
{
  "articleId": "hc-zapier-inspect-failed-run",
  "locale": "pt-br",
  "revision": 1,
  "title": "Investigue uma execução do Zapier com falha",
  "summary": "Investigue uma tarefa do Zapier com falha, classifique erros de autenticação, escopo, limite de requisições ou entrada no dosya e preserve evidências para tentar de novo com segurança.",
  "category": "integrations",
  "articleSlug": "zapier-inspect-failed-run",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/zapier/src/middleware.js, apps/zapier/src/authentication.js, apps/zapier/src/lib/files.js, apps/zapier/test/middleware.test.js. O comportamento de “Investigue uma execução do Zapier com falha” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "zapier investigar execução com falha",
    "confiabilidade dos fluxos de trabalho no Zapier",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "b9a59fe304bc89c0198e355cfc1c5355f8d17fad7f118058910eb03b61a73d32"
}
---
A etapa do dosya preserva o texto do erro da API e o status HTTP na maioria das falhas. Falhas de autenticação, chaves restritas a pastas e limites de requisições geram erros distintos do Zapier. A classe da resposta define a próxima ação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" alt="Quatro painéis: abrir a primeira etapa dosya com falha, registrar evidências sem dados sensíveis, tratar 401 como necessidade de reconexão e conferir o dosya antes de repetir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: abrir a primeira etapa dosya com falha, registrar evidências sem dados sensíveis, tratar 401 como necessidade de reconexão e conferir o dosya antes de repetir. <a class="workflow-map-full" href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra a execução com falha no histórico do Zapier. Selecione a primeira etapa do dosya com falha, em vez de uma etapa posterior pulada por causa dela.
2. Registre o nome do Zap, ID da execução, rótulo da etapa, horário, status HTTP e resposta do dosya sem dados sensíveis. Nunca copie chave de API `dos_…`, cabeçalho Authorization, código de acesso nem segredo de destinatário.
3. Classifique `401` como falha de conexão. A integração gera o erro do Zapier que exige reconectar. Substitua a credencial por uma chave atual com escopo de acesso total, sem restrição a pasta.
4. Para `403`, leia a mensagem exata. Uma chave restrita a pasta gera **Create a key with no folder anchor and full scope, then reconnect.** Uma chave de leitura ou envio também não basta para gatilhos de webhook.
5. Para `429`, guarde o valor de `Retry-After`. O dosya gera erro de limite de requisições com essa espera ou 60 segundos se não houver cabeçalho utilizável.
6. Para outros status, corrija a causa indicada na mensagem preservada do dosya ou a entrada mapeada antes de repetir. Após um tempo limite, confira se o resultado já foi criado. Algumas ações podem ter sido concluídas antes de o Zapier perder a resposta.

O middleware de credenciais só anexa a chave à origem exata da API do dosya e desativa redirecionamentos em requisições autenticadas. Uma falha na origem de um arquivo de terceiros continua sendo erro desse provedor, sem virar incorretamente um pedido de reconexão do dosya.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referência de “Investigue uma execução do Zapier com falha”: visão geral da integração dosya com Zapier." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Investigue uma execução do Zapier com falha”: visão geral da integração dosya com Zapier. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A execução com falha fica ligada a uma etapa, classe de requisição e conjunto de evidências sem segredos. Falhas de autenticação levam à reconexão. Se houver limite de requisições, você aguarda o prazo indicado. Erros de entrada ou permissão são corrigidos, e gravações incertas são conferidas antes de repetir.

## Guias relacionados

- [Conecte o dosya ao Zapier](/integrations/zapier)
- [Resolva problemas no Zapier](/troubleshooting/zapier)

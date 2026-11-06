---
{
  "articleId": "hc-webhook-log-safe-diagnostics",
  "locale": "pt-br",
  "revision": 1,
  "title": "Registre diagnósticos de webhook sem segredos",
  "summary": "Registre IDs de evento e entrega, tipo, horários e status do webhook. Exclua dados de assinatura, dados privados do evento e segredos do receptor.",
  "category": "developers",
  "articleSlug": "webhook-log-safe-diagnostics",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas localmente em 2026-10-14 com base em apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/sign.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts e apps/api/src/pages/api/share/[token]/download-all.ts. O comportamento em produção de “Registre diagnósticos de webhook sem segredos” não foi exercitado. Esta revisão aguarda publicação.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "diagnóstico seguro de webhook",
    "confiabilidade do receptor de webhook",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "ff1575297296b09a451d64121b95caa9676b1e3382882ea4ee16b923e6a7c6d6"
}
---
Os diagnósticos de webhook devem explicar a tentativa sem copiar credenciais nem dados privados. Isso é essencial em `share.accessed`, cujos dados atuais incluem o token de compartilhamento ativo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" alt="Quatro painéis: escolher identificadores seguros de webhook, ocultar dados e material de assinatura, retornar resposta sem dados sensíveis e rastrear a entrega no dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: escolher identificadores seguros de webhook, ocultar dados e material de assinatura, retornar resposta sem dados sensíveis e rastrear a entrega no dosya. <a class="workflow-map-full" href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Após verificar a assinatura, crie um registro estruturado com `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id`, `X-Dosya-Event-Type`, horário no receptor, resultado da verificação e ID interno de correlação ou fila.
2. Exclua o segredo de assinatura do endpoint, `X-Dosya-Signature` bruto, dados de autorização e corpo completo da requisição. Dados de envio e exclusão contêm IDs e nomes de arquivos. Dados de acesso a compartilhamento incluem `share_id` e `token`, que dá acesso a quem o possui.
3. Quando a operação precisar de contexto dos dados, permita só campos não secretos por tipo de evento e oculte dados sensíveis antes de registrar. Não dependa de um serializador JSON amplo que possa registrar novos campos automaticamente.
4. Após receber e gravar de forma durável, envie uma resposta 2xx vazia ou sem dados sensíveis. O dosya guarda os primeiros 500 caracteres da resposta. O corpo pode expor dados em **Entregas recentes** mesmo se os registros do app estiverem limpos.
5. Em caso de falha, registre a classe de exceção local e o ID interno de rastreamento, sem os dados do evento. O dosya registra à parte o status HTTP, um trecho limitado da resposta ou o erro de transporte se não houver resposta.
6. Abra **Integrações → Webhooks → Ver entregas** e correlacione um teste controlado por tipo de evento, hora de criação, status, tentativas e próxima tentativa. Confirme que nem o registro do receptor nem a dica de ferramenta da resposta no dosya revelam segredos.

Toda requisição enviada também contém `Content-Type: application/json` e `User-Agent: dosya-webhooks/1`. São informações úteis de transporte, mas não autenticam a entrega.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para registrar diagnósticos de webhook sem segredos: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para registrar diagnósticos de webhook sem segredos: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A equipe de operação rastreia o webhook do dosya ao receptor por identificadores de evento, entrega e tarefa interna. Registros e trechos salvos de resposta omitem segredos de assinatura, tokens de compartilhamento, dados de arquivos e outro conteúdo confidencial.

**Texto privado aparece em Resposta.** Remova esse texto do corpo da resposta do receptor, implante a mudança e evite copiar o trecho existente em chamados ou conversas.

**Uma falha não tem status HTTP.** Trate o erro salvo como falha de DNS, TLS, rede ou tempo limite. Correlacione com o ID de rastreamento da plataforma do receptor.

## Guias relacionados

- [Verifique assinaturas de webhook](/developers/webhook-signatures)
- [Confira entregas](/developers/webhook-deliveries)

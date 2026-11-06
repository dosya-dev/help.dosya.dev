---
{
  "articleId": "hc-webhook-send-test",
  "locale": "pt-br",
  "revision": 1,
  "title": "Envie um webhook de teste",
  "summary": "Envie a amostra assinada file.uploaded do dosya, confira o receptor e Entregas recentes e distinga um teste na fila de uma resposta bem-sucedida.",
  "category": "developers",
  "articleSlug": "webhook-send-test",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas localmente em 2026-10-14 com base em apps/api/src/pages/api/webhooks/[id]/test.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/lib/webhooks/deliver.ts e apps/api/src/lib/webhooks/retry.ts. O comportamento em produção de “Envie um webhook de teste” não foi exercitado. Esta revisão aguarda publicação.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "enviar teste de webhook",
    "gerenciamento de endpoints de webhook",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "ea8aed8dfafd656fc1a0a3ba1fb93926526334c35cf85ab6453acbf829c3a695"
}
---
O teste é uma entrega real de webhook assinado. O aviso imediato confirma a criação, não o sucesso no receptor. Use a linha resultante e o registro do receptor como confirmação da entrega.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" alt="Quatro painéis: selecionar Send test event para criar a amostra assinada fixa, identificar a confirmação de agendamento, abrir Recent deliveries e conferir o resultado no receptor." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: selecionar Send test event para criar a amostra assinada fixa, identificar a confirmação de agendamento, abrir Recent deliveries e conferir o resultado no receptor. <a class="workflow-map-full" href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Integrações → Webhooks**, selecione o espaço de trabalho e ache o endpoint pela URL completa. A ação exige uma função com `manage_settings`. A rota de teste funciona mesmo com endpoint desativado.
2. Prepare o receptor para capturar identificadores seguros e validar a assinatura com o segredo atual. Não registre corpo completo nem assinatura no teste.
3. Selecione **Enviar evento de teste**. O dosya cria um evento `file.uploaded` com `file_id: "test_file"`, `name: "test.txt"`, `size: 12`, `folder_id: null`, `version: 1`, `is_new_version: false` e `test: true`.
4. Leia **Evento de teste enviado — Confira o resultado no registro de entregas abaixo.** Isso indica criação de uma linha `whd_…` e agendamento da primeira tentativa, sem afirmar resposta 2xx.
5. Abra **Entregas recentes** e confira a nova linha `file.uploaded`. Compare `X-Dosya-Event-Id` e `X-Dosya-Delivery-Id` no receptor. Exija **Sucesso**, resposta 2xx e contagem esperada de tentativas.
6. Se estiver **Pendente**, use **Próxima tentativa** em vez de repetir testes. Se estiver **Erro**, corrija o erro de resposta ou transporte registrado. Crie um teste controlado e verifique de ponta a ponta.

Cada teste pode seguir o esquema normal de seis tentativas e suas falhas entram na contagem de falhas do endpoint. O dosya limita a criação de testes a 20 requisições por usuário a cada cinco minutos.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para enviar um webhook de teste: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para enviar um webhook de teste: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Uma amostra assinada aparece no receptor e chega a **Sucesso** em **Entregas recentes**. Seus dados fixos de `test_file` se distinguem claramente de um envio real. Nenhum segredo entra nos registros.

**Não foi possível concluir o teste** significa que o dosya não criou a requisição de teste. Leia o erro, confira permissão e limite de requisições. Não trate a ausência de linha como falha do receptor.

**A linha mostra Erro.** Confira DNS, TLS, validação de HTTPS público, redirecionamento ou tempo limite excedido no receptor. Falha de transporte não tem status HTTP.

## Guias relacionados

- [Crie um webhook](/developers/webhook-create)
- [Confira entregas](/developers/webhook-deliveries)

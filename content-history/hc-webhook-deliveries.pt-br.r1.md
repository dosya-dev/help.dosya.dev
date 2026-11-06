---
{
  "articleId": "hc-webhook-deliveries",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira e reenvie entregas de webhooks",
  "summary": "Leia status, detalhes de resposta, prazos de repetição e identificadores de entregas de webhook. Corrija o serviço receptor e reenvie com segurança.",
  "category": "developers",
  "articleSlug": "webhook-deliveries",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas em 2026-10-14. Campos de entrega, rótulos, paginação, intervalos, tempo limite, captura de resposta, reenvio, limites de requisições e desativação automática verificados em apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/deliver.unit.test.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/lib/webhooks/retry.unit.test.ts e apps/api/src/pages/api/internal/webhooks/retry.ts. Só evidências locais do repositório, sem requisições de produção.",
  "related": [
    "hc-webhook-events",
    "hc-webhook-signature",
    "hc-webhook-troubleshoot"
  ],
  "keywords": [
    "registro de entregas de webhook",
    "nova tentativa de webhook",
    "reenvio de webhook",
    "status de falha de webhook",
    "tempo limite de webhook"
  ],
  "sourceRevision": 6,
  "sourceHash": "df1f66ae3c7a76f1be503c95aac1d1917e0893d73dfb02ec094720be7809770a"
}
---
O registro de entregas mostra o que o dosya tentou, quando cabe repetir e o que o receptor retornou. Separe problemas na geração de eventos de falhas de rede, assinatura ou aplicação. Corrija o receptor antes de reenviar manualmente.

## Etapas

Abra [**Integrações → Webhooks**](https://app.dosya.dev/integrations/webhooks), ative o espaço de trabalho desejado, ache o endpoint e selecione **Ver entregas**. **Entregas recentes** mostra dez linhas por página com estas colunas:

- **Evento** é o `event_type` selecionado, como `file.uploaded`.
- **Criado em** indica quando o registro de entrega foi adicionado.
- **Status** é **Pendente**, **Sucesso** ou **Erro**.
- **Resposta** mostra o status HTTP, `Error` para falha de transporte registrada ou `-` se ainda não há resultado salvo.
- **Tentativas** conta requisições concluídas, incluindo a primeira.
- **Próxima tentativa** só é preenchida enquanto uma entrega falha continua pendente.

Passe o cursor na célula **Resposta** para ler o erro ou o trecho registrado da resposta. O dosya guarda no máximo os primeiros 500 caracteres. Retorne um corpo curto e neutro, como `ok`. Não repita tokens, dados pessoais, rastreamentos de pilha nem dados da requisição na confirmação.

Toda requisição de saída leva `X-Dosya-Event-Id` e `X-Dosya-Delivery-Id`. Tentativas automáticas de uma entrega retida usam os mesmos IDs. O uso manual de **Reenviar** cria outro ID de entrega, mantendo o ID do evento original e seus dados JSON. Aplique deduplicação por ID de evento ao trabalho de negócio para manter os dois caminhos seguros.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" alt="Mapa de diagnóstico da linha de entrega de webhook do dosya à correção do receptor, reenvio e verificação sem duplicatas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comece pelos IDs de evento e entrega, corrija a falha registrada e comprove que o mesmo evento não produz outra ação de negócio. <a class="workflow-map-full" href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-deliveries-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Entenda as tentativas automáticas

Todo status HTTP de 200 a 299 indica sucesso. Resposta fora de 2xx, erro de rede, URL recusada ou receptor que não conclui a resposta em **10 segundos** conta como tentativa falha. O dosya pode seguir um redirecionamento HTTPS permitido. Um segundo redirecionamento continua sendo tratado como falha fora de 2xx.

São **seis tentativas no total**. Se a primeira tentativa, imediata, falhar, as seguintes são agendadas após **30 segundos, 2 minutos, 10 minutos, 1 hora e 6 horas**. Fila e rede podem aumentar o intervalo observado. Após a sexta falhar, a entrega vira **Erro** e não tem nova tentativa.

O endpoint fica **Desativado** após 15 tentativas consecutivas com falha entre seus eventos. Uma tentativa bem-sucedida zera essa sequência. Se o cartão mostrar **Desativado automaticamente após falhas repetidas**, corrija o receptor e escolha **Reativar**. Isso zera o contador, sem entregar retroativamente eventos de produto perdidos.

## Diagnostique uma tentativa com falha

1. Copie ID do evento, ID da entrega, tipo, resposta HTTP e horário registrado para o registro do incidente. Exclua assinatura e segredo.
2. Compare o ID da entrega com o registro de acessos do receptor. Se nenhuma requisição chegou, a causa costuma ser DNS, TLS, validação de endereço público, firewall ou tempo limite.
3. Para resposta 4xx, confira interpretação da assinatura, rota e middleware de autenticação. Para 5xx, corrija a falha da aplicação antes de repetir.
4. Confirme que o tratamento lê o corpo intacto e valida `X-Dosya-Signature` antes de interpretar JSON.
5. Reenvie os dados capturados só em teste controlado, com assinatura deliberadamente inválida como caso negativo. Nunca ignore verificação em produção para deixar a linha verde.
6. Faça o receptor salvar o registro de deduplicação e a tarefa na fila antes de responder 2xx.

Se **Ver entregas** não abrir, gerenciar webhooks exige participação no espaço de trabalho e a permissão `manage_settings`. A API REST também exige credencial de acesso total. Caso contrário, retorna `API key scope 'full' required`.

## Reenvie após corrigir

Selecione **Reenviar** na linha afetada. O aviso **Reenvio na fila** indica criação de outro registro de entrega, sem comprovar aceitação pelo receptor. Volte à página 1, atualize **Entregas recentes** e procure a nova linha. No sucesso, ela deve mostrar resposta 2xx e uma tentativa.

A sequência REST é:

```bash
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries?page=1&per_page=25" \
  -H "Authorization: Bearer $DOSYA_API_KEY"

curl --fail-with-body --silent --show-error --request POST \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries/$DOSYA_DELIVERY_ID/redeliver" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

A listagem aceita `page` e limita `per_page` a **10–100**, com padrão 25. Endpoint ausente retorna `Webhook not found`. Entrega fora desse endpoint retorna `Delivery not found`. Reenvio manual permite **20 chamadas por usuário a cada 300 segundos** e pode retornar 429 com `Retry-After` se excedido.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Tela de configuração do Zapier no dosya, que não contém o histórico de entregas de endpoints de webhook personalizados." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>O status de entregas de webhook personalizado fica em **Integrations → Webhooks**, separado da página de configuração do Zapier. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A entrega substituta chega a **Sucesso**. O registro do receptor corresponde aos IDs de evento e entrega, e o estado posterior muda uma vez. Guarde a linha original com falha como evidência do incidente. Excluir o webhook remove permanentemente o endpoint e todo o histórico.

## Guias relacionados

- [Escolha os tipos de evento recebidos](/developers/webhook-events)
- [Verifique assinaturas antes de processar](/developers/webhook-signatures)
- [Resolva falhas de entrega de webhooks](/troubleshooting/webhooks)

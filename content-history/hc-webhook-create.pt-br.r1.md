---
{
  "articleId": "hc-webhook-create",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie um endpoint de webhook",
  "summary": "Cadastre um webhook do espaço de trabalho pelo app ou REST, verifique eventos assinados, teste a entrega e trate novas tentativas, limites de endpoints, renovação do segredo e exclusão.",
  "category": "developers",
  "articleSlug": "webhook-create",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas em 2026-10-14. Evidências: apps/web/src/pages/integrations/webhooks.tsx, apps/web/src/router.tsx, apps/api/src/pages/api/webhooks/index.ts, apps/api/src/pages/api/webhooks/index.cap.unit.test.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/api/src/pages/api/webhooks/[id]/test.ts, apps/api/src/pages/api/webhooks/[id]/roll-secret.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/events.ts, apps/api/src/lib/webhooks/events.unit.test.ts, apps/api/src/lib/webhooks/guard.ts, apps/api/src/lib/webhooks/guard.unit.test.ts, apps/api/src/lib/webhooks/emit.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/deliver.unit.test.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/lib/webhooks/retry.unit.test.ts, apps/api/src/lib/webhooks/sign.ts, apps/api/src/lib/webhooks/sign.unit.test.ts, apps/api/src/lib/ssrf-guard.ts, apps/api/src/lib/upload/finalize-session.ts, src/pages/developer/api.astro, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/webhooks/emit.unit.test.ts, apps/api/src/lib/webhooks/authz.ts e apps/api/src/lib/webhooks/authz.unit.test.ts. Contratos e testes do repositório verificados localmente, sem usar requisições nem credenciais de produção.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key"
  ],
  "keywords": [
    "criar webhook",
    "endpoint de webhook",
    "segredo de webhook",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d2863ef47edf10e8f68d198dfe07f5908d659eca9b637cdc13b7943d319fb84"
}
---
Configure um webhook de armazenamento na nuvem para receber notificações JSON assinadas no seu receptor HTTPS público. O dosya aceita `file.uploaded`, `file.deleted` e `share.accessed`. Criar o endpoint o ativa imediatamente. Prepare o receptor e o armazenamento privado de segredos antes de depender de eventos de produção.

## Requisitos de acesso e do receptor

Escolha o espaço de trabalho cujas atividades devem chegar ao seu servidor. Gerenciar webhooks exige participação e **manage_settings**. As funções padrão de proprietário e administrador permitem isso, assim como uma função personalizada com essa permissão. Uma credencial REST também precisa de **Acesso total**, acesso ao protocolo API REST e espaço de trabalho fixado compatível com o endpoint. Chaves só de leitura ou só de envio não gerenciam webhooks.

A URL do receptor deve usar HTTPS e resolver para endereços acessíveis publicamente. Localhost, redes privadas e endereços não permitidos são recusados, mesmo se o DNS mudar após a criação do endpoint. Você pode usar um túnel HTTPS público de desenvolvimento se o destino passar na validação. Não é possível cadastrar `http://localhost`.

O limite é **16 endpoints por espaço de trabalho**, incluindo inativos. No plano gratuito, cada usuário pode criar **3 endpoints no total entre seus espaços de trabalho**, contados por criador. O limite do espaço de trabalho é conferido antes do gratuito. Só exclua um endpoint sem uso após decidir se precisa do histórico de entregas dele.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-create-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho para criar um endpoint de webhook: informar URL e eventos documentados, gerar um evento inofensivo e conferir a entrega." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para criar um endpoint de webhook: informar URL e eventos documentados, gerar um evento inofensivo e conferir a entrega. <a class="workflow-map-full" href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: crie pelo app

1. Abra [**Integrações → Webhooks**](https://app.dosya.dev/integrations/webhooks) com o espaço de trabalho pretendido ativo.
2. Selecione **Criar endpoint**. Em **Criar endpoint de webhook**, informe **URL do endpoint**.
3. Em **Eventos**, escolha pelo menos um entre **Arquivo enviado**, **Arquivo excluído** e **Compartilhamento acessado**. Adicione **Descrição** se ajudar a reconhecer o receptor depois.
4. Selecione **Criar endpoint**. O formulário recusa endereço sem HTTPS com `URL must be a valid https:// address.` e seleção vazia de eventos com `Select at least one event type.`
5. Em **Segredo de assinatura**, selecione **Copiar** e guarde o valor `whsec_` na configuração de segredos do receptor antes de fechar. Ele não será mostrado de novo.
6. O cartão deve mostrar **Ativo** e os nomes de eventos selecionados. Selecione **Enviar evento de teste** e confira **Ver entregas** e os registros do receptor.

O botão de teste envia um evento sintético `file.uploaded` com `data.test: true`, `file_id: "test_file"`, `name: "test.txt"` e `size: 12`, sem criar arquivo real. O teste é enviado mesmo que o endpoint só receba outro tipo de evento. Prepare o receptor para tratar esse evento explicitamente. O aviso **Evento de teste enviado** confirma o disparo. Uma entrega bem-sucedida e o registro verificado no receptor confirmam o recebimento.

## Cadastre e teste por REST

Defina `DOSYA_API_KEY` de forma privada com uma chave autorizada de acesso total. Troque os exemplos de espaço de trabalho e receptor pelos valores reais:

```bash
set -e
umask 077
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/webhooks' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary '{
    "workspace_id": "REPLACE_WITH_WORKSPACE_ID",
    "url": "https://receiver.example.com/dosya",
    "events": ["file.uploaded"],
    "description": "File processing receiver"
  }' -o webhook-created.json
```

`receiver.example.com` é um exemplo que não funciona. A resposta **201** contém `ok: true` e `webhook` com `id`, `workspace_id`, `url`, `events`, `description`, `active: 1`, `source`, `secret` e `created_at`. Copie `webhook.secret` para a configuração privada do receptor, nunca para o campo de chave de API. O segredo de assinatura de webhook verifica eventos de saída. Não é token de autenticação REST.

Leia `webhook.id` e envie o teste após salvar o segredo:

```bash
DOSYA_WEBHOOK_ID=$(python3 -c 'import json; print(json.load(open("webhook-created.json"))["webhook"]["id"])')
curl --fail-with-body --silent --show-error --request POST \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/test" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries?page=1&per_page=10" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

A resposta do teste retorna `delivery_id`. A entrega ainda pode estar em curso. A lista mostra status, tentativas, código de resposta e erros registrados. Remova `webhook-created.json` após guardar o segredo exibido uma vez. `GET /api/webhooks?workspace_id=…` lista endpoints sem revelar segredos.

## Verifique cada requisição recebida

O receptor recebe um HTTP **POST** com `Content-Type: application/json`, `User-Agent: dosya-webhooks/1` e estes cabeçalhos:

- `X-Dosya-Signature: t=TIMESTAMP,v1=LOWERCASE_HEX_HMAC`
- `X-Dosya-Event-Id`: ID estável do evento
- `X-Dosya-Event-Type`: nome do evento
- `X-Dosya-Delivery-Id`: ID do registro de entrega

O envelope JSON contém `id`, `type`, `created` em segundos Unix, `workspace_id` e `data`. Um evento de envio fornece `file_id`, `name`, `size` em bytes, `folder_id`, `version` e `is_new_version`. Ele notifica o receptor, sem incluir bytes do arquivo nem conceder permissão para baixá-lo.

Verifique HMAC-SHA256 com o segredo de assinatura sobre `timestamp + "." + raw_body`. Preserve os bytes originais da requisição antes de interpretar o JSON. Serializá-lo de novo pode mudar a assinatura. Compare em tempo constante e recuse datas e horas a mais de **300 segundos** do seu relógio. Esta função Node.js usa só a criptografia integrada:

```javascript
import { createHmac, timingSafeEqual } from 'node:crypto';

// rawBody must be a Buffer of the untouched HTTP request body.
export function verified(rawBody, signature, secret, now = Math.floor(Date.now() / 1000)) {
  const match = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(signature ?? '');
  if (!match || Math.abs(now - Number(match[1])) > 300) return false;
  const expected = createHmac('sha256', secret)
    .update(match[1] + '.').update(rawBody).digest();
  const received = Buffer.from(match[2], 'hex');
  return received.length === expected.length && timingSafeEqual(expected, received);
}
```

Só interprete e coloque o evento na fila após verificar com sucesso. Salve um registro de deduplicação pela chave `id` do envelope antes de aplicar efeitos de negócio. Tentativas automáticas mantêm a identidade de evento/entrega. Reenvios manuais usam outro ID de entrega para o mesmo evento e dados. Responder 2xx antes de aceitar o evento de forma durável traz o risco de confirmar um trabalho que você pode perder depois.

## Prazos de entrega e recuperação

Qualquer resposta **2xx** marca sucesso. O receptor tem tempo limite de **10 segundos**. Aceite rapidamente e encaminhe o processamento demorado para uma fila durável. Respostas fora de 2xx, tempo esgotado e falhas na validação da URL contam como tentativas falhas. Um redirecionamento permitido pode ser seguido. Um segundo falha. Uma URL direta e estável facilita o diagnóstico.

São **6 tentativas no total**, não seis repetições após a primeira. A primeira é imediata. Após falhas sucessivas, os intervalos são **30 segundos, 2 minutos, 10 minutos, 1 hora e 6 horas**, contados da tentativa anterior que falhou. Agendamento e rede podem somar atrasos. Esses não são prazos garantidos de entrega.

Um endpoint é desativado após **15 tentativas consecutivas com falha entre os eventos**. Um sucesso zera essa sequência. Corrija o receptor, confira **Ver entregas** e use **Reativar** no cartão desativado. Reativar zera o contador de falhas. Não reative um receptor com o mesmo problema.

Para uma entrega retida, use **Reenviar** no registro expandido ou `POST /api/webhooks/{id}/deliveries/{delivery_id}/redeliver`. Isso cria outro registro de entrega, mantendo ID e dados do evento original. Mantenha a deduplicação para não duplicar tarefa, fatura ou ação externa ao repetir uma notificação. Testes e reenvios permitem, cada um, **20 chamadas por usuário a cada 300 segundos**. Respeite `Retry-After` da resposta **429**.

## Erros de configuração e mudanças irreversíveis

| Falha | Solução |
| --- | --- |
| **400**, `Endpoint URL not allowed: …` | Corrija HTTPS, DNS ou o problema de validação indicado. A URL é conferida ao cadastrar e entregar. |
| **400**, `events must be a non-empty array` | Envie pelo menos um identificador de evento aceito. |
| **400**, `unknown event type: …` | Use exatamente `file.uploaded`, `file.deleted` ou `share.accessed`. |
| **403**, `API key scope 'full' required` | Use uma credencial autorizada de acesso total. Só mudar a função não amplia uma chave restrita. |
| **403**, `You don't have permission to manage webhooks` | Peça **manage_settings** ao administrador do espaço de trabalho. |
| **400**, `Webhook endpoint limit reached (16 per workspace). Delete an unused endpoint first.` | Confira os endpoints do espaço de trabalho, incluindo desativados. |
| **403**, `The free plan allows 3 webhook endpoints in total. Delete one or upgrade for more.` | Confira os endpoints criados por você em todos os espaços de trabalho. |
| **404**, `Webhook not found` ou `Delivery not found` | Confirme IDs e vínculo com o endpoint antes de repetir. |

**Renovar segredo** gera outro segredo de assinatura e invalida o anterior imediatamente, sem período de carência. Prepare o receptor para aceitar logo o substituto, salve o valor revelado e remova o antigo. O equivalente REST é `POST /api/webhooks/{id}/roll-secret`, que retorna `secret` uma vez e permite **10 renovações por usuário por hora**. Se perder a exibição, renove de novo.

**Editar** pode mudar URL, eventos, descrição e estado ativo. **Excluir** pede confirmação e remove permanentemente o endpoint **e seu histórico de entregas**, sem volta. Excluir impede entregas futuras a ele, mas não recolhe eventos nem dados já recebidos em outro servidor.

O trecho da resposta do receptor pode ficar registrado com até **500 caracteres**. Retorne uma confirmação curta e neutra, sem credenciais nem dados confidenciais. Registre IDs de evento/entrega e erros sem dados sensíveis, em vez de segredos, assinaturas ou dados sensíveis completos. Após o teste sintético, envie um evento real inofensivo entre os selecionados. Confirme que o evento foi aceito uma única vez antes de ativar ações de produção posteriores.

## Resultado esperado

O endpoint está **Ativo** no espaço de trabalho escolhido. O receptor verifica a assinatura e salva um registro de evento. **Ver entregas** mostra sucesso no teste sintético e em um evento inofensivo selecionado. O receptor guarda o segredo de forma privada. As listagens de endpoints não o revelam.

## Guias relacionados

- [Configure a autenticação REST](/developers/rest-api-quickstart)
- [Crie ou revogue uma chave de API de integração](/developers/api-key)

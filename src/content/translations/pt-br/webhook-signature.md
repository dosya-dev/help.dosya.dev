---
{
  "articleId": "hc-webhook-signature",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verifique assinaturas de webhooks do dosya",
  "summary": "Valide a data e hora e o HMAC de X-Dosya-Signature com o corpo intacto da requisição, recuse repetições e renove segredos expostos com segurança.",
  "category": "developers",
  "articleSlug": "webhook-signatures",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas em 2026-10-14. Formato do cabeçalho, entrada HMAC, saída SHA-256, exibição única do segredo, entrega do corpo bruto e renovação verificados em apps/api/src/lib/webhooks/sign.ts, apps/api/src/lib/webhooks/sign.unit.test.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/deliver.unit.test.ts, apps/api/src/pages/api/webhooks/[id]/roll-secret.ts, apps/web/src/pages/integrations/webhooks.tsx e src/pages/developer/api.astro. Só evidências locais do repositório, sem requisições de produção.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries",
    "hc-webhook-rotate-secret"
  ],
  "keywords": [
    "cabeçalho X-Dosya-Signature",
    "verificar assinatura de webhook",
    "HMAC SHA-256 de webhook",
    "segredo de assinatura de webhook",
    "proteção contra repetição de webhook"
  ],
  "sourceRevision": 6,
  "sourceHash": "73f675fbfa64921b430d255d21d6048cfc37a6923c05ceed3a66800914b93c46"
}
---
Verifique todo webhook antes de interpretar o JSON ou iniciar o processamento. O dosya assina o corpo exato da requisição com o segredo `whsec_` do endpoint e envia o resultado em `X-Dosya-Signature`. Uma assinatura válida comprova posse do segredo, sem substituir as autorizações que a tarefa posterior possa exigir.

## Contrato da assinatura

O cabeçalho tem exatamente este formato:

```text
t=UNIX_SECONDS,v1=64_LOWERCASE_HEX_CHARACTERS
```

Calcule `HMAC-SHA256(secret, timestamp + "." + raw_body)` e compare o hash de 32 bytes com `v1` usando uma operação em tempo constante. `raw_body` contém os bytes intactos do corpo HTTP. Interpretar e serializar JSON de novo, mudar espaços, normalizar Unicode ou converter quebras de linha produz outro hash.

Use `t` para impedir repetições. A referência da API do dosya recomenda recusar assinaturas a mais de **300 segundos** do horário atual do receptor. Sincronize os relógios e confira a data e hora antes de colocar o evento na fila. O teste de cinco minutos é feito pelo receptor. O dosya não sabe se seu app o aplicou.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" alt="Sequência para preservar o corpo de um webhook do dosya, conferir a data e hora, calcular HMAC-SHA256 e só então interpretar o evento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Capture os bytes primeiro, recuse datas e horas antigas, compare hashes de tamanho fixo e só interprete o JSON após autenticar com sucesso. <a class="workflow-map-full" href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

Configure a rota para fornecer um `Buffer` com o corpo original. O middleware JSON do framework costuma consumi-lo ou transformá-lo. Trate o corpo bruto nessa rota antes do interpretador JSON global.

```javascript
import { createHmac, timingSafeEqual } from 'node:crypto';

export function verifyDosya(rawBody, signatureHeader, secret, nowSeconds) {
  const match = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(signatureHeader ?? '');
  if (!match) return { ok: false, reason: 'malformed signature' };

  const timestamp = Number(match[1]);
  const now = nowSeconds ?? Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(timestamp) || Math.abs(now - timestamp) > 300) {
    return { ok: false, reason: 'stale timestamp' };
  }

  const expected = createHmac('sha256', secret)
    .update(match[1] + '.')
    .update(rawBody)
    .digest();
  const received = Buffer.from(match[2], 'hex');
  const valid = received.length === expected.length && timingSafeEqual(received, expected);
  return valid ? { ok: true, timestamp } : { ok: false, reason: 'signature mismatch' };
}
```

Passe um `Buffer`, não um objeto já interpretado, como `rawBody`. Após a função retornar `ok: true`, interprete o JSON e exija `id`, `type`, `created`, `workspace_id` e `data` esperados no nível superior. Grave o ID do evento em um armazenamento de deduplicação que garanta unicidade. Responda 2xx após aceitar o evento de forma durável. O dosya tenta entregar novamente após respostas fora de 2xx e tempos esgotados. Mesmo autenticando corretamente, o receptor pode receber o mesmo evento de novo.

## Teste os casos válidos e inválidos

1. Abra [**Integrações → Webhooks**](https://app.dosya.dev/integrations/webhooks) para um endpoint controlado e selecione **Enviar evento de teste**.
2. Confirme que o receptor aceita a requisição assinada e registra `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id`, tipo de evento e data e hora. Não registre assinatura nem segredo.
3. Num teste local, altere um byte do corpo capturado e mantenha o cabeçalho. A verificação deve falhar antes de processar o JSON.
4. Teste outro segredo, ausência de cabeçalho, hexadecimal malformado e data e hora 301 segundos fora da janela permitida. Nenhum caso pode colocar trabalho na fila.
5. Reenvie o evento válido e comprove que a restrição de ID de evento único impede uma ação posterior duplicada.

O indicador **Sucesso** no dosya significa que seu endpoint respondeu 2xx. Não comprova verificação da assinatura. Mantenha um teste no receptor para casos válidos e inválidos como evidência decisiva.

## Diagnostique assinaturas divergentes

| Sintoma | Correção |
| --- | --- |
| Toda entrega falha após a implantação | Garanta que a rota receba bytes antes do middleware JSON ou de formulário e use o segredo deste endpoint exato. |
| Só falham dados formatados ou com caracteres fora de ASCII | Remova a decodificação e a serialização de texto da entrada HMAC. Calcule o hash dos bytes recebidos. |
| Tráfego válido é marcado como antigo | Sincronize o relógio do receptor e compare segundos Unix, não milissegundos. |
| Requisições antigas capturadas ainda passam | Adicione a janela de 300 segundos e salve IDs de eventos. |
| Falhas começaram logo após **Renovar segredo** | Instale o segredo revelado agora. O anterior deixa de validar novas entregas imediatamente. |

O segredo aparece em **Segredo de assinatura** só ao criar ou renovar o endpoint. Se perdê-lo, use **Renovar segredo**. O anterior deixa de funcionar sem período de sobreposição. O endpoint de renovação permite 10 chamadas por usuário por hora e retorna o valor uma vez. Se o segredo chegar ao código versionado, registros, capturas de tela ou conversa, renove-o. Só excluir a cópia exposta não basta.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Configuração do Zapier no dosya, separada do segredo de assinatura de um endpoint de webhook personalizado." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>O segredo do endpoint personalizado é revelado em **Integrations → Webhooks**. Uma chave de API do Zapier é outra credencial e não deve ser usada para verificar HMAC. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Uma requisição atual e intacta, assinada com o segredo salvo do endpoint, é aceita. Requisições sem assinatura, malformadas, antigas, alteradas ou com assinatura errada são recusadas antes de mudar o estado. Um evento válido repetido recebe confirmação sem repetir seu efeito de negócio.

## Guias relacionados

- [Crie e teste o endpoint](/developers/webhook-create)
- [Confira o status das entregas e novas tentativas](/developers/webhook-deliveries)
- [Renove um segredo de assinatura](/developers/webhook-rotate-secret)

---
{
  "articleId": "hc-webhook-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas de entrega de webhooks do dosya",
  "summary": "Identifique problemas de acesso, assinatura, tempo limite, respostas HTTP, tentativas, desativação automática, duplicatas, reenvio e renovação do segredo de webhooks.",
  "category": "troubleshooting",
  "articleSlug": "webhooks",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14 com base em apps/web/src/pages/integrations/webhooks.tsx; apps/api/src/pages/api/webhooks/[id]/test.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts; apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts; apps/api/src/lib/webhooks/deliver.ts; apps/api/src/lib/webhooks/retry.ts; apps/api/src/lib/webhooks/sign.ts; apps/api/src/lib/ssrf-guard.ts. Nenhum receptor externo foi contatado. Só evidências do repositório local, sem requisição em produção.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "erro de webhook do dosya",
    "assinatura X-Dosya-Signature não corresponde",
    "tempo limite e nova tentativa de webhook",
    "webhook desativado automaticamente"
  ],
  "sourceRevision": 6,
  "sourceHash": "fad08d86c73b7e17f1a37397fd342cc8263f782fba0f9fedc5f79b9224d17d3f"
}
---
Use a tabela **Ver entregas** do endpoint e o registro do receptor para a mesma entrega. A tabela informa evento, criação, status, resposta, tentativas e próxima tentativa. O receptor deve registrar IDs de evento e entrega sem segredos. Nunca desative a verificação em produção para diagnosticar erro de assinatura.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhooks-workflow-map-2026-10-14.webp" alt="Diagnóstico de webhook: conferir entrega, correlacionar registros do receptor pelo ID, validar HMAC dos bytes originais, corrigir a resposta e reenviar uma vez." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Preserve uma entrega com falha enquanto corrige o receptor. Só reenvie quando ele puder autenticar o evento e aceitá-lo de forma durável. <a class="workflow-map-full" href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhooks-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhooks-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Integrações → Webhooks** no espaço de trabalho ao qual o endpoint pertence.
2. Confira se o cartão está **Ativo** e inclui o evento esperado: `file.uploaded`, `file.deleted` ou `share.accessed`.
3. Expanda **Ver entregas**, abra a linha com falha e registre o tipo do evento, os IDs de entrega/evento, o status da resposta, as tentativas, a próxima tentativa, o erro e o trecho da resposta sem dados sensíveis.
4. Compare o horário da tentativa com os registros do receptor e da borda/proxy. Se nenhuma requisição foi recebida, confira validação de URL/DNS/SSRF, conectividade ou proxy anterior. Uma requisição recebida e recusada aponta para verificação ou processamento no receptor.

Administrar webhooks exige participação no espaço de trabalho e **manage_settings**. Proprietários e administradores padrão atendem ao requisito. Se o controle Webhooks sumir ou houver 403 **You don't have permission to manage webhooks**, corrija a função do membro no espaço de trabalho. Renovar uma chave não amplia essa permissão.

## Identifique em que etapa o receptor falha

| Sintoma | Como resolver |
| --- | --- |
| Criar/editar URL retorna **Endpoint URL not allowed: …** | Use um receptor HTTPS público. Localhost, rede privada e DNS/endereços não permitidos são recusados no registro e na entrega. |
| Receptor não recebe POST | Confira URL salva, DNS público, TLS, rota do proxy, firewall e se o endpoint está ativo. Procure erro de validação de URL na entrega. |
| Receptor retorna 3xx | Configure a URL HTTPS final e estável. O dosya segue no máximo um redirecionamento permitido. O segundo é registrado como falha. |
| Entrega excede tempo limite | Confirme o recebimento após autenticar o evento e armazená-lo em uma fila durável. O receptor tem 10 segundos. Faça tarefas longas de forma assíncrona. |
| Resposta 4xx/5xx | Busque `X-Dosya-Delivery-Id` nos registros do receptor. Corrija a rota e retorne qualquer 2xx só após aceitar. Toda resposta não 2xx é uma tentativa com falha. |
| Assinatura não corresponde | Valide os bytes originais da requisição com o segredo atual `whsec_…` do endpoint. Não interprete nem reformate JSON antes de calcular HMAC. |
| Endpoint mostra **Desativado automaticamente após falhas repetidas** | Corrija e teste o receptor. Selecione **Reativar**. Reativar zera falhas consecutivas, mas não corrige entregas antigas com falha. |
| Evento processado duas vezes | Evite duplicatas pelo `id` do evento no envelope. Tentativas mantêm essa identidade. Reenviar manualmente cria outra linha de entrega para o mesmo evento e os mesmos dados. |

O dosya assina `timestamp + "." + raw_body` com HMAC-SHA256. O cabeçalho é `X-Dosya-Signature: t=TIMESTAMP,v1=LOWERCASE_HEX_HMAC`. Compare o resumo em tempo constante e recuse datas/horários com diferença maior que 300 segundos do relógio do receptor. Registre também `X-Dosya-Event-Id`, `X-Dosya-Event-Type` e `X-Dosya-Delivery-Id`. Nenhum substitui a verificação da assinatura.

Se usou **Renovar segredo**, o segredo antigo parou de funcionar imediatamente. Atualize o receptor com o valor recém-exibido. Não há período de sobreposição. Se perder o valor exibido, renove de novo. Não registre assinaturas nem segredos nos registros de requisições.

## Entenda os intervalos de tentativa

Uma entrega tem seis tentativas no total: a primeira é imediata. Após falhas, as seguintes aguardam 30 segundos, 2 minutos, 10 minutos, 1 hora e 6 horas. Agendamento e rede podem acrescentar atraso. Após a sexta falha, a entrega permanece com falha.

Quinze tentativas consecutivas com falha, entre eventos, desativam o endpoint automaticamente. Qualquer tentativa bem-sucedida zera essa sequência. Reative só depois de um teste controlado funcionar, ou o endpoint voltará a falhar.

O corpo da resposta guardado no dosya é limitado a 500 caracteres. Retorne uma confirmação curta e neutra. Não copie credenciais, rastros de execução ou conteúdo privado para essa resposta.

## Envie um teste controlado

Selecione **Enviar evento de teste**. Isso cria um evento sintético `file.uploaded` com `test: true`, ID de arquivo `test_file`, nome `test.txt` e tamanho 12. Ele é enviado mesmo que o endpoint receba só outro evento. O receptor deve reconhecer a indicação de teste, sem tratar o evento como conteúdo de produção.

A notificação **Evento de teste enviado** só confirma que o teste entrou na fila. Atualize **Ver entregas**, aguarde **Sucesso** e confira se o receptor guardou exatamente um evento autenticado. As rotas de teste e reenvio manual permitem, cada uma, 20 chamadas por usuário a cada 300 segundos. A resposta 429 fornece `Retry-After`, que deve ser respeitado.

Após o teste sintético, gere um evento inofensivo que o endpoint esteja configurado para receber. Confira o espaço de trabalho e os metadados presentes nos dados do evento. Verifique se o processamento posterior ocorreu uma vez.

## Reenvie com segurança

Use **Reenviar** só após conferir se a requisição original já mudou o estado no destino. Um tempo limite ou resposta perdida pode registrar falha no dosya mesmo com sucesso no receptor. Busque primeiro pelo ID do evento, torne o processamento idempotente e agende um reenvio. **Reenvio na fila — Uma nova tentativa de entrega foi agendada.** não é o resultado final. Confira a nova linha.

Excluir o endpoint remove o histórico de entregas permanentemente, sem remover os dados já recebidos pelo receptor. Preserve evidências sem segredos antes de excluir. Renovar o segredo também é imediato e irreversível para o segredo antigo.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Configuração do Zapier no dosya para diferenciar automação gerenciada pelo Zapier de um endpoint de webhook próprio e seu registro de entregas." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Para um receptor HTTPS próprio, use Integrações → Webhooks e seus registros de entrega. A página de convite do Zapier mostrada aqui tem outro fluxo de trabalho de conexão e histórico. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Uma nova entrega de teste chega ao endpoint HTTPS correto, passa uma vez pela verificação de assinatura dos bytes originais, retorna sucesso antes do tempo limite e não duplica o efeito da operação.

## Peça ajuda com evidências correlacionadas

Informe ID do endpoint, IDs de evento/entrega, tipo do evento, horário UTC/local da tentativa, status da resposta, número de tentativas, trecho/erro sem dados sensíveis, framework do receptor e se a requisição chegou à borda e ao app. Não inclua segredo de assinatura, assinatura completa, cabeçalhos de autorização, campos privados dos dados ou credenciais.

## Guias relacionados

- [Crie um webhook](/developers/webhook-create)
- [Valide assinaturas](/developers/webhook-signatures)
- [Confira entregas](/developers/webhook-deliveries)

---
{
  "articleId": "hc-api-resume-upload-session",
  "locale": "pt-br",
  "revision": 1,
  "title": "Retome um envio interrompido pela API",
  "summary": "Retome envios em várias partes pela API usando os números registrados. Reenvie partes faltantes com segurança e conclua só depois que todas as partes esperadas de 10 MiB forem recebidas.",
  "category": "developers",
  "articleSlug": "api-resume-upload-session",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/upload/init.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/lib/upload/session-id.ts, apps/api/src/lib/upload/stale-multiparts.ts, apps/api/src/pages/api/billing/cron.ts e apps/api/src/middleware.ts. A produção não foi exercitada.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "retomar sessão de envio pela API",
    "sessões de envio da API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "777de161380dbd335869eb669a81f937c8acbe93b1faa7b2e882b985891e9179"
}
---
O dosya usa envio em várias partes acima de 50 MiB. O cliente pode pedir isso para um arquivo menor não vazio com `force_multipart: true`. Essas sessões usam partes de 10 MiB e retomam pelo número da parte enviada, não por uma posição absoluta em bytes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" alt="Quatro painéis do fluxo de trabalho: carregar status, enviar partes faltantes, aceitar com segurança uma parte repetida e concluir após todas as partes esperadas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra como carregar o status da sessão, enviar partes faltantes, aceitar com segurança uma parte repetida e concluir após todas as partes esperadas. <a class="workflow-map-full" href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-resume-upload-session-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Guarde `session_id`, o arquivo de origem, `file_size` declarado e qualquer hash do conteúdo até concluir com sucesso.
- Retome como o mesmo usuário do dosya no mesmo espaço de trabalho, com a sessão original e o arquivo inalterado. A credencial pode ser outra chave de API autorizada. Não precisa ser a chave que inicializou a sessão.
- Uma sessão pendente não iniciada pode entrar na limpeza após 10 minutos. Um envio em partes pode ser encerrado após 24 horas sem receber uma parte. O ciclo de vida de sete dias do bucket é só um último recurso. Registros de sessões concluídas ou com falha podem ser removidos após sete dias. Consulte o status, sem presumir um prazo de validade garantido.

## Etapas

1. Chame `GET /api/upload/session_id/status`. Leia `status`, `size_bytes`, `part_size`, `total_parts`, `bytes_uploaded`, `uploaded_parts`, `has_multipart` e `file_id`, se a conclusão já produziu um.
2. Se o status já indicar conclusão e houver `file_id`, verifique esse arquivo em vez de enviar mais. Para sessão ativa, calcule os inteiros faltantes de 1 até `total_parts`.
3. Posicione a leitura da origem local em `(partNumber - 1) × part_size` e envie só cada parte faltante a `PUT /api/upload/session_id/part/partNumber`. A última pode ter menos de 10 MiB.
4. Trate uma resposta bem-sucedida de parte repetida com `already_uploaded: true` como confirmação, não duplicação. Releia o status após falhas de transporte, pois o servidor pode ter salvo a parte antes de a conexão cair.
5. Envie `POST /api/upload/session_id/complete` só quando o status listar todas as partes esperadas. Se disser `Only N of M parts uploaded. Upload remaining parts before completing.`, volte a calcular as partes faltantes.
6. Exija o ID do arquivo na confirmação de conclusão. Busque os metadados e compare o tamanho final medido ou o hash configurado. Exclua o registro local de retomada só após essa verificação.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Visão geral para desenvolvedores do dosya com acessos à API e aos SDKs para retomar um envio interrompido pela API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral para desenvolvedores fornece os acessos à API e aos SDKs citados em “Retome um envio interrompido pela API”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Todos os números de partes esperados aparecem no status. A conclusão retorna a confirmação do arquivo armazenado, e uma leitura dos metadados mostra o objeto concluído. Reenviar uma parte registrada não adiciona outra parte.

## Solução de problemas

**O status está ausente ou expirou.** Inicie outra sessão só após confirmar que não é possível retomar a anterior.

**O arquivo de origem mudou localmente.** Abandone a retomada. Números de partes de uma sequência de bytes não podem concluir outra com segurança.

**A conclusão informa partes faltantes.** Confie em `uploaded_parts`, envie só as partes de números ausentes e chame a conclusão de novo. Não use `bytes_uploaded` como posição em bytes para retomar.

## Guias relacionados

- [Envie pela API](/developers/api-upload-file)
- [Início rápido da API REST](/developers/rest-api-quickstart)

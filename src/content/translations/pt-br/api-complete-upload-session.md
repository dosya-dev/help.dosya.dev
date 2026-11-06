---
{
  "articleId": "hc-api-complete-upload-session",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conclua e verifique um envio pela API",
  "summary": "Envie todas as partes, conclua a sessão uma vez, recupere uma resposta perdida pelo status e confirme o registro do arquivo retornado com segurança.",
  "category": "developers",
  "articleSlug": "api-complete-upload-session",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/part/[partNumber].ts, apps/api/src/lib/upload/stale-multiparts.ts e apps/api/src/pages/api/billing/cron.ts. Status em produção: o fluxo de conclusão revisado ainda não foi conferido de novo ao vivo.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "concluir sessão de envio pela API",
    "sessões de envio da API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "5d2c18d1e0ec1d6cd4a7b2f4bfd9d54f4696d0c8cab27bc4484864716ccc500e"
}
---
A conclusão em várias partes transforma as partes enviadas em um registro de arquivo. Só se aplica se a criação da sessão retornou um objeto `resumable` diferente de null. Um envio pequeno por PUT único termina na própria URL de envio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" alt="Quatro painéis: conferir números das partes enviadas, requisitar a conclusão, recuperar confirmação perdida pelo status e validar ID e bytes do arquivo retornado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: conferir números das partes enviadas, requisitar a conclusão, recuperar confirmação perdida pelo status e validar ID e bytes do arquivo retornado. <a class="workflow-map-full" href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-complete-upload-session-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de concluir

Envie partes a `PUT /api/upload/:sessionId/part/:partNumber`. A numeração começa em 1 e não pode passar de `total_parts`. Todo corpo que não for o último deve ter exatamente o `part_size` retornado. O último não pode ser vazio, mas pode ser menor. Hoje, cada parte tem 10 MiB, e nenhum corpo pode exceder esse limite. Repetir um número já aceito retorna `already_uploaded:true` com o ETag salvo, sem enviar os bytes de novo.

`GET /api/upload/:sessionId/status` informa `status`, `size_bytes`, `part_size`, `total_parts`, `bytes_uploaded`, a lista numérica `uploaded_parts` e `has_multipart`. Seu `file_id` fica null até concluir com sucesso.

## Etapas

1. Busque o status da sessão e compare `uploaded_parts` com cada número de 1 até `total_parts`.
2. Reenvie só as partes faltantes, mantendo exatamente `part_size` nas que não são finais. Aceite `already_uploaded:true` como sucesso de uma tentativa anterior.
3. Chame `POST /api/upload/:sessionId/complete` sem corpo JSON após todas as partes exigidas estarem presentes.
4. Guarde `file.id`, `size_bytes` real, `version`, `etag`, nome, extensão, tipo MIME, região e data e hora de criação da resposta HTTP 201.
5. Se a resposta de conclusão se perder, consulte o endpoint de status antes de repetir. `status:"complete"` e seu `file_id` diferente de null recuperam o resultado.
6. Consulte `GET /api/files/:fileId` com credencial que permita leitura ou confirme no dosya. Compare destino, nome e total real de bytes.

## Respostas de conclusão

Uma conclusão bem-sucedida em várias partes retorna `content_hash:null` e `hash_verified:false`. Esse booleano significa que as partes montadas não foram conferidas com um hash do cliente. Não indica divergência de soma de verificação.

O dosya recusa uma sessão desconhecida com `Upload session not found`. Retorna `No multipart upload in progress - upload at least one part first` se não houver envio em várias partes no armazenamento e `Only X of Y parts uploaded. Upload remaining parts before completing.` se faltarem partes. Repetir a conclusão retorna 409 `Upload session is already complete`. Uma reserva de conclusão antiga pode responder `Upload session is no longer active - start the upload again`.

Uma sessão em várias partes pendente, em envio ou com falha pode entrar na limpeza após 24 horas sem atividade. Isso não garante o horário da limpeza. Uma inicialização posterior pode agendá-la, e a rotina de cobrança por hora faz uma passagem limitada pelos dados no D1. Sessões em Durable Objects dependem de atividade posterior de membros. Como último recurso, o ciclo de vida do armazenamento cancela partes incompletas sete dias após iniciar.

Para espaços de trabalho com dados no D1, a rotina de cobrança remove sessões concluídas e com falha após sete dias. Recuperar uma resposta de conclusão perdida pelo status fica limitado a essa retenção. A limpeza citada não estabelece o mesmo prazo de retenção de registros em Durable Objects. Recupere a confirmação logo, enquanto a rota de status ainda responde. Registros pendentes têm um limite separado de 600 segundos nas limpezas. Uma vaga de transferência da credencial sem renovação é liberada após 15 minutos. Concluir libera essa vaga. A gravação final no armazenamento e no banco de dados não pode ser desfeita pela sessão de envio. Remover depois exige o fluxo comum de lixeira e exclusão permanente de arquivos.

O envio pode se tornar uma nova versão de um arquivo ativo com o mesmo nome. Use um nome de destino único se precisar de um arquivo separado.

## Resultado esperado

Uma resposta HTTP 201 identifica o arquivo concluído e informa os bytes contados das partes enviadas. Consultar o status depois retorna `status:"complete"` e o mesmo identificador de arquivo.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para concluir e verificar um envio pela API: página da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para concluir e verificar um envio pela API: página da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Envie pela API](/developers/api-upload-file)
- [Início rápido da API REST](/developers/rest-api-quickstart)

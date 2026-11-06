---
{
  "articleId": "hc-webhook-payload-versioning",
  "locale": "pt-br",
  "revision": 1,
  "title": "Trate versões dos dados de webhook",
  "summary": "Valide o envelope atual de webhook sem versão por tipo de evento. Diferencie a versão do arquivo da versão do esquema e aceite campos adicionais com segurança.",
  "category": "developers",
  "articleSlug": "webhook-payload-versioning",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas localmente em 2026-10-14 com base em apps/api/src/lib/webhooks/emit.ts, apps/api/src/lib/webhooks/events.ts, apps/api/src/lib/webhooks/is-new-version-contract.unit.test.ts, apps/api/src/lib/webhooks/share-accessed-timestamp-contract.unit.test.ts, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/api/src/lib/s3/operations/delete-object.ts. O comportamento em produção de “Trate versões dos dados de webhook” não foi exercitado. Esta revisão aguarda publicação.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "versões dos dados de webhook",
    "operações de desenvolvimento",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "952a7e2ac1afc1f6f1293c5d611309f2723f742d293f4292a0dfe4720f9bf62f"
}
---
O envelope atual de webhook do dosya não tem campo de versão do esquema. A estrutura externa estável contém `id`, `type`, `created`, `workspace_id` e `data`. Num envio, `data.version` é a versão do arquivo, não do esquema dos dados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" alt="Quatro painéis: validar o envelope atual sem versão, separar por tipo de evento, distinguir versão do arquivo e do esquema e aceitar campos adicionais." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: validar o envelope atual sem versão, separar por tipo de evento, distinguir versão do arquivo e do esquema e aceitar campos adicionais. <a class="workflow-map-full" href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Verifique a assinatura sobre o corpo bruto da requisição e interprete o JSON. Exija no nível superior `id` como string, `type` compatível, `created` numérico, `workspace_id` como string e `data` como objeto.
2. Aceite só os tipos atuais `file.uploaded`, `file.deleted` e `share.accessed`. Isole entradas malformadas ou incompatíveis em armazenamento durável, sem adivinhar o esquema. Anexe o ID do evento só se `id` no nível superior passar na validação. Caso contrário, registre um ID de rastreamento gerado pelo receptor.
3. Para `file.uploaded`, valide `file_id`, `name`, `size` em bytes, `folder_id` que aceita nulo, `version` inteiro e `is_new_version` booleano. Use a versão só para ordenar revisões do arquivo indicado.
4. Para `file.deleted`, valide `file_id`, `name` e `permanent` booleano. Mover para a lixeira envia `false`. Excluir permanentemente um arquivo ou pasta envia `true` para cada arquivo apagado.
5. Para `share.accessed`, exija `share_id`, `token` sensível, `accessed_at` e `access_type` com valor `view`, `download` ou `download_all`. Num conjunto, `view` pode ter `file_id` e `folder_id` iguais a `null`. Valide os identificadores permitidos para esse tipo de acesso, sem exigir um em todos os casos. Não grave o token em diagnósticos.
6. Ignore campos adicionais de que o receptor não precisa. Teste com uma propriedade extra e com uma obrigatória ausente. A amostra com acréscimo deve ser processada. A entrada malformada deve ser isolada de forma visível, sem efeito parcial.

Hoje não há versão de esquema para orientar o processamento. Código que exige `payload.version` rejeitará todo evento válido do dosya. Separe por `type` e isole a validação de cada evento para adicionar um contrato futuro de forma deliberada.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para versões dos dados de webhook: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para versões dos dados de webhook: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Os dados atuais passam na validação por tipo. Propriedades adicionais não interrompem o processamento, e `data.version` continua sendo a revisão do arquivo. Eventos malformados falham de forma visível, sem vazar o token de compartilhamento nem executar apenas parte do trabalho.

**Todos os dados indicam versão desconhecida.** Remova a exigência de versão de esquema no nível superior. A implementação atual não emite esse campo.

**Um campo novo causa rejeição.** Troque a igualdade estrita de objetos pela validação dos campos obrigatórios. Mantenha a verificação de tipos dos campos que o receptor usa.

## Guias relacionados

- [Início rápido da API REST](/developers/rest-api-quickstart)
- [Confira entregas de webhook](/developers/webhook-deliveries)

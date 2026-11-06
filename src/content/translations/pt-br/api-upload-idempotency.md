---
{
  "articleId": "hc-api-upload-idempotency",
  "locale": "pt-br",
  "revision": 1,
  "title": "Use chaves de idempotência nos envios pela API",
  "summary": "Proteja envios em uma requisição com chave de idempotência UUID-v4, distinga repetição de operação em curso e evite reutilizar a chave por engano para bytes diferentes.",
  "category": "developers",
  "articleSlug": "api-upload-idempotency",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/upload/file.ts, apps/api/src/lib/upload/idempotency.ts e apps/api/src/lib/upload/idempotency.unit.test.ts. Não foram criados envios em produção.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "idempotência de envios pela API",
    "sessões de envio da API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "dae4684e1ca9732a7e7890fdcd4af5d04df88fb91eeb2a021c10693462530d53"
}
---
A idempotência do dosya se aplica à rota `PUT /api/upload/file`, de envio em uma única requisição. Envie um UUID-v4 em `X-Dosya-Idempotency-Key`. Rotas de sessão em várias partes têm seu próprio contrato de retomada por número da parte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" alt="Quatro painéis do fluxo de trabalho: vincular uma chave UUID-v4, guardar a primeira confirmação 201, reconhecer repetição idêntica e parar se a chave foi reutilizada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra como vincular uma chave UUID-v4, guardar a primeira confirmação 201, reconhecer repetição idêntica e parar quando a chave foi reutilizada. <a class="workflow-map-full" href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-idempotency-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Gere um UUID v4 novo para cada envio lógico e salve-o com essa tarefa até verificar o resultado.
- Mantenha espaço de trabalho, pasta, nome bruto e `Content-Length` iguais entre tentativas. Esses valores formam a identificação da requisição.
- Antes de ativar repetição automática, o corpo da requisição precisa poder ser enviado de novo.

## Etapas

1. Crie um UUID v4, como `3fa85f64-5717-4562-b3fc-2c963f66afa6`, e associe-o ao caminho de origem local e ao destino pretendido.
2. Envie `PUT /api/upload/file?file_name=report.pdf&folder_id=folder_id` com `Content-Length` exato, chave Bearer, corpo e `X-Dosya-Idempotency-Key`.
3. No HTTP 201, guarde a confirmação do arquivo retornado. O servidor mantém o registro de idempotência concluído por 86.400 segundos. Uma repetição correspondente pode recuperar a resposta.
4. Após falha de transporte ambígua, repita a mesma requisição com a mesma chave. HTTP 200 com `X-Dosya-Idempotent-Replay: true` indica que o dosya retornou o resultado anterior sem criar outro arquivo.
5. No HTTP 409 com `Retry-After: 5`, outra requisição correspondente ainda está em curso. Aguarde e repita. Após 600 segundos, outra tentativa pode assumir uma operação em curso abandonada.
6. No 409 com código `idempotency_key_reused`, pare. A chave foi associada a outro espaço de trabalho, pasta, nome bruto ou tamanho declarado. Gere outra chave só para um novo envio lógico.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Visão geral para desenvolvedores do dosya com acessos à API e aos SDKs para usar chaves de idempotência em envios." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral para desenvolvedores fornece os acessos à API e aos SDKs citados em “Use chaves de idempotência nos envios pela API”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O primeiro envio aceito retorna 201. Repetir de forma idêntica retorna o mesmo resultado lógico com status 200 e o cabeçalho de repetição. Uma identificação da requisição diferente é recusada, sem criar dados de resultado incerto.

## Solução de problemas

**O corpo não pode ser enviado de novo.** Grave-o em um arquivo temporário antes da primeira requisição ou desative repetições automáticas.

**A resposta é 409 sem o código de reutilização.** Respeite `Retry-After: 5`. Não crie outra chave enquanto a operação original ainda puder terminar.

**Os bytes do arquivo mudaram, mas o tamanho não.** Use `X-Dosya-Sha256` para verificar a integridade e outra chave de idempotência para o novo envio lógico.

## Guias relacionados

- [Envie pela API](/developers/api-upload-file)
- [Início rápido da API REST](/developers/rest-api-quickstart)

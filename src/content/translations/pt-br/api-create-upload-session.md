---
{
  "articleId": "hc-api-create-upload-session",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie uma sessão de envio pela API REST",
  "summary": "Inicie um envio pela API REST com destino, tamanho, escopo e configuração de partes corretos. Confira a sessão retornada antes de enviar os bytes.",
  "category": "developers",
  "articleSlug": "api-create-upload-session",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/upload-page-gate.unit.test.ts e src/pages/developer/api.astro. Status em produção: as novas instruções de sessão aguardam verificação ao vivo.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "criar sessão de envio pela API",
    "sessões de envio da API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "662e0cbf577067cdc7342d42f72b5aef84fe68a81b7205fd9005e8666a93e3c7"
}
---
Crie uma sessão de envio só após conhecer o destino e os limites da credencial. A base REST é `https://api.dosya.dev/api`, e as requisições usam `Authorization: Bearer dos_…` para autenticação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" alt="Quatro painéis: escolher espaço de trabalho e pasta, enviar campos upload-init, conferir a sessão 201 e seguir por PUT único ou envio em partes de 10 MiB." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: escolher espaço de trabalho e pasta, enviar campos upload-init, conferir a sessão 201 e seguir por PUT único ou envio em partes de 10 MiB. <a class="workflow-map-full" href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Requisitos

Use uma chave **Somente envio** ou **Acesso total** que permita a interface **API REST**. Fixar a chave em um espaço de trabalho é compatível com REST, mas definir uma pasta de acesso restrito não. Chaves restritas a uma pasta são recusadas antes de executar a rota de envio.

Um envio REST comum exige `upload_files` e `access_upload` na função atual do espaço de trabalho. Só o gateway SFTP ignora a exigência de acesso à página de envios, pois sua permissão separada `access_sftp` rege essa interface. O dosya pode responder `You don't have upload permission in this workspace` ou `You don't have access to the upload page` se uma dessas permissões de função para REST faltar.

## Etapas

1. Escolha o espaço de trabalho de destino e, se o arquivo ficar dentro de uma pasta, registre o identificador `fld_…` dela.
2. Envie `POST /api/upload/init` com JSON contendo `workspace_id`, `file_name` e `file_size` em bytes. Adicione `folder_id` só para destino fora da raiz.
3. Inclua `mime_type` se conhecido. O padrão é `application/octet-stream`. `file_id` e `expected_version` servem para substituição deliberada de versão. `force_multipart` deve ser booleano.
4. Confira na resposta 201 o mesmo espaço de trabalho, nome normalizado, tamanho declarado, tipo MIME, extensão, região e um novo `session_id`.
5. Leia `resumable`: `null` significa enviar um PUT a `upload_url`. Um objeto significa usar seus valores `part_upload_url`, `complete_url` e `status_url`.
6. Guarde os detalhes da sessão junto do estado local da transferência. Só envie bytes após confirmar que o destino e o modo retornados correspondem ao envio pretendido.

## Regras e limites da requisição

O nome do arquivo é normalizado antes da validação e aceita até 255 caracteres. Informe `file_size` numérico e exato. Omiti-lo equivale a zero, e valores negativos são recusados. Se fornecido, `expected_version` deve ser um inteiro não negativo. `force_multipart:true` exige um arquivo maior que zero bytes.

Arquivos acima de 50 MiB usam várias partes automaticamente. Para um arquivo menor, você pode optar por isso com `force_multipart:true`. Sessões em várias partes usam partes de 10 MiB e informam `total_parts`. Sessões comuns menores retornam `resumable:null`.

A inicialização também confere cota de armazenamento, tamanho máximo da credencial, políticas de extensão e tamanho do espaço de trabalho, armazenamento por membro, pasta de destino, bloqueios e simultaneidade. Este endpoint não tem cabeçalho `Idempotency-Key` separado.

## Resultado esperado

A API retorna HTTP 201 com `ok:true`, `session_id` único, `upload_url`, dados normalizados do arquivo e um objeto de instruções para várias partes ou `resumable:null`. A existência da sessão não significa que o arquivo está completo.

## Solução de problemas

`workspace_id is required`, `file_name is required` e `file_size must not be negative` indicam entrada malformada. `force_multipart must be a boolean` e `force_multipart requires a file_size greater than 0` explicam erros de configuração das partes. Um 403 que menciona pasta de acesso restrito exige recriar a chave sem essa restrição incompatível com REST.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para criar sessão de envio pela API REST: página da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para criar sessão de envio pela API REST: página da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Envie pela API](/developers/api-upload-file)
- [Início rápido da API REST](/developers/rest-api-quickstart)

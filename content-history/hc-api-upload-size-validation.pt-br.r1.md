---
{
  "articleId": "hc-api-upload-size-validation",
  "locale": "pt-br",
  "revision": 1,
  "title": "Valide o tamanho do arquivo durante um envio pela API",
  "summary": "Aplique os limites aos tamanhos declarado e medido do envio. Use SHA-256 para verificar a integridade e leia o total de bytes medidos na confirmação do arquivo armazenado no dosya.",
  "category": "developers",
  "articleSlug": "api-upload-size-validation",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/upload/file.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/measured-body.ts, apps/api/src/lib/upload/extension-policy.ts, apps/api/src/lib/usage/enforce.ts e apps/api/src/middleware.ts. Não foram criados envios em produção.",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "validação de tamanho de envio pela API",
    "sessões de envio da API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "251a7cae0491712dd52977208d244bb9ebbd6fb2561d898ccd38b87d815f0c20"
}
---
O dosya confere o tamanho declarado antes de aceitar bytes e mede o corpo ao lê-lo. Envios em requisição única exigem `Content-Length` decimal. Arquivos acima de 50 MiB devem usar o fluxo de sessão de envio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" alt="Quatro painéis do fluxo de trabalho: medir a origem, escolher envio único ou retomável, conferir SHA-256 e verificar a confirmação de tamanho armazenado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra como medir a origem, escolher envio único ou retomável, conferir SHA-256 e verificar a confirmação de tamanho armazenado. <a class="workflow-map-full" href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-upload-size-validation-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Confira `max_file_size_bytes` da chave de API, a cota de armazenamento e `max_file_size_gb` do espaço de trabalho. Envios REST não aplicam limite de tamanho de arquivo por função.
- A chave deve alcançar o espaço de trabalho escolhido. A função do membro deve permitir `upload_files` e `access_upload` para esta interface de envio REST.
- Calcule um hash SHA-256 de 64 caracteres minúsculos se a identidade dos bytes de ponta a ponta for relevante.
- Trate `Content-Length` como limite, não como prova do tamanho armazenado. A confirmação final reflete os bytes recebidos.

## Etapas

1. Meça a origem antes de enviar. Use requisição única até 50 MiB e inicialize envio retomável acima disso.
2. No envio único, forneça `Content-Length` só com dígitos. Se estiver ausente ou malformado, a resposta é 411. Um valor acima de 50 MiB gera 413 com `Files over 50 MB use /api/upload/init and the resumable upload`.
3. Inclua `X-Dosya-Sha256: digest` se disponível. Divergência retorna 400 com `hash_mismatch` e os valores esperado e recebido.
4. Envie o corpo e guarde o status e o erro JSON. Um corpo medido que exceda o limite do buffer pode retornar 413 com `upload_declared_size_mismatch`.
5. Trate literalmente recusas de política: `This API key does not permit files larger than N bytes (max_file_size_bytes)`, `File exceeds the X GB size limit for this workspace` ou a resposta de cota de armazenamento.
6. No sucesso, leia o tamanho real armazenado e o ID do arquivo na confirmação, depois busque os metadados. Não recuse um envio bem-sucedido só porque chegaram menos bytes que o declarado. Decida com base no resultado medido e no hash.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Visão geral para desenvolvedores do dosya com acessos à API e aos SDKs para validar o tamanho durante um envio." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral para desenvolvedores fornece os acessos à API e aos SDKs citados em “Valide o tamanho do arquivo durante um envio pela API”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Um corpo permitido produz uma confirmação de arquivo com tamanho medido igual ao dos metadados. O SHA-256 opcional confirma os bytes. Entrada grande demais, proibida ou corrompida falha antes de virar resultado confiável.

## Solução de problemas

**O servidor retorna 411.** Informe o tamanho real em bytes decimais. Enviar em blocos numa requisição única não substitui essa exigência.

**O arquivo passa de 50 MiB.** Use `/api/upload/init`, partes de 10 MiB e a rota de conclusão.

**Os tamanhos declarado e armazenado diferem.** Use a confirmação como referência válida, compare o hash e investigue quem produziu os dados antes de continuar.

## Guias relacionados

- [Envie pela API](/developers/api-upload-file)
- [Início rápido da API REST](/developers/rest-api-quickstart)

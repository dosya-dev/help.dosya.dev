---
{
  "articleId": "hc-s3-upload-object",
  "locale": "pt-br",
  "revision": 1,
  "title": "Enviar um objeto com um cliente S3",
  "summary": "Envie um objeto pequeno pelo endpoint S3 do dosya, interprete o ETag retornado e verifique com segurança a chave, o tamanho em bytes e o comportamento ao substituir.",
  "category": "integrations",
  "articleSlug": "s3-upload-object",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local de “Enviar um objeto com um cliente S3” conforme a implementação lançada em 2026-10-14: `apps/api/src/lib/s3/operations/put-object.ts`, `apps/api/src/lib/s3/router.ts`, `apps/api/src/pages/s3/[...path].ts`, `apps/web/src/lib/integrations.ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 enviar objeto",
    "operações de cliente compatível com S3",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "78eb80c48891645d791a7c01de72b9efd82ce3e2ba7fa469a68fa014e2f51ab8"
}
---
Um `PutObject` S3 do dosya grava no bucket `{workspace-id}`, na chave configurada. Segmentos de prefixo ausentes podem virar pastas se a função do membro permitir criá-las. Enviar para uma chave de arquivo existente cria uma nova versão no dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para enviar um objeto com um cliente S3: registre o tamanho do arquivo de teste e a chave de objeto, escolha um destino seguro para substituição. Envie uma vez sem guardar segredos no histórico do shell, use o ID do espaço de trabalho como bucket. Exija HTTP 200 de PutObject, guarde o ETag retornado como comprovante do envio. Faça HEAD na mesma chave, compare tamanho armazenado e ETag." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como enviar um objeto com um cliente S3: de “Registre o tamanho do arquivo de teste e a chave de objeto, escolha um destino seguro para substituição.”, passa por “Envie uma vez sem guardar segredos no histórico do shell, use o ID do espaço de trabalho como bucket.” e “Exija HTTP 200 de PutObject, guarde o ETag retornado como comprovante do envio.” e termina em “Faça HEAD na mesma chave, compare tamanho armazenado e ETag.”. <a class="workflow-map-full" href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Use o endpoint `https://api.dosya.dev/s3`, a região `us-east-1`, o endereçamento por caminho e uma credencial S3 com escopo de envio ou acesso total. A função do membro deve permitir S3 e envios.

Comece com um objeto descartável menor que 50 MB. Requisições simples exigem `Content-Length` válido. Em vez disso, clientes podem usar o formato AWS em blocos compatível. A política de extensões do espaço de trabalho, os limites por arquivo, credencial ou função, a cota, os caminhos ocultos e os bloqueios de pasta continuam ativos.

## Etapas

1. Crie um pequeno arquivo local de teste. Registre o tamanho exato em bytes e a chave de destino, com maiúsculas e minúsculas e todos os segmentos do prefixo.
2. Confirme que o bucket é o ID do espaço de trabalho e a chave fica dentro de qualquer pasta de acesso restrito atribuída à credencial.
3. Envie uma vez com `put`, `cp` ou `PutObject` do cliente, sem guardar credenciais no histórico de comandos.
4. Exija resposta HTTP `200` e salve o `ETag` retornado. Um cabeçalho de soma de verificação só é devolvido após a verificação pelo dosya.
5. Faça `HEAD` ou uma listagem permitida da mesma chave. Compare o tamanho informado e o ETag armazenado com o resultado do envio.
6. Abra o destino no dosya e confirme que existe um arquivo. Se enviar intencionalmente para a mesma chave outra vez, confira se o número da versão aumenta.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referência para enviar um objeto com um cliente S3: visão geral do acesso compatível com S3 do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para enviar um objeto com um cliente S3: visão geral do acesso compatível com S3 do dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O objeto é armazenado uma vez na chave solicitada, com os bytes esperados. Novos prefixos aninhados só criam pastas quando permitido. Uma substituição preserva o histórico como nova versão do arquivo, em vez de criar outra linha com o mesmo nome.

As recusas exatas identificam a restrição: **API key scope 'read' cannot upload files**, **Upload not allowed**, **Creating folders is not allowed**, **Destination folder is locked**, **Object is locked**, **QuotaExceeded** ou **EntityTooLarge**. Corrija essa restrição antes de tentar de novo.

## Guias relacionados

- [Conectar um cliente S3](/integrations/s3-connect)
- [Restringir permissões S3](/developers/s3-permissions)

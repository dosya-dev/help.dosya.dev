---
{
  "articleId": "hc-s3-verify-large-transfer",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verificar uma transferência S3 grande com segurança",
  "summary": "Use envio em várias partes para um objeto grande, respeite os limites das partes e da credencial, conclua ou aborte o envio. Depois, confira o tamanho armazenado e o ETag.",
  "category": "integrations",
  "articleSlug": "s3-verify-large-transfer",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local de “Verificar uma transferência S3 grande com segurança” conforme a implementação lançada em 2026-10-14: `apps/api/src/lib/s3/operations/create-multipart.ts`, `apps/api/src/lib/s3/operations/upload-part.ts`, `apps/api/src/lib/s3/operations/complete-multipart.ts`, `packages/prod-smoke/src/rclone-config.ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito. Correção específica da unidade do limite conferida em 2026-10-22 contra apps/api/src/lib/s3/operations/upload-part.ts: MAX_BUFFERED_PART_BYTES é 50 * 1024 * 1024 bytes, portanto o limite de armazenamento temporário em memória é 50 MiB. A data de revisão do artigo completo e as capturas de tela mantêm seu escopo original. Nenhuma transferência remota foi executada.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3 verificar transferência grande",
    "detalhes de confiabilidade da conexão compatível com S3",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "663890d6711cc8e34f60ab9dc88369275ba9f5ed16db97a3a78a3fd465722d8c"
}
---
Objetos S3 grandes devem usar envio em várias partes. A configuração rclone testada do dosya passa a usar esse modo em `64Mi`. O gateway aceita partes numeradas de 1 a 10.000 e limita cada parte a 5 GiB.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para verificar uma transferência S3 grande com segurança: defina o corte em 64Mi no perfil rclone, force o envio em várias partes testado. Mantenha números de parte entre 1 e 10.000 e cada parte em até 5 GiB. Conclua só quando todas as partes tiverem ETag, senão aborte. Faça HEAD no objeto concluído e compare o tamanho, exija a contagem de bytes da origem e o ETag." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como verificar uma transferência S3 grande com segurança: de “Defina o corte em 64Mi no perfil rclone, force o envio em várias partes testado.”, passa por “Mantenha números de parte entre 1 e 10.000 e cada parte em até 5 GiB.” e “Conclua só quando todas as partes tiverem ETag, senão aborte.” e termina em “Faça HEAD no objeto concluído e compare o tamanho, exija a contagem de bytes da origem e o ETag.”. <a class="workflow-map-full" href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Registre o tamanho da origem em bytes, o bucket, a chave de destino e as configurações de envio em várias partes do cliente. Mantenha armazenamento suficiente até concluir. Os limites por arquivo da credencial e da função são avaliados quando o gateway conhece o tamanho total das partes.

Partes de até 50 MiB ficam temporariamente em memória, e há novas tentativas de gravá-las no armazenamento. Partes maiores seguem em fluxo direto, sem repetir o corpo já consumido na mesma requisição. O cliente deve reenviar a parte que falhou com o mesmo número. Aborte explicitamente envios em várias partes inacabados para liberar as partes armazenadas e a vaga de transferência simultânea.

## Etapas

1. Defina o limite para envio em várias partes abaixo do teto de transporte de uma requisição única do cliente. No rclone, use o valor lançado `upload_cutoff = 64Mi`.
2. Inicie o envio ao bucket exato do espaço de trabalho e à chave relativa à pasta de acesso restrito. Registre o ID de envio retornado sem expor credenciais.
3. Monitore as respostas de sucesso das partes e seus ETags. Mantenha os números de parte entre 1 e 10.000 e o tamanho declarado de cada parte em até 5 GiB.
4. Se uma parte falhar, repita o mesmo número. Se abandonar a transferência, envie AbortMultipartUpload, em vez de deixá-la incompleta.
5. Conclua o envio e exija resposta de sucesso de CompleteMultipartUpload. A conclusão verifica de novo o escopo, a função, a cota, o bloqueio de backup e os limites de tamanho total.
6. Use `HEAD` para comparar o `Content-Length` armazenado com os bytes da origem. Registre o ETag do envio em várias partes e baixe ou confira amostras do conteúdo quando precisar de verificação mais rigorosa.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referência para verificar uma transferência S3 grande com segurança: visão geral do acesso compatível com S3 do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para verificar uma transferência S3 grande com segurança: visão geral do acesso compatível com S3 do dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Um arquivo completo do dosya aparece na chave solicitada com a contagem de bytes da origem. O ETag é um comprovante de montagem no formato esperado de várias partes, não uma soma de verificação MD5 do arquivo inteiro.

Se a conclusão retornar **QuotaExceeded**, **EntityTooLarge**, recusa por bloqueio ou **NoSuchUpload**, não presuma que o arquivo foi gravado. Resolva a restrição, aborte qualquer envio ainda ativo e inicie uma nova sessão de envio em várias partes. A conclusão atual aplica os limites por arquivo da credencial e da função e a cota. Não aplica a configuração `max_file_size_gb` do espaço de trabalho.

## Guias relacionados

- [Conectar com ferramentas compatíveis com S3](/integrations/s3-connect)
- [Resolver problemas de acesso S3](/troubleshooting/s3)

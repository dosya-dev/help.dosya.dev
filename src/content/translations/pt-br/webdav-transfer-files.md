---
{
  "articleId": "hc-webdav-transfer-files",
  "locale": "pt-br",
  "revision": 2,
  "title": "Envie e baixe arquivos por WebDAV",
  "summary": "Envie e baixe arquivos pelo WebDAV do dosya, confira tamanhos ou somas de verificação e entenda escopos, processamento em várias partes, versões e erros de transferência.",
  "category": "integrations",
  "articleSlug": "webdav-transfer-files",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Conferido localmente com o código-fonte em 2026-10-14, em apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/usage/enforce.ts, apps/api/src/lib/versioned-write.ts e apps/api/src/pages/webdav/[...path].ts. Nenhuma transferência de arquivo foi feita em produção.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "transferência de arquivos por WebDAV",
    "operações de unidade montada WebDAV",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "6171c039e859d361fba4c8e3a7357382847ada99bf9485096bc69758d0f66d41"
}
---
O PUT do WebDAV envia para a árvore real em **All** ou para a raiz restrita. O GET baixa de caminhos reais e de visualizações inteligentes planas. **Somente leitura** baixa, mas não envia. **Somente envio** envia, mas não baixa. Um cliente que precisa conferir nos dois sentidos precisa de **Acesso total** e as permissões correspondentes do espaço de trabalho.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: escolher pasta gravável na árvore real, concluir um PUT, comparar nome, tamanho e soma de verificação e baixar bytes conhecidos com novo nome local." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: escolha pasta gravável na árvore real, conclua um PUT, compare nome, tamanho e soma de verificação e baixe bytes conhecidos com nome local novo. <a class="workflow-map-full" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Cada envio por WebDAV manda o arquivo inteiro em uma única requisição, e uma requisição pode levar no máximo cerca de 100 MB. Um arquivo maior é recusado com 413 antes de chegar ao seu espaço de trabalho. Para arquivos maiores, use o app web, o [endpoint S3](/integrations/s3-connect) com envios em várias partes ou o [rclone por S3](/integrations/rclone). O dosya exige `Content-Length` nos envios e confere a contagem real de bytes antes de confirmar. A política de extensões/tamanho do espaço de trabalho, a cota de armazenamento, os limites de tamanho de arquivo da chave ou função e os limites de simultaneidade podem recusar a transferência antes ou durante o envio dos bytes.

## Etapas

1. Monte o endpoint com rótulo do espaço de trabalho usando o e-mail do proprietário da chave e a chave de API. Abra **All** ou a raiz restrita. Escolha um destino gravável e uma amostra local com nome exclusivo.
2. Confirme que a chave e a função permitem enviar. Confira o armazenamento restante e o tamanho máximo de arquivo. Envie a amostra e aguarde o cliente receber a resposta final do PUT.
3. Atualize o destino e compare nome e tamanho na página de arquivos do dosya. Se o cliente enviar `OC-Checksum` com SHA-256/MD5 ou `Content-MD5`, o dosya recusa qualquer divergência com **Checksum mismatch: the bytes received do not match the digest the client declared**.
4. Escolha um arquivo remoto conhecido que a função possa baixar, salve-o com um novo nome local e aguarde a conclusão. O dosya aceita um intervalo de bytes por vez e retorna 206 para um download por intervalo válido.
5. Compare o tamanho baixado, calcule a soma de verificação local e compare-a com a de uma origem confiável ou da amostra enviada. Não presuma que a data de modificação exibida, sozinha, comprova que o conteúdo é idêntico.
6. Reconecte ou liste de novo uma vez para conferir persistência. Remova arquivos descartáveis só após conferir nos dois sentidos. Uma exclusão WebDAV permitida move o conteúdo na nuvem para a lixeira e revoga seus links de compartilhamento.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Visão geral do WebDAV do dosya cujo cartão Browse lista Open, edit, save files para transferências pela unidade montada." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Visão geral do WebDAV do dosya cujo cartão Browse lista Open, edit, save files para transferências pela unidade montada. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

PUT sem tamanho retorna 411. Tamanho inválido retorna 400. Recusa por política ou escopo retorna 403. Arquivo grande demais retorna 413. Cota esgotada retorna 507. Conteúdo protegido retorna 423. Recusa por uso/simultaneidade retorna 429 com `Retry-After`. Um corpo de envio menor ou maior que o declarado é recusado, e nenhum registro é criado com o tamanho errado.

Enviar para um nome existente cria a próxima versão e substitui os bytes atuais depois de passar pelas pré-condições de ETag. `If-Match` e `If-None-Match` podem retornar 412 se outro cliente mudou ou criou o alvo. Confira o estado antes de repetir uma gravação ambígua.

## Resultado esperado

O arquivo enviado aparece na pasta desejada do dosya com o tamanho declarado. A cópia baixada contém os bytes esperados e as somas de verificação comparadas coincidem. Falhas de escopo, política, bloqueio, cota, pré-condição e uso continuam distinguíveis pelo status e pela mensagem exatos.

## Guias relacionados

- [Conecte-se por WebDAV](/integrations/webdav)
- [Conecte o dosya ao Cyberduck](/integrations/webdav-cyberduck)

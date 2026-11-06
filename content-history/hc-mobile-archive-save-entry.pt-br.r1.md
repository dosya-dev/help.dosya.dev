---
{
  "articleId": "hc-mobile-archive-save-entry",
  "locale": "pt-br",
  "revision": 1,
  "title": "Salve uma entrada de um arquivo compactado pelo celular",
  "summary": "Salve uma entrada compatível de um arquivo compactado pelo dosya para celular. Escolha um destino permitido e entenda o limite de 4 GiB, os conflitos de nomes, as permissões e a cota.",
  "category": "files",
  "articleSlug": "mobile-archive-save-entry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com apps/mobile/app/file/[id]/archive.tsx, apps/mobile/app/pick-archive-destination.tsx, apps/mobile/src/archive/archiveSave.ts e apps/api/src/pages/api/files/[id]/archive/save.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "salvar entrada de arquivo compactado pelo celular",
    "ferramentas de arquivos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "8fc48fc96e9663d44e2eda6ef4880ee257f007520a5c62a603fe8a0481488523"
}
---
O dosya para celular cria um novo arquivo na nuvem a partir de uma entrada de ZIP, ISO ou IMG já armazenado. O arquivo compactado não muda, e o arquivo extraído consome armazenamento no espaço de trabalho de destino.

<figure class="help-screenshot"><a href="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho escuro em quatro etapas: entrada de arquivo compactado, seleção de Save, destino, verificação do resultado e atualização." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O fluxo de trabalho mostrado abre um arquivo compactado no celular, seleciona uma entrada, escolhe um destino, salva e reabre o resultado. <a href="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Elegibilidade e acesso**

A entrada deve usar compressão STORE ou DEFLATE e não pode estar criptografada. O tamanho descompactado não pode exceder 4 GiB. Você precisa de permissão de envio no destino, e os bytes de origem do arquivo compactado devem estar disponíveis conforme as regras de prévia. Uma origem bloqueada ou com acesso apenas para visualização pode impedir a extração, embora o endpoint não exija separadamente permissão de download.

## Etapas

1. Abra o arquivo compactado no dosya para celular e navegue até a entrada de arquivo. Linhas protegidas por senha informam **Esta entrada é protegida por senha e não pode ser aberta.** Compressão incompatível informa **Esta entrada usa um método de compressão que o app não consegue abrir.**
2. Abra a ação da linha **Salvar _filename_ no dosya**. A tela de destino se chama **Salvar em…** e identifica **Salvando _filename_ de arquivo compactado**.
3. Escolha uma pasta na qual possa enviar arquivos. Um destino com bloqueio completo, o limite da pasta raiz atribuída, falta de permissão de envio, a política de tamanho por arquivo ou armazenamento insuficiente pode impedir o salvamento.
4. Selecione **Salvar aqui** e aguarde a mensagem de sucesso **_name_ salvo no dosya**. Um conflito de nome recebe um sufixo numérico seguro em vez de substituir o arquivo existente.
5. Abra o novo arquivo no destino e compare o nome e o tamanho em bytes com a entrada do arquivo compactado.


**Falhas e recuperação**

A API pode retornar **This entry is larger than 4 GiB. Download the archive to extract it.**, **No such entry in this archive.**, **This entry's data does not match its declared size; the archive is malformed.** ou **Could not write the extracted file to storage**. Corrija o problema informado de destino, acesso, cota ou arquivo compactado e tente novamente.

Salvar uma pasta é outra operação, com várias entradas e limite de 500 arquivos elegíveis. O cancelamento ou uma falha posterior pode deixar arquivos anteriores salvos. Uma falha ao salvar uma entrada não deve criar um registro utilizável no destino. Excluir depois o arquivo extraído não remove sua entrada de origem do arquivo compactado.

## Resultado esperado

Uma entrada elegível é transmitida para a pasta selecionada como arquivo separado no dosya, recebe um nome sem conflito quando necessário e mantém o arquivo compactado de origem intacto.

## Guias relacionados

- [Navegue pelos arquivos no celular](/files/mobile-browse-files)
- [Confira arquivos duplicados](/files/review-duplicates)

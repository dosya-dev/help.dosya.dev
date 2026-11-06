---
{
  "articleId": "hc-lightroom-export-to-dosya",
  "locale": "pt-br",
  "revision": 1,
  "title": "Exporte fotos do Lightroom diretamente para o dosya",
  "summary": "Exporte fotos renderizadas do Lightroom para uma pasta escolhida no dosya, ajuste os envios simultâneos e o compartilhamento e confira o relatório final e os arquivos na nuvem.",
  "category": "integrations",
  "articleSlug": "lightroom-export-to-dosya",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom exportar para o dosya",
    "Lightroom exportação e arquivamento",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "864e01bcd51401e93bc35a26cb7fcd6632ed9ef1581db760a6fe6a96bd16b6ca"
}
---
O serviço de exportação **dosya.dev** envia JPEGs renderizados a uma pasta na nuvem sem criar uma coleção publicada persistente no Lightroom. Você pode pedir um link de compartilhamento da pasta se a criação de uma galeria de clientes estiver desativada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro etapas para exportar fotos do Lightroom ao dosya: abra Export com dosya.dev e confira o espaço de trabalho conectado. Escolha envio só à pasta e peça um link de compartilhamento apenas se necessário. Acompanhe Uploading X of N ao vivo e mantenha o Lightroom aberto até concluir. Confira o relatório final do envio, os nomes e os tamanhos dos arquivos na nuvem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Open Export with dosya.dev, verify the connected workspace.” e termina com “Reconcile the upload receipt, verify cloud filenames and sizes.” <a class="workflow-map-full" href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Escolha as fotos no Lightroom e abra Export com o serviço **dosya.dev**. Confira a conta e o espaço de trabalho conectados antes de renderizar arquivos.
2. Em **dosya options**, defina **Upload to folder**. O padrão `Lightroom Exports/<date>` substitui o token de data quando a exportação começa.
3. Deixe **Create a client gallery from this export** desativado para enviar só à pasta. Ative **Otherwise, create a share link for the folder** apenas se os destinatários precisarem de um link.
4. Confira JPEG, sRGB, dimensões e metadados de saída. Defina **Uploads at once** entre 1 e 4. O padrão do serviço é 3.
5. Selecione **Export** e acompanhe `Uploading X of N (Y in flight)`. Os nomes existentes no destino são conferidos para evitar criar silenciosamente uma versão de outro arquivo com o mesmo nome.
6. Leia qualquer relatório final `Uploaded N, failed N, not attempted N.`. Abra a pasta de destino no dosya e compare nomes, tamanhos e quantidade de itens com a seleção exportada.

**Segurança dos nomes.** Se a listagem do destino falhar, mas o erro não interromper o lote, o Lightroom avisa que só conferiu nomes do lote atual e das fotos conhecidas da galeria. Um arquivo na nuvem com o mesmo nome pode ter recebido uma nova versão.

**Novas tentativas.** Uma exportação simples não tem fila **New Photos to Publish**. Para itens com falha ou sem tentativa, corrija a causa e exporte os originais novamente. Confira primeiro a pasta na nuvem para evitar repetir um envio já realizado.

## Resultado esperado

Cada foto renderizada e enviada com sucesso aparece na pasta definida do dosya. O compartilhamento opcional gera um link. As contagens finais explicam quais itens precisam de outra tentativa.

## Guias relacionados

- [Configure a publicação no Lightroom](/integrations/lightroom-configure-publish-service)
- [Retome um envio interrompido](/uploading/progress-and-states)

---
{
  "articleId": "hc-lightroom-publish-gallery",
  "locale": "pt-br",
  "revision": 1,
  "title": "Publique uma coleção do Lightroom como galeria do dosya",
  "summary": "Publique uma coleção do Lightroom como pasta no dosya e galeria de clientes, acompanhe o progresso e confira o relatório final junto com as filas de novas tentativas.",
  "category": "integrations",
  "articleSlug": "lightroom-publish-gallery",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua e apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "publicar galeria do Lightroom",
    "publicar galerias do Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "02bca18885d48a4ae9b753943861ae4ad24a83447e99847677596b10bdce4cb7"
}
---
Publicar gera JPEGs, garante uma pasta de galeria e um link de compartilhamento, envia novos dados ou cria versões de arquivos existentes e registra os itens da galeria. Uma edição bem-sucedida vira uma nova versão do arquivo no dosya, sem duplicar, se o arquivo remoto salvo ainda existir na pasta da galeria.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para publicar uma coleção do Lightroom como galeria dosya: revise as duas filas de publicação e confira o espaço de trabalho. Clique em Publish e acompanhe o progresso de 1 a 4 envios simultâneos. Confira as contagens de publicados e novas tentativas e mantenha fotos com falha na fila. Abra a galeria em modo privado e compare ordem, capa e acesso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Revise as duas filas de publicação do Lightroom e confira o espaço de trabalho.” e termina com “Abra a galeria em modo privado e compare ordem, capa e acesso.” <a class="workflow-map-full" href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Selecione a coleção publicada do dosya e revise **New Photos to Publish** e **Modified Photos to Re-Publish**. Confirme que o serviço ativo aponta para o espaço de trabalho pretendido.
2. Abra **Edit Gallery** e confira título, favoritos, downloads, validade, remoção de metadados e senha. A primeira publicação aplica essas configurações ao criar o link.
3. Clique em **Publish**. O Lightroom mostra **Publishing N photos to dosya** e atualiza `Uploading X of N (Y in flight)`, com até 1–4 envios simultâneos conforme a configuração.
4. Mantenha o Lightroom e o catálogo abertos até a conclusão da geração das imagens, do envio e do registro na galeria. Cancelar pode deixar arquivos já enviados online e imagens posteriores ainda sem tentativa.
5. Leia o resumo `Published N, failed N, not attempted N.`, se houver, e os motivos agrupados. Fotos com falha ou sem tentativa continuam nas filas do Lightroom para um **Publish** posterior.
6. Abra a galeria em um navegador no modo privado e compare o título, a ordem, a capa, a contagem de fotos, o acesso e o funcionamento dos downloads. O primeiro item disponível vira capa se nenhuma tiver sido definida.

**Registro parcial.** Se ainda não foi possível adicionar os arquivos enviados como itens da galeria, o Lightroom informa que eles foram enviados e serão adicionados na próxima publicação. Essas fotos são marcadas em **Modified Photos to Re-Publish** quando a gravação no catálogo dá certo.

**Recuperação após exclusão.** Se um arquivo da nuvem já conhecido foi excluído ou movido para fora da pasta da galeria, a publicação envia um arquivo novo para a pasta correta, em vez de criar uma versão do registro ausente ou movido.

## Resultado esperado

As fotos processadas com sucesso aparecem como publicadas, a pasta no dosya e a galeria contêm os itens disponíveis pretendidos, e cada foto com falha ou sem tentativa continua visivelmente na fila para uma nova tentativa.

## Guias relacionados

- [Conecte um catálogo do Lightroom](/integrations/lightroom-connect-catalog)
- [Crie um link de compartilhamento](/sharing/create-link)

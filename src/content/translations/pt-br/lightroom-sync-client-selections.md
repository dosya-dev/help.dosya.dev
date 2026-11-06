---
{
  "articleId": "hc-lightroom-sync-client-selections",
  "locale": "pt-br",
  "revision": 1,
  "title": "Sincronize seleções de clientes do dosya com o Lightroom",
  "summary": "Importe favoritos dos clientes para metadados de somente leitura e coleções por cliente, adicione marcação Pick ou rótulos de cor se desejar e confira o resumo exato da sincronização.",
  "category": "integrations",
  "articleSlug": "lightroom-sync-client-selections",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Fontes revisadas localmente em 2026-10-14: apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaMetadata.lua, apps/lightroom/tests/selections_test.lua e apps/api/src/lib/galleries/limits.ts. O comportamento em produção de “Sincronizar seleções de clientes do dosya com o Lightroom” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom sincronizar seleções dos clientes",
    "seleções dos clientes no Lightroom",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "5bb0924ceef3857ef87fe7350cda33c193b303ad9598df780c82ec739b3bb351"
}
---
O comando de sincronização lê os favoritos do dosya e faz uma única gravação no catálogo do Lightroom. Atualiza os metadados da extensão e uma coleção por cliente. Se desejar, também aplica marcações Pick ou um rótulo de cor escolhido.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho em quatro etapas: escolha configurações de marcação, execute Sync client selections from dosya, leia as contagens e confira as coleções dos clientes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho em quatro etapas: escolha configurações de marcação, execute Sync client selections from dosya, leia as contagens e confira as coleções dos clientes. <a class="workflow-map-full" href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra as configurações do serviço de publicação e escolha se **Set the Pick flag** ou **Set color label** deve alterar metadados na próxima sincronização de seleções.
2. Para sincronizar uma galeria, selecione sua coleção publicada do dosya. Sem uma coleção do dosya selecionada, o comando percorre todas as coleções publicadas da extensão.
3. Escolha **Library → Plug-in Extras → Sync client selections from dosya**.
4. Aguarde a leitura dos clientes e dos IDs de arquivos de cada galeria. Uma falha de autenticação que interrompa o lote não grava nada. Falhas não fatais nas galerias aparecem no resumo final.
5. Leia **Client selections synced** e as contagens de galerias, clientes, fotos selecionadas e marcações removidas. As notas dos clientes são incluídas uma vez e limitadas a 500 unidades UTF-16.
6. Confira **dosya client selections** e suas coleções filhas `_gallery_ - _client_`. Verifique **Selected by (dosya)** e **Selection status (dosya)** em fotos representativas.

O servidor aceita até 200 clientes identificados por nome em cada galeria. A extensão salva os nomes informados pelos clientes, não identidades de contas verificadas. O campo **Selection status (dosya)** da foto é agregado: mostra `submitted` se qualquer cliente que a selecionou enviou a seleção, e `in progress` somente se nenhum enviou. Veja em quais coleções por cliente a foto está para identificar quem a selecionou. O campo agregado não atribui o envio a um cliente específico. Desmarcar fotos e sincronizar remove metadados e participações em coleções desatualizados.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referência de “Sincronizar seleções de clientes do dosya com o Lightroom”: cartão da integração com o Lightroom Classic ilustrado com uma abertura de câmera." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Sincronizar seleções de clientes do dosya com o Lightroom”: cartão da integração com o Lightroom Classic ilustrado com uma abertura de câmera. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Cada coleção contém exatamente as escolhas atuais daquele cliente. As fotos afetadas mostram metadados corretos do dosya, que são de somente leitura. Alterações opcionais de marcação Pick e rótulo de cor seguem as configurações salvas do serviço. O resumo informa seleções removidas e falhas parciais de leitura das galerias.

Ao ver **Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.**, encerre outras gravações no catálogo e tente novamente. Uma mensagem de reconexão após um erro 401 exige uma nova aprovação do Lightroom. Repetir a sincronização não reativa uma chave revogada.

## Guias relacionados

- [Ative favoritos dos clientes](/integrations/lightroom-enable-client-favourites)
- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)

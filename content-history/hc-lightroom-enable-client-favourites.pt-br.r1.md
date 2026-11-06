---
{
  "articleId": "hc-lightroom-enable-client-favourites",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ative favoritos dos clientes numa galeria do Lightroom",
  "summary": "Ative favoritos dos clientes numa galeria do Lightroom, confira os controles dos visitantes e prepare as configurações do catálogo para importar seleções depois.",
  "category": "integrations",
  "articleSlug": "lightroom-enable-client-favourites",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua e apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "ativar favoritos dos clientes no Lightroom",
    "opções de galeria do Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "cc7011f50d61fea20bf0e4bcfc61924dd2ac1f41d34748d2d901a7c93be8150b"
}
---
Favoritos são uma opção da galeria chamada **Let clients pick favourites**. Ativar essa opção muda a página dos clientes, sem importar escolhas para o Lightroom, definir marcações Pick ou atribuir rótulos de cor automaticamente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" alt="Mapa do fluxo de trabalho em quatro passos para ativar favoritos dos clientes numa galeria do Lightroom: abra Edit Gallery da coleção pretendida e confira o título. Salve a configuração de favoritos e veja se a atualização foi recusada. Escolha marcações Pick ou de cor opcionais para aplicar na sincronização. Execute Sync client selections e confira a coleção por cliente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa começa com “Abra Edit Gallery da coleção pretendida e confira o título.” e termina com “Execute Sync client selections e confira a coleção por cliente.” <a class="workflow-map-full" href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Em Publish Services, clique com o botão direito na coleção do dosya desejada e escolha **Edit Gallery**. Confira o título para não alterar outra galeria de cliente por engano.
2. Ative **Let clients pick favourites**. Numa coleção ainda não publicada, a opção aguarda a primeira publicação. Numa galeria existente, salvar aciona a atualização imediata.
3. Salve. Se o servidor recusar a mudança, o Lightroom informa `Gallery settings were not updated: <error>` e mantém o comportamento online anterior.
4. Abra a galeria no modo privado e se identifique como cliente de teste. Marque ao menos uma foto e deixe as escolhas em andamento ou envie a seleção para testar os dois estados.
5. De volta ao Lightroom, se quiser, edite **Client selections** no serviço de publicação. **Set the Pick flag** e **Set color label** controlam as marcações do catálogo durante a sincronização.
6. Selecione a coleção e execute **Library → Plug-in Extras → Sync client selections from dosya**. Confira o resumo da sincronização e a nova coleção por cliente.

**Clientes existentes.** Desativar a opção remove a interface de seleção, mas não deve ser tratado como limpeza do catálogo. Faça uma sincronização bem-sucedida enquanto ainda puder conferir o estado pretendido e remova manualmente as marcações Pick ou os rótulos de cor locais se não quiser mais mantê-los.

**Significado do envio.** O Lightroom grava `in progress` para um cliente que ainda não enviou a seleção e `submitted` quando `submitted_at` existe. Os dois estados podem incluir fotos escolhidas na coleção por cliente.

## Resultado esperado

A página dos clientes permite que visitantes identificados marquem fotos como favoritas. Uma sincronização posterior no Lightroom recupera as escolhas de teste com o cliente e o status de envio corretos.

## Guias relacionados

- [Publique uma galeria do Lightroom](/integrations/lightroom-publish-gallery)
- [Proteja um compartilhamento com senha](/sharing/password-link)

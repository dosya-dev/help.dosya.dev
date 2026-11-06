---
{
  "articleId": "hc-mobile-live-photo-view",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ver uma Live Photo no celular",
  "summary": "Reproduza uma Live Photo pareada no celular com um toque ou pressionando por 400 ms. Entenda a reprodução única sem som e por que o contexto de pareamento pode não estar disponível.",
  "category": "files",
  "articleSlug": "mobile-live-photo-view",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/stages/LivePhotoStage.tsx, apps/mobile/src/files/livePhotos.ts, apps/mobile/src/files/FileRow.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "celular ver Live Photo",
    "Visualização de mídia no celular",
    "Ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "70fc52239f115fc537bf6e5455c3a3f8a3cbd139c94507e78d1714d5829335c5"
}
---
O dosya só exibe uma Live Photo quando a linha na lista de arquivos identifica o vídeo pareado com a foto. A foto aparece imediatamente. A camada de movimento só é montada durante a reprodução.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de Live Photo: indicador Live em Files, foto estática, pressão por 400 ms ou toque em LIVE, movimento sem som e conferência do par." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de Live Photo: abra a foto pela lista de arquivos, confira o indicador **Live**, pressione por 400 ms ou toque em **LIVE**, veja o movimento sem som e confira o par. <a class="workflow-map-full" href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

A grade oculta o vídeo pareado sob a foto. A lista mostra a foto com o indicador **Live** e uma linha **Vídeo da Live Photo** recuada logo abaixo.

## Etapas

1. Abra **Arquivos** no espaço de trabalho desejado e encontre uma foto marcada como **Live**.
2. Abra a foto por essa lista para que o visualizador receba o ID do vídeo pareado.
3. Aguarde a foto carregar e mantenha a imagem pressionada por 400 milissegundos.
4. Continue pressionando para ver o movimento sem som. Ao soltar, ele pausa imediatamente.
5. Ou toque no indicador **LIVE** para reproduzir uma vez desde o início.
6. Volte à lista e confira se a foto e a linha **Vídeo da Live Photo** formam o par esperado.

### Comportamento da reprodução

O movimento não tem som nem repetição e começa do zero a cada reprodução. O reprodutor nativo detecta o fim e volta à foto automaticamente. O vídeo usa `contain`, portanto nem a foto nem o movimento são cortados para preencher a tela.

Abrir um arquivo por link direto, notificação ou resultado de busca pode não fornecer o contexto de pareamento da lista da pasta. Nesse caso, o endpoint de detalhes não contém `live_video_id`. O dosya mostra uma prévia de imagem comum, mesmo que exista um par em outro lugar no servidor.

### Movimento ausente ou incorreto

Se não houver o indicador **Live** nem a linha do vídeo pareado, confirme que os dois arquivos existem no espaço de trabalho e abra a foto pela lista da pasta. Enviar um vídeo curto separadamente não basta. A API precisa ter pareado os IDs dos arquivos.

Ao mover a foto para a lixeira pelo visualizador, aparecem **Excluir foto?** e **Excluir também o vídeo da Live Photo?** Escolha com atenção entre **Manter vídeo** e **Excluir ambos**. A escolha de exclusão é independente da reprodução.

## Resultado esperado

A foto abre imediatamente. Pressionar por 400 ms ou tocar em **LIVE** reproduz o movimento pareado uma vez, sem som. Quando você solta a imagem ou a reprodução chega ao fim, a foto reaparece. Sem par ou sem contexto de pareamento, a prévia continua sendo de uma imagem comum.

## Guias relacionados

- [Usar prévias de mídia](/files/media-preview-controls)
- [Baixar no celular](/files/mobile-download-file)

---
{
  "articleId": "hc-mobile-image-zoom-pan",
  "locale": "pt-br",
  "revision": 1,
  "title": "Zoom e deslocamento da imagem no celular",
  "summary": "Veja a imagem inteira no celular. O zoom com gesto de pinça e o deslocamento da imagem não estão disponíveis. Use Baixar ou Compartilhar… para examinar detalhes.",
  "category": "files",
  "articleSlug": "mobile-image-zoom-pan",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/ViewerChrome.tsx, apps/mobile/src/files/saveToDevice.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação. Rótulo do rodapé conferido em 2026-10-23: apps/mobile/src/viewer/ViewerActions.tsx:61 usa ringLabel de apps/mobile/src/files/downloadModel.ts:171. A ação da prévia de imagem em repouso é Baixar. ImageStage não tem uma alternativa Salvar separada. Comportamento inalterado.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "celular zoom deslocamento da imagem",
    "Visualização de mídia no celular",
    "Ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "a0e84f235c37b0f93a85ab03be601eadd15bc8d02b797a8b817e1ee1ec4551d9"
}
---
A prévia de imagens no celular usa `contain` para mostrar a imagem inteira. Ela não oferece zoom com gesto de pinça nem deslocamento da imagem por arraste. Esses gestos não revelam mais detalhes dentro do dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para examinar imagens no celular: prévia inteira, toque para ocultar controles, ausência de zoom por pinça, Download ou Share via e análise em outro app." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para examinar imagens no celular: abra a prévia inteira, oculte os controles para ter mais espaço, considere a limitação de zoom, exporte se permitido e confira os detalhes em outro app. <a class="workflow-map-full" href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Após carregar a imagem, o visualizador informa suas dimensões originais em pixels. Imagens sem restrições podem ficar em cache no disco. As restritas à visualização ou com bloqueio completo usam cache apenas na memória.

## Etapas

1. Abra a imagem e confira o nome, tipo, tamanho e indicador de bloqueio.
2. Aguarde o indicador de carregamento desaparecer e leia as dimensões medidas na linha de metadados.
3. Toque uma vez na imagem para ocultar os controles superiores e inferiores e aproveitar toda a área disponível da tela.
4. Não dependa de pinça ou arraste. A versão atual não oferece zoom nem deslocamento da imagem.
5. Se for permitido baixar, use **Baixar** ou **Mais** → **Compartilhar…** e abra a cópia local em um app de fotos com zoom detalhado.
6. Compare os detalhes examinados com o nome e as dimensões originais antes de realizar qualquer ação no arquivo na nuvem.

### Se a imagem não for decodificada

O visualizador diferencia falha de transferência e formato sem decodificador compatível. Se os bytes não forem obtidos, oferece **Tentar novamente**. Se o celular não decodificar o formato, salve e abra em um app compatível, em vez de tentar repetidamente. O Android, por exemplo, pode não decodificar TIFF ou HEIC antigo, mesmo que o dosya reconheça o arquivo como imagem.

O modo **Só leitura** desativa **Baixar** e **Compartilhar…** de propósito. Esse modo ainda pode mostrar uma prévia reduzida e permite capturas de tela. Uma imagem com bloqueio completo precisa ser desbloqueada para disponibilizar seus bytes.

### Deslizar navega entre arquivos

Se a imagem foi aberta pela lista de uma pasta, deslizar na horizontal muda para os arquivos vizinhos, sem deslocar a imagem atual. As imagens dos dois lados podem ser carregadas antes, mas só a página ativa resolve a prévia completa. Confira o arquivo atual pelo painel inferior ou pelo nome.

## Resultado esperado

O dosya mostra a imagem inteira, sem cortes, e informa as dimensões se a decodificação funcionar. O zoom detalhado exige um visualizador externo após usar **Baixar** ou **Compartilhar…** com permissão. Arquivos restritos continuam visíveis, sem um controle de exportação.

## Guias relacionados

- [Usar prévias de mídia](/files/media-preview-controls)
- [Baixar no celular](/files/mobile-download-file)

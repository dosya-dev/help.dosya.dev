---
{
  "articleId": "hc-mobile-video-playback",
  "locale": "pt-br",
  "revision": 1,
  "title": "Reproduzir um vídeo no visualizador do celular",
  "summary": "Reproduza e avance vídeos com controles nativos. Entenda a URL de fluxo de uma hora, o aviso após 15 segundos sem iniciar e como lidar com codecs incompatíveis.",
  "category": "files",
  "articleSlug": "mobile-video-playback",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/mobile/src/viewer/stages/VideoStage.tsx, apps/mobile/src/viewer/stages/VlcVideoStage.tsx, apps/mobile/src/viewer/videoSupport.ts, apps/mobile/src/viewer/useFilePreview.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "celular reprodução de vídeo",
    "Visualização de mídia no celular",
    "Ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "91b9c7fddcb1e96efdc7127a4528551dd3c49bc344a632a413e4ac9a5bab59d2"
}
---
No celular, vídeos usam os controles nativos quando o contêiner é compatível. Contêineres incompatíveis com iOS usam o libVLC integrado, se o módulo estiver disponível. As URLs de fluxo são solicitadas com validade de uma hora, permitindo continuar a reprodução além do antigo limite de cinco minutos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de vídeo no celular: abrir e aguardar o primeiro quadro, avançar com libVLC quando usado, salvar um formato incompatível se permitido e conferir imagem e som." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de vídeo no celular: abra o vídeo e aguarde o primeiro quadro, avance com libVLC quando usado, salve um formato incompatível se permitido e confira imagem e som. <a class="workflow-map-full" href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

O reprodutor nativo oferece tela cheia e imagem em imagem. No iOS, MKV, WebM, AVI, WMV, FLV, OGV, MPG, MPEG, RMVB e TS não usam o AVPlayer. No Android, o reprodutor nativo tenta primeiro. Uma origem com acesso apenas para visualização não pode usar o libVLC, pois ele não consegue anexar o cabeçalho de autenticação.

## Etapas

1. Abra o vídeo em **Arquivos** e aguarde um quadro antes de julgar a tela preta inicial.
2. Use os controles nativos de reproduzir, pausar, avançar, tela cheia ou imagem em imagem quando aparecerem.
3. No libVLC, use o botão de reprodução e toque na barra de progresso após a duração ser detectada.
4. Se **Ainda carregando** aparecer após 15 segundos sem o primeiro quadro, escolha **Repetir** com uma conexão estável.
5. Se o celular não decodificar o formato, escolha **Salvar no celular** e abra em um reprodutor compatível. Arquivos de só visualização podem não oferecer Salvar.
6. Confira a reprodução além do ponto escolhido e ouça o áudio antes de considerar o arquivo utilizável neste dispositivo.

O aviso após 15 segundos não comprova que o arquivo está corrompido. Ele cobre conexão ruim e decodificadores que não geram um quadro. Falhas do libVLC mostram **Vídeo não reproduzido** e oferecem **Repetir** ou **Salvar**, se permitido. Salvar cria uma cópia no dispositivo sem alterar o original na nuvem.

## Resultado esperado

Você consegue reproduzir vídeo e áudio de um arquivo compatível, avançar até a posição escolhida e usar os modos nativos de exibição. Se a reprodução não funcionar ou travar, há um caminho para **Repetir** ou **Salvar**, em vez de uma tela preta sem fim.

## Guias relacionados

- [Usar prévias de mídia](/files/media-preview-controls)
- [Baixar no celular](/files/mobile-download-file)

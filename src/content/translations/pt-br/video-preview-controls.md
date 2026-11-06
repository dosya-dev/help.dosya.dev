---
{
  "articleId": "hc-video-preview-controls",
  "locale": "pt-br",
  "revision": 1,
  "title": "Use os controles de prévia de vídeo",
  "summary": "Reproduza e navegue pela prévia de vídeo do dosya, entenda as diferenças de decodificação entre navegador e celular e resolva travamentos ou formatos incompatíveis com segurança.",
  "category": "files",
  "articleSlug": "video-preview-controls",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, apps/mobile/src/viewer/stages/VideoStage.tsx e apps/mobile/src/viewer/videoSupport.ts. A reprodução em produção não foi testada e nenhuma ação foi realizada em produção. Conferência pontual do código em 2026-10-23: apps/web/src/components/file-viewer.tsx, apps/web/src/components/video/video-player.tsx, packages/video-player/src/controls.ts e packages/video-player/src/player.ts. O vídeo web atual usa controles do dosya, saltos de dez segundos, velocidade de reprodução e marcadores de comentários na linha do tempo, em vez dos controles nativos do navegador. O download pelo cabeçalho ainda baixa a versão atual. Downloads históricos usam os links das linhas de versões. Data da revisão original do artigo completo mantida. Nenhuma ação de mídia em produção.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "controles de prévia de vídeo",
    "prévias de mídia e documentos",
    "ajuda do dosya",
    "armazenamento em nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "4c38cde2d79244f780b07506b654d5e832a10711ab7f1def0b873b485033fc71"
}
---
O visualizador web reproduz o vídeo armazenado com controles próprios do dosya e o suporte à decodificação de mídia do navegador. O dosya reconhece MP4, MOV, AVI, MKV, WebM, WMV e FLV pela extensão, mas a reprodução depende do navegador, do sistema operacional e do codec dentro do contêiner.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho da prévia de vídeo: abertura de um arquivo identificado, navegação, conferência da duração e download após falha de decodificação." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira se um quadro real e a duração carregaram antes de confiar na linha do tempo ou em comentários com marcação de tempo. <a class="workflow-map-full" href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/video-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/video-preview-controls-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Confira o nome e a versão selecionados no cabeçalho. Ao visualizar uma versão antiga, é ela que será reproduzida, sem voltar silenciosamente à atual.
- Mantenha largura de banda suficiente para requisições de intervalos de bytes. No celular, a URL de reprodução vale por 3.600 segundos, para que arquivos grandes não percam autorização após a janela usual de cinco minutos.
- Desbloqueie primeiro arquivos com bloqueio completo. Um arquivo em modo só visualização pode ser visto pela rota autenticada de bytes originais, mas não pode ser salvo quando a política de bloqueio proíbe downloads.

## Passo a passo

1. Abra o vídeo em **Arquivos**. Na web, o reprodutor do dosya tenta reproduzir automaticamente e oferece reprodução/pausa, linha do tempo, volume, velocidade e tela cheia. Os botões de retroceder e avançar dez segundos permitem rever trechos curtos.
2. Selecione reproduzir ou pausar, arraste a linha do tempo até uma cena conhecida e ajuste o volume ou a tela cheia. Aguarde os metadados de duração antes de considerar a linha do tempo pronta.
3. Se aparecer um marcador de comentário na linha do tempo web, selecione-o para ir ao momento marcado, pausar e abrir o comentário correspondente.
4. No celular, aguarde o primeiro quadro. A reprodução nativa mostra **Ainda carregando** após 15 segundos sem um quadro e oferece ações para tentar de novo ou salvar.
5. Se a reprodução falhar, use **Baixar** na web ou **Salvar no celular** no celular e abra a cópia local permitida em um reprodutor compatível. O botão Baixar do cabeçalho web baixa a versão atual, mesmo com uma versão antiga aberta. Para obter os bytes históricos, use o ícone de download na linha da versão no painel de detalhes de Arquivos.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visualizador de arquivos do dosya com cabeçalho e painel de detalhes disponíveis ao redor da prévia de mídia." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O cabeçalho comum do visualizador identifica o arquivo e permite recorrer ao download mesmo se o decodificador de vídeo integrado rejeitar o conteúdo. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Comportamento e erros por plataforma

Na web, aparece **Este navegador não consegue decodificar este vídeo. Baixe e abra em um reprodutor como o VLC, que decodifica tudo.** Isso significa que o navegador rejeitou o contêiner ou o codec, não que os bytes armazenados estejam corrompidos.

No iOS, a rota nativa considera MKV, WebM, AVI, WMV, FLV, OGV, MPG, MPEG, RMVB e TS incompatíveis com o AVPlayer. Uma compilação com o módulo VLC do dosya pode encaminhar arquivos elegíveis com URL pré-assinada ao VLC. Um fluxo de bytes originais em modo só visualização não pode usar essa alternativa, pois o VLC não anexa o cabeçalho de autorização exigido. O Android tenta primeiro o reprodutor nativo.

Reproduzir e navegar no vídeo não altera o armazenamento nem envia uma versão. Salvar o arquivo cria uma cópia no dispositivo que o dosya não pode remover depois.

## Resultado esperado

Um arquivo compatível exibe um quadro, uma duração finita, uma linha do tempo responsiva e controles de som funcionais. Em caso de falha de decodificação ou ao carregar o primeiro quadro, aparece uma opção de recuperação identificada, e o objeto na nuvem permanece intacto.

## Guias relacionados

- [Controles de prévia de mídia](/files/media-preview-controls)
- [Visualize arquivos](/files/preview-files)

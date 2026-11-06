---
{
  "articleId": "hc-media-preview",
  "locale": "pt-br",
  "revision": 1,
  "title": "Usar controles de prévia de imagem, áudio e vídeo",
  "summary": "Veja prévias de imagem, áudio e vídeo no dosya, use os controles reais de cada formato, entenda os limites do navegador e retome o uso sem alterar os originais.",
  "category": "files",
  "articleSlug": "media-preview-controls",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/components/file-viewer.tsx, apps/web/src/components/file-preview-image.tsx, apps/web/src/lib/helpers.ts e apps/mobile/src/viewer/useFilePreview.ts. A entrega de prévias em produção não foi testada e nenhuma ação em produção foi feita. Verificação pontual do código-fonte em 2026-10-23 em apps/web/src/components/file-viewer.tsx, apps/web/src/components/video/video-player.tsx, packages/video-player/src/controls.ts e packages/video-player/src/player.ts: o vídeo web atual usa controles do dosya, saltos de dez segundos, velocidade de reprodução e marcadores de comentários na linha do tempo, em vez da interface nativa do navegador. O download no cabeçalho ainda busca a versão atual. Downloads antigos usam links nas linhas de versões. Data da revisão original do artigo completo mantida. Nenhuma ação de mídia em produção.",
  "related": [
    "hc-preview-files",
    "hc-download-files"
  ],
  "keywords": [
    "prévia de imagem",
    "prévia de vídeo",
    "prévia de áudio",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "a5a470505b6a9468ad51ad1e05384eebca51f22220f7d06c064b28e4ec0e6545"
}
---
O dosya mostra prévias de mídia armazenada sem substituir seus bytes. Abrir a prévia pode ler o original ou uma miniatura gerada, mas reproduzir, usar zoom, buscar trechos e alternar painéis não cria uma nova versão do arquivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho do visualizador de mídia do dosya com zoom de imagem, vídeo no navegador, controles de áudio e alternativa de download do arquivo original." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha os controles do tipo de mídia atual e use Download quando o navegador não conseguir decodificar o formato armazenado. <a class="workflow-map-full" href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Abra **Arquivos** no espaço de trabalho da mídia. O alcance do acesso às pastas, as regras de itens ocultos e a exigência de senha do **bloqueio completo** continuam controlando a disponibilidade dos bytes.
- Confirme o nome, a extensão, o tamanho exibido e a versão do arquivo. O visualizador pode abrir uma versão antiga em **Versões**. Não presuma que a área central sempre mostra os bytes mais recentes.
- A reprodução no navegador depende do contêiner e do codec. O dosya reconhece imagens PNG, JPEG, GIF, WebP, AVIF, BMP, SVG, ICO, HEIC e HEIF. Reconhecer vídeo e áudio não garante que todo navegador consiga decodificar o arquivo.

## Passos

1. Selecione um arquivo de mídia em **Arquivos** para abrir o visualizador em tela cheia. Use **Arquivo anterior** e **Próximo arquivo** ou as setas esquerda e direita para percorrer os arquivos carregados.
2. Para imagens, use **Reduzir**, **Ampliar** e **Ajustar à tela**. Na web para computador, o zoom varia de 25% a 300%, em passos de 25 pontos. **Ajustar à tela** volta a 100%. Esses controles do cabeçalho ficam ocultos em telas estreitas.
3. Para vídeo, use os controles do dosya de reprodução/pausa, linha do tempo, volume, velocidade e tela cheia. O reprodutor também oferece saltos de dez segundos para trás e para frente. A reprodução inicia automaticamente quando a política do navegador permite.
4. Para áudio, use **Tocar** ou **Pausar**, a busca de trechos, os controles de 15 segundos para trás e para frente, o volume e a velocidade. Acima de 80 MiB, a análise da forma de onda é ignorada, mas uma barra simples de busca continua disponível.
5. Abra **Detalhes** para conferir tipo, região, autor do envio e tamanho. Use **Baixar** no cabeçalho para uma cópia local da versão atual. Selecionar uma prévia antiga não muda esse link. Para bytes antigos, use o ícone de download da linha da versão no painel de detalhes de Arquivos.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="PNG compatível aberto no dosya, com imagem centralizada ao lado do painel Details do arquivo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A área de imagem mantém o nome armazenado e os metadados visíveis. O zoom só muda a exibição na tela. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Erros de decodificação e privacidade

Se a decodificação de vídeo falhar, o dosya informa **Este navegador não consegue decodificar este vídeo. Baixe e abra em um reprodutor como o VLC, que decodifica tudo.** O áudio usa **Este navegador não consegue decodificar este formato de áudio. Baixe o arquivo para reproduzir em outro app.** Se a miniatura HEIC falhar, aparece o ícone do arquivo, sem alterar o original.

Requisições de prévia usam a sessão autenticada. Baixar cria uma cópia local fora dos controles de armazenamento do dosya. Excluir, revogar ou substituir na nuvem depois não remove essa cópia. Selecionar **Editar** é uma alteração separada que pode enviar uma nova versão. Não abra a edição se quiser apenas inspecionar o arquivo.

## Resultado esperado

O arquivo selecionado fica inalterado enquanto o visualizador compatível responde aos comandos de zoom, busca de trechos ou reprodução. Se a decodificação não for possível, aparece uma opção explícita de download, sem deixar a área em branco indefinidamente.

## Guias relacionados

- [Ver prévias de arquivos](/files/preview-files)
- [Baixar arquivos](/uploading/download-files)

---
{
  "articleId": "hc-desktop-unsupported-media",
  "locale": "pt-br",
  "revision": 1,
  "title": "Lide com mídia não compatível no app para computador",
  "summary": "Se a pré-visualização não abrir um arquivo de mídia no computador, use Baixar, abra a cópia salva num app compatível e confira se o objeto na nuvem continua igual.",
  "category": "desktop",
  "articleSlug": "desktop-unsupported-media",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-15 com apps/desktop/src/renderer/components/files/FileViewer.tsx, apps/desktop/src/renderer/components/files/OfficePreview.tsx e apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx. Os downloads de mídia em produção não foram repetidos.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "mídia não compatível no computador",
    "reprodução de mídia no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 6,
  "sourceHash": "4cb1bc7daa4c61cc3881f8c0c65e5f860f90a0913c6fcf70263980930638be8c"
}
---
A pré-visualização na tela pode falhar mesmo com o arquivo armazenado intacto. Baixe o objeto pelo dosya e abra a cópia salva num aplicativo compatível com o codec ou formato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para mídia não compatível no computador: ler a mensagem do visualizador, escolher Download, salvar o arquivo, abrir e conferir em outro app." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Trate a pré-visualização não compatível como um limite de renderização e use o arquivo baixado como cópia para conferência. <a class="workflow-map-full" href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-unsupported-media-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Confira o nome, a extensão, o tamanho e o espaço de trabalho do arquivo selecionado. Sua função precisa incluir `download_files`. Sem essa permissão, a ação de recuperação fica indisponível, mesmo que você veja os metadados do arquivo.

O visualizador pode mostrar **Não é possível visualizar este tipo de arquivo. Baixe o arquivo.** A conversão Office e a decodificação de vídeo e áudio também têm mensagens próprias quando a pré-visualização não é possível. Arquivos de texto acima de 2 MiB não são pré-visualizados na tela. A coloração de sintaxe se limita a 300 × 1.024 unidades de código UTF-16.

## Etapas

1. Abra o arquivo de mídia no visualizador do computador e anote a mensagem exata de pré-visualização ou decodificação, em vez de presumir que os bytes armazenados estão corrompidos.
2. Compare a extensão e o tamanho da mídia não compatível com a origem ou o comprovante esperado do envio ao dosya.
3. Selecione **Baixar** no visualizador e escolha um destino local confiável na caixa de diálogo para salvar.
4. Aguarde o aviso temporário **Baixado**, anote o caminho mostrado e use **Mostrar na pasta** se precisar.
5. Abra a cópia salva num aplicativo local compatível e teste a mídia, o documento ou o texto.
6. Volte ao dosya e confira se o caminho original na nuvem e os metadados continuam iguais após baixar.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Referência de “Lidar com mídia não compatível no app para computador”: visão geral do app dosya para computador." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Lidar com mídia não compatível no app para computador”: visão geral do app dosya para computador. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Baixar com sucesso não destrói dados: cria uma cópia local e não altera o objeto na nuvem. O app para computador não oferece a ação **Open with** nesta alternativa. Abra a cópia em outro aplicativo depois de salvar.

## Resultado esperado

A cópia local salva abre num aplicativo compatível e corresponde ao arquivo esperado. O item na nuvem fica no caminho original, pois baixar não o move, não o renomeia nem o exclui.

Se o aviso temporário disser **Erro ao baixar.**, confira `download_files`, o espaço livre em disco e a conexão. Um arquivo que também apresenta falha num aplicativo independente pode precisar de outro envio a partir de uma origem comprovadamente íntegra.

## Guias relacionados

- [Use pré-visualizações de mídia](/files/media-preview-controls)
- [Gerencie a fila de áudio](/files/audio-queue)

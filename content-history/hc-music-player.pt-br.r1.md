---
{
  "articleId": "hc-music-player",
  "locale": "pt-br",
  "revision": 1,
  "title": "Use o player de Música e a tela Tocando agora",
  "summary": "Controle a reprodução pela barra do player da Música, abra Tocando agora para ver a fila e as letras, use atalhos de teclado e veja o que muda no computador e no celular.",
  "category": "files",
  "articleSlug": "music-player",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts e apps/api/src/pages/api/upload/[sessionId]/complete.ts. Os controles de mídia da tela de bloqueio e do sistema foram conferidos só no código. As letras no player do celular não foram verificadas.",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-audio-lyrics",
    "hc-audio-keyboard-controls"
  ],
  "keywords": [
    "Tocando agora",
    "player de música",
    "A seguir",
    "fila de músicas",
    "letras",
    "repetir uma",
    "aleatório",
    "atalhos de teclado da música",
    "mini player"
  ],
  "sourceRevision": 1,
  "sourceHash": "1d445b4fe74e384c06acf7838b94915ba6a3a0c0023d77545be7ecb859337dce"
}
---
Quando uma música está tocando na Música, uma barra do player fica na parte de baixo de todas as páginas da Música. O som continua enquanto você vai para outras partes do dosya, e a linha Música na barra lateral mostra um equalizador para você encontrar o caminho de volta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-player-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-player-help-workflow-2026-12-18.webp" alt="Quatro painéis: a barra do player, a abertura de Tocando agora, a troca para A seguir e Letras e o uso de Repetir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A barra do player fica na parte de baixo de todas as páginas da Música. Tocando agora acrescenta a fila e as letras. <a class="workflow-map-full" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## A barra do player

A barra tem **Aleatório**, **Anterior**, **Tocar** ou **Pausar**, **Avançar** e **Repetir**, uma barra de progresso, um coração para Favoritos, **Letras**, **Fila** e volume. Repetir alterna entre repetir tudo, repetir uma e desativado. Anterior recomeça a música se mais de três segundos já tiverem tocado.

Selecione a capa para abrir **Tocando agora**.

## Etapas

1. Comece a tocar uma música, um álbum ou uma playlist na Música.
2. Selecione a capa na barra do player para abrir **Tocando agora**.
3. Abra a aba **A seguir** para ver a fila.
4. Abra a aba **Letras** para acompanhar a letra.
5. Use os botões de voltar e avançar 15 segundos ou a forma de onda para pular.
6. Selecione **Voltar** e confirme que a música continua tocando na barra do player.

## Letras

As letras vêm das tags do próprio arquivo da música. Letras sincronizadas rolam junto com a música. Letras simples aparecem como texto. Um arquivo .lrc separado ao lado da música não é usado. Se aparecer **Este arquivo não tem letras**, o arquivo não contém letras. Veja [Mostre letras sincronizadas ou incorporadas](/files/audio-lyrics).

## Atalhos de teclado

Funcionam nas páginas da Música quando nenhuma janela está aberta.

| Tecla | Ação |
|---|---|
| Espaço ou K | Tocar ou pausar |
| Seta para a esquerda ou para a direita | Voltar ou avançar 5 segundos |
| J ou L | Voltar ou avançar 15 segundos |
| Shift + seta para a esquerda ou para a direita | Música anterior ou seguinte |
| M | Silenciar |

## Nos apps

- **App para computador:** a barra do player aparece em todas as páginas, não só na Música, e **Abrir mini player** abre uma pequena janela separada. Não há página Tocando agora nem visualização de letras. O modo aleatório fica nas páginas de listas.
- **App para celular:** um player em tela cheia tem os modos aleatório e repetir. A Música também toca no carro com o CarPlay.

Uma música que o navegador não consegue tocar é pulada. Trocar de espaço de trabalho interrompe a reprodução e limpa a fila, porque a Música pertence a um único espaço de trabalho.

## Resultado esperado

A reprodução continua enquanto você navega, a fila em **A seguir** corresponde ao que você começou a tocar, e os atalhos respondem nas páginas da Música.

## Guias relacionados

- [Ouça suas músicas no dosya](/files/music-listen)
- [Use o teclado para controlar o áudio](/files/audio-keyboard-controls)

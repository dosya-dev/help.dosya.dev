---
{
  "articleId": "hc-music-get-started",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ouça suas músicas no dosya",
  "summary": "Abra a Música para tocar as músicas que você guarda em Arquivos, com álbuns e artistas montados a partir das tags, e veja quais formatos e pastas contam.",
  "category": "files",
  "articleSlug": "music-listen",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts e apps/api/src/pages/api/upload/[sessionId]/complete.ts. Não foi medido em produção quanto tempo uma biblioteca grande já existente leva para aparecer depois que a Música é aberta pela primeira vez.",
  "related": [
    "hc-music-playlists",
    "hc-music-albums",
    "hc-music-player",
    "hc-music-missing-songs",
    "hc-carplay-browse-library"
  ],
  "keywords": [
    "Música do dosya",
    "biblioteca de músicas",
    "tocar minhas músicas",
    "ouvir música no dosya",
    "player de música",
    "Ouvir agora",
    "formatos de áudio aceitos"
  ],
  "sourceRevision": 1,
  "sourceHash": "ae090654d5ebcf165d87b3b1ee2c9f5ba3886860c8de5d1f837b6dba7e044b1a"
}
---
A Música é um player feito com os seus arquivos. Encontramos as músicas que você guarda no dosya e montamos álbuns e artistas a partir das tags delas, então não há nada para organizar à mão. As músicas continuam onde estão em Arquivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-listen-help-workflow-2026-12-18.webp" alt="Quatro painéis: abrir a Música pela barra lateral de Arquivos, ler a introdução, navegar em Ouvir agora e tocar uma música." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A Música encontra as músicas que você já guarda em Arquivos e as agrupa pelas tags. <a class="workflow-map-full" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- A Música faz parte de todo espaço de trabalho que não é criptografado de ponta a ponta. Se aparecer **A Música não está disponível neste espaço de trabalho.**, o recurso está desativado ali. Fale com o suporte e verificamos para você.
- Sua função precisa de **Acessar Música**. As funções padrão Proprietário, Administrador, Membro e Leitor têm essa permissão.
- A Música funciona no app web, no app para computador e no app para celular. Suas playlists acompanham você entre eles e vão para o carro com o CarPlay.

## Quais músicas aparecem

- **Formatos:** MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF, WMA e MKA.
- **Pastas:** todos os arquivos de áudio do espaço de trabalho fora de Excluídos, em qualquer pasta. Você vê só as músicas que consegue abrir em Arquivos.
- **Tags:** lemos título, artista, álbum, artista do álbum, número da faixa e do disco, ano, gênero e a capa incorporada. Uma música sem a tag de título mostra o nome do arquivo.
- **Tamanho da biblioteca:** até 10.000 músicas por espaço de trabalho. Acima disso, usamos os envios mais recentes.

## Etapas

1. Na barra lateral de Arquivos, selecione **Música**. Ela fica logo abaixo do Álbum.
2. Na introdução, **Todas as suas músicas em um só lugar**, selecione **Ouvir agora**. Se você ainda não tem músicas, selecione antes **Adicionar músicas**.
3. Use as abas: **Ouvir agora**, **Playlists**, **Álbuns**, **Artistas** e **Músicas**.
4. Selecione uma música, um álbum ou uma playlist para começar a tocar.
5. Observe a barra do player na parte de baixo. A linha Música na barra lateral mostra um pequeno equalizador enquanto algo está tocando.
6. Confira **Retomar** em Ouvir agora. A música que você tocou deve aparecer primeiro.

**Adicionar músicas** envia só arquivos de áudio e os coloca numa pasta **Music** de nível superior quando você tem permissão para criar pastas. Os outros arquivos ficam de fora, com a mensagem **Deixamos de fora os arquivos que não são músicas.** Envios novos são lidos em segundos. Músicas que chegam de outra forma, como por sincronização ou SFTP, aparecem em poucos minutos.

## Ouvir agora

- **Retomar:** as seis últimas coisas que você tocou.
- **Feito para você:** **Favoritos**, **Recentes** (últimos 30 dias), **Mais tocadas** (seus últimos 30 dias) e **Tags ausentes**.
- **Playlists**, **Seus álbuns** e **Das tags das suas músicas**, cada uma com **Ver tudo**.

Uma reprodução conta depois de 30 segundos ouvindo, ou no fim de uma música mais curta.

## Resultado esperado

Suas músicas aparecem em **Músicas**, agrupadas em álbuns e artistas pelas tags, e tocam a partir de qualquer página da Música.

## Guias relacionados

- [Crie, compartilhe e ordene playlists](/files/music-playlists)
- [Use o player de Música e a tela Tocando agora](/files/music-player)
- [Corrija músicas que faltam ou estão agrupadas errado em Música](/files/music-missing-songs)
- [Navegue pela biblioteca de áudio do dosya no carro](/files/carplay-browse-library)

---
{
  "articleId": "hc-music-missing-songs",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrija músicas que faltam ou estão agrupadas errado em Música",
  "summary": "Descubra por que uma música não aparece na Música, aparece como Artista desconhecido ou cai no álbum errado, e corrija isso com a lista Tags ausentes e as tags do arquivo.",
  "category": "files",
  "articleSlug": "music-missing-songs",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts e apps/api/src/pages/api/upload/[sessionId]/complete.ts. Não foi confirmado se as tags de uma versão substituída de uma música são lidas de novo.",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-audio-troubleshoot-missing-metadata",
    "hc-restore-deleted"
  ],
  "keywords": [
    "música não aparece na Música",
    "Artista desconhecido",
    "Álbum desconhecido",
    "tags ausentes",
    "álbum errado",
    "músicas não aparecem",
    "música sumiu da biblioteca"
  ],
  "sourceRevision": 1,
  "sourceHash": "1ddb7a7eea39e3cd85eb6e7e4e8fc28de0dffe653f6942cca5749b1166c95ea0"
}
---
A Música monta a biblioteca a partir dos arquivos em Arquivos e das tags dentro deles. Quando uma música está faltando ou aparece no lugar errado, a causa quase sempre é um dos casos abaixo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" alt="Quatro painéis: conferir o formato do arquivo, abrir Tags ausentes, corrigir as tags e enviar de novo, e depois pesquisar em Músicas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A maioria das músicas que faltam e dos álbuns divididos vem das tags dentro dos arquivos. <a class="workflow-map-full" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Uma música não aparece na Música

- **O formato não é aceito.** A Música toca MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AIFF, WMA e MKA. Outros arquivos de áudio continuam em Arquivos.
- **Ela está em Excluídos.** Restaure-a e ela volta, inclusive para as playlists. Veja [Restaurar arquivos e pastas excluídos](/files/restore-deleted).
- **Você não consegue abri-la.** A Música segue o seu acesso em Arquivos. Uma pasta restrita, uma pasta bloqueada ou um arquivo oculto deixam a música fora da sua biblioteca.
- **Ela acabou de chegar.** Envios feitos pelo dosya aparecem em segundos. Arquivos adicionados por sincronização, SFTP, WebDAV, S3 ou importação aparecem em poucos minutos.
- **A biblioteca é muito grande.** Cada espaço de trabalho usa até 10.000 músicas, das mais recentes para as mais antigas.

## Etapas

1. Abra a música em Arquivos e compare a extensão dela com a lista acima.
2. Na Música, abra **Músicas** e digite parte do título ou do nome do arquivo em **Pesquisar nas suas músicas**.
3. Selecione o filtro **Tags ausentes** para ver as músicas cujas tags não encontramos ou não conseguimos ler.
4. Corrija as tags com um editor de tags no seu computador, por exemplo o do seu app de música.
5. Envie de novo o arquivo corrigido para que a Música leia as novas tags.
6. Pesquise de novo em **Músicas** e confirme que título, artista e álbum estão certos.

A Música nunca altera as tags dos seus arquivos, e **Editar álbum** também não.

## Artista desconhecido ou Álbum desconhecido

Uma música sem a tag de artista aparece em **Músicas**, mas não em **Artistas**. Cartões e páginas que precisam de um nome mostram **Artista desconhecido** ou **Álbum desconhecido**. Acrescente a tag que falta no arquivo para corrigir.

## Um álbum dividido em vários

As músicas só entram no mesmo álbum quando o nome do álbum e o artista do álbum coincidem. Um artista convidado numa faixa ou um nome de álbum um pouco diferente cria um segundo álbum. Dê a todas as faixas a mesma tag de **artista do álbum**, como a banda principal, e o mesmo nome de álbum. Letras maiúsculas e espaços extras não fazem diferença.

## Sem capa ou sem letra

Capas e letras vêm de dentro do arquivo. Incorpore a arte ou a letra com o seu editor de tags e envie o arquivo de novo. Veja [Resolva metadados de áudio ausentes](/files/audio-troubleshoot-missing-metadata).

## Resultado esperado

A música aparece em **Músicas**, fica no álbum e no artista certos e não aparece mais em **Tags ausentes**.

## Guias relacionados

- [Ouça suas músicas no dosya](/files/music-listen)
- [Crie um álbum em Música ou use os álbuns das suas tags](/files/music-albums)

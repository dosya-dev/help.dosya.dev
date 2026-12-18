---
{
  "articleId": "hc-music-albums",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie um álbum em Música ou use os álbuns das suas tags",
  "summary": "Entenda os dois tipos de álbum na Música, crie seu próprio álbum com capa e detalhes e saiba que editá-lo nunca altera os arquivos das músicas.",
  "category": "files",
  "articleSlug": "music-albums",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts e apps/api/src/pages/api/upload/[sessionId]/complete.ts. As opções de exclusão de álbum foram lidas no código do app para computador e do app para celular. As janelas desses apps não foram abertas.",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-music-missing-songs",
    "hc-audio-metadata"
  ],
  "keywords": [
    "álbum de música",
    "álbum pelas tags",
    "criar um álbum de música",
    "editar álbum",
    "capa do álbum",
    "EP",
    "single",
    "Seus álbuns"
  ],
  "sourceRevision": 1,
  "sourceHash": "3348e9251e55f7e6996cdbc8ff037a600f075390de121dafdb5ff659d7ff0d44"
}
---
A aba **Álbuns** da Música tem duas seções. Elas parecem iguais, mas funcionam de forma diferente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-albums-help-workflow-2026-12-18.webp" alt="Quatro painéis: a aba Álbuns, a criação de um álbum, a inclusão de músicas e a conferência dos detalhes do álbum." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Os álbuns das suas tags são montados para você. Seus álbuns são os que você cria e edita. <a class="workflow-map-full" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

- **Das tags das suas músicas** são montados para você a partir das tags de álbum e de artista do álbum dos seus arquivos. Não é possível editá-los, compartilhá-los nem reordená-los. Para mudar um deles, mude as tags nos próprios arquivos.
- **Seus álbuns** são álbuns que você ou alguém da equipe criou com **Novo álbum**. Você escolhe a capa, os detalhes, as músicas e quem pode ver.

## Como os álbuns das tags são agrupados

As músicas entram no mesmo álbum quando têm o mesmo nome de álbum e o mesmo artista do álbum, ou o mesmo artista quando não há artista do álbum. Letras maiúsculas e espaços extras são ignorados. As faixas aparecem na ordem do disco e da faixa. Músicas sem a tag de álbum não ficam em nenhum álbum das tags, mas continuam aparecendo em **Músicas**. Veja [Corrija músicas que faltam ou estão agrupadas errado em Música](/files/music-missing-songs).

## Etapas

1. Na Música, abra **Ouvir agora** ou **Álbuns** e selecione **Novo álbum**. Se o botão estiver acinzentado, sua função não pode criar álbuns, porque não pode criar pastas.
2. Adicione uma capa, um título e um artista.
3. Escolha um tipo: Álbum, EP, Single, Ao vivo, Mixtape ou Coletânea, e acrescente data de lançamento, gênero e descrição se quiser.
4. Adicione músicas e escolha quem pode ver: só você, pessoas escolhidas ou todos no espaço de trabalho.
5. Salve e abra o álbum em **Seus álbuns**.
6. Confira a ordem das faixas e selecione **Tocar** para confirmar a primeira música.

## O que a edição muda

**Editar álbum** muda só o álbum no dosya. As tags dentro dos arquivos das músicas continuam as mesmas, então as músicas também continuam agrupadas no álbum original das tags. Renomear um álbum também renomeia a pasta dele.

Cada álbum que você cria ganha uma pasta própria em Arquivos, dentro de **Music**, com o nome do álbum.

## Exclua um álbum

- **App web:** excluir um álbum mantém a pasta e as músicas dentro dela.
- **Apps para computador e celular:** você escolhe **Excluir álbum e manter a pasta** ou **Excluir álbum e a pasta**. A segunda opção move a pasta e as músicas para Excluídos, de onde você pode restaurá-las.

## Resultado esperado

Seu álbum aparece em **Seus álbuns** com a sua capa e a sua ordem, e os álbuns das tags continuam correspondendo às tags dos arquivos.

## Guias relacionados

- [Ouça suas músicas no dosya](/files/music-listen)
- [Crie, compartilhe e ordene playlists](/files/music-playlists)
- [Leia título e artista nos metadados de áudio](/files/audio-metadata)

---
{
  "articleId": "hc-music-playlists",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie, compartilhe e ordene playlists",
  "summary": "Crie uma playlist na Música, adicione músicas de Arquivos, reordene ou remova músicas, compartilhe com membros do espaço de trabalho e exclua a playlist sem perder músicas.",
  "category": "files",
  "articleSlug": "music-playlists",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts e apps/api/src/pages/api/upload/[sessionId]/complete.ts. Que uma música restaurada de Excluídos volta para a playlist foi deduzido das consultas, não testado.",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-music-player",
    "hc-mobile-offline-files"
  ],
  "keywords": [
    "playlist",
    "criar playlist",
    "compartilhar playlist",
    "reordenar playlist",
    "excluir playlist",
    "adicionar músicas à playlist",
    "playlist colaborativa"
  ],
  "sourceRevision": 1,
  "sourceHash": "ce51ff5a5ba80608db2e18a73d348ead50ccdd21b9c7b7d0f42810a3e4088d3d"
}
---
Uma playlist é a sua própria lista de músicas de qualquer parte do espaço de trabalho. As músicas ficam onde estão em Arquivos. Uma lista só aponta para elas, então mover ou renomear um arquivo não a estraga.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-playlists-help-workflow-2026-12-18.webp" alt="Quatro painéis: criar uma playlist, adicionar músicas de Arquivos, compartilhá-la com uma função e conferir a ordem das músicas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Uma playlist só aponta para as músicas. Os arquivos ficam onde estão em Arquivos. <a class="workflow-map-full" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Na Música, selecione **Nova playlist** em Ouvir agora ou na aba Playlists.
2. Digite um nome (até 120 caracteres) e, se quiser, uma descrição, e selecione **Criar**. A nova playlist abre.
3. Selecione **Adicionar músicas**. Pesquise na lista **Áudio em Arquivos**, marque as músicas ou use **Marcar tudo** e selecione o botão de adicionar.
4. Arraste as linhas para mudar a ordem ou use **Subir** e **Descer** no menu de uma linha.
5. Para remover uma música, abra o menu da linha e escolha **Remover da playlist**.
6. Selecione **Tocar** ou **Aleatório** e confira se a primeira música é a que você esperava.

Músicas que já estão na playlist aparecem marcadas com “Na playlist” e não podem ser adicionadas duas vezes. Uma playlist comporta até 5.000 músicas. Se ela encher, aparece **Esta playlist está cheia**.

## Compartilhe uma playlist

Playlists novas são privadas. A janela mostra **Só você vê esta playlist até compartilhá-la.** Proprietários e administradores do espaço de trabalho também não veem suas playlists privadas.

1. Abra a playlist e selecione **Compartilhar**. Só o proprietário da playlist pode compartilhá-la.
2. Adicione pessoas por nome ou e-mail ou ative **Todos neste espaço de trabalho**.
3. Dê a cada pessoa **Pode ouvir**, **Pode adicionar músicas** ou **Pode editar**.

Uma playlist pode ser compartilhada com até 100 pessoas. Não há links públicos para playlists. Quem não consegue abrir uma música em Arquivos não a vê, e a playlist informa quantas músicas estão ocultas.

Se duas pessoas alterarem a mesma playlist ao mesmo tempo, pode aparecer **Esta playlist mudou. Recarregamos, então tente de novo.** Repita a alteração na cópia atualizada.

## Renomeie ou exclua

Abra **Mais ações** na playlist. **Renomear** está disponível para o proprietário e os editores. **Excluir playlist** é só para o proprietário e pergunta **Tem certeza?** antes. Excluir uma playlist nunca exclui os arquivos das músicas.

## No celular e no computador

- **App para celular:** reordene com Subir e Descer e use **Salvar offline** para manter uma playlist no celular.
- **App para computador:** ative **Manter neste Mac** numa playlist para tocá-la sem conexão. As músicas mantidas aparecem em **Neste Mac**.

## Resultado esperado

A playlist mostra as músicas na sua ordem, as pessoas com quem você a compartilhou veem os controles certos, e os arquivos das músicas continuam intactos.

## Guias relacionados

- [Ouça suas músicas no dosya](/files/music-listen)
- [Crie um álbum em Música ou use os álbuns das suas tags](/files/music-albums)

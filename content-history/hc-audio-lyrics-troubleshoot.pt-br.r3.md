---
{
  "articleId": "hc-audio-lyrics-troubleshoot",
  "locale": "pt-br",
  "revision": 3,
  "title": "Resolva o problema de letras ausentes no áudio",
  "summary": "Recupere a aba Letras conferindo quadros ID3 do MP3, posição nos 256 KiB iniciais, codificação e falta de letras em MP4/M4A, sem editar arquivos no dosya.",
  "category": "files",
  "articleSlug": "audio-lyrics-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/use-lyrics.ts, packages/audio-player/src/tags/id3.ts, packages/audio-player/src/tags/mp4.ts e packages/audio-player/src/lyrics/lrc.ts. Metadados em produção não foram testados.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "resolver letras de áudio ausentes",
    "reprodução avançada de áudio",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "c63137cff10462c3e91772a5af787c35047f4ac6d5f4df72db35ac992241ff67"
}
---
O player web só mostra **Letras** se o analisador de metadados encontrar letra não vazia. Não é possível abrir manualmente a aba Letras se nenhum quadro compatível tiver sido lido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" alt="Diagnóstico de letras ausentes: conferir quadro de letras compatível no MP3 nos 256 KiB iniciais, enviar cópia de teste separada e reabrir Lyrics." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diagnóstico de letras ausentes: confira um quadro de letras compatível no MP3 nos 256 KiB iniciais, envie uma cópia de teste separada e reabra Lyrics. <a class="workflow-map-full" href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### Antes de começar

- Use o player do navegador nesta verificação. Os recursos podem variar por cliente.
- O dosya só lê os primeiros 256 KiB do áudio para obter metadados.
- Letras são lidas de quadros ID3 do MP3. O analisador atual de MP4/M4A não retorna letras, e o player não busca arquivo `.lrc` vizinho.

## Etapas

1. Abra o MP3 afetado no dosya e veja se **Letras** aparece ao lado de **A seguir** e das outras seções.
2. Examine uma cópia local num editor confiável de metadados. Procure um quadro ID3 `USLT`/`ULT` ou um campo `TXXX`/`TXX` cuja descrição seja `USLT`, `LYRICS` ou `UNSYNCEDLYRICS`.
3. Confirme que o quadro e o texto cabem nos metadados acessíveis nos primeiros 262.144 bytes. Uma capa grande no início pode deixar quadros posteriores fora do intervalo lido pelo dosya.
4. Salve uma cópia pequena de teste com texto UTF e um quadro de letra compatível. Envie-a com um nome claramente diferente antes de substituir uma versão existente.
5. Reabra o teste. Se **Letras** aparecer, corrija os metadados do original localmente e envie os dados corrigidos somente depois de guardar o original, caso precise dele.


### Como o texto de sincronização é interpretado

Linhas iniciadas por `[mm:ss]`, `[mm:ss.xx]` ou `[mm:ss:xx]` podem gerar marcações de tempo. São aceitos um a três dígitos de minuto e exatamente dois de segundo. Se ao menos uma marcação for lida, o dosya retorna só marcações válidas. Texto sem marcação de tempo, linhas com marcação de tempo malformada e cabeçalhos de metadados ficam de fora. Se nenhuma marcação for lida em todo o texto, toda linha não vazia aparece como texto sem sincronização, inclusive as que parecem cabeçalhos.

O dosya não tem editor de metadados de áudio no app. Reenviar o arquivo ou a versão corrigida muda o conteúdo na nuvem e pode afetar destinatários de compartilhamentos. Excluir o original depois é uma ação separada.

## Resultado esperado

Um quadro ID3 de letra compatível e acessível disponibiliza a seção **Letras** no navegador. Texto ausente ou incompatível mantém a seção oculta, enquanto a reprodução e o nome de arquivo alternativo ainda podem funcionar.

## Guias relacionados

- [Mostre letras de áudio sincronizadas](/files/audio-lyrics)
- [Confira capa e metadados de áudio](/files/audio-artwork-metadata)

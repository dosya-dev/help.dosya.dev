---
{
  "articleId": "hc-desktop-audio-lyrics",
  "locale": "pt-br",
  "revision": 2,
  "title": "Mostre letras no player de áudio do computador",
  "summary": "Leia letras incorporadas na pré-visualização de áudio do computador. Acompanhe linhas com marcações de tempo durante a reprodução e entenda por que a aba Letras pode não aparecer.",
  "category": "desktop",
  "articleSlug": "desktop-audio-lyrics",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-14 com apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/LyricsPanel.tsx, apps/desktop/src/renderer/components/files/audio/useLyrics.ts, apps/desktop/src/renderer/components/files/audio/useAudioTags.ts, packages/audio-player/src/lyrics/lrc.ts, packages/audio-player/src/tags/parse.ts e apps/desktop/tests/e2e/audio-viewer.spec.ts. Conferidas leitura inicial de 256 KiB, extração de letras só de ID3, exibição com e sem tempos, rolagem da linha ativa e ausência da aba. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "letras de áudio no computador",
    "reprodução de mídia no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "db1e6958d75fcfde8bcb6ffba1e0c376d18325fedbb3b492df56e8b53fa2aebe"
}
---
O dosya mostra letras encontradas num quadro ID3 perto do início do áudio. Não procura um arquivo `.lrc` na mesma pasta, não busca letras em serviços externos nem as extrai de metadados MP4/M4A.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp" alt="Aba Lyrics do player de áudio com linhas incorporadas com marcações de tempo que seguem a posição atual da reprodução." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A aba Lyrics lê o metadado incorporado de letra da própria faixa. Linhas com tempos são destacadas e rolam com a reprodução. <a href="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Escolha uma faixa com metadados ID3 cuja letra caiba nos primeiros **256 KiB**. O player faz uma única leitura desse intervalo inicial pela URL autorizada do conteúdo original. Se o intervalo cortar um metadado maior, o resultado pode ser parcial ou vazio. O analisador MP4/M4A pode retornar título, artista, álbum e capa, mas não letras. Nenhum metadado analisado é gravado de volta no armazenamento na nuvem.

## Etapas

1. Abra a faixa em **Arquivos** e espere os metadados carregarem.
2. Selecione a aba **Letras** ao lado de **A seguir**. Ela só aparece se houver algum texto de letra incorporado.
3. Inicie a reprodução. Linhas com marcações de tempo no estilo LRC no metadado de letra são destacadas quando a reprodução chega à marcação de tempo e rolam até o meio do painel.
4. Para letras sem marcações de tempo, leia as linhas simples em ordem. O texto sem marcações de tempo não acompanha uma linha ativa.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Contexto de arquivos do dosya no computador para escolher uma faixa com metadados de letra incorporados." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Escolha aqui o arquivo de origem com metadados. O painel de áudio não lê um arquivo auxiliar de letra separado. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A linha de letra destacada acompanha a posição de reprodução atual do elemento de áudio. Avançar ou voltar recalcula a linha ativa. Configurações de redução de movimento tornam a rolagem automática imediata em vez de suave.

## Resultado esperado

A letra incorporada aparece sem alterar o arquivo de origem. Linhas sincronizadas seguem a posição atual da reprodução. Sem marcações de tempo, a letra fica estática.

## Solução de problemas

Se **Letras** não aparecer, a leitura dos primeiros 256 KiB não encontrou texto de letra ID3 utilizável. Adicione letras a um arquivo compatível com ID3 num editor de metadados separado, envie a versão revisada conforme necessário e reabra a faixa. Um campo de letra MP4/M4A ou arquivo `.lrc` na mesma pasta não preenche este painel.

Uma falha de decodificação é diferente de um problema na análise da letra. Quando o dosya mostrar **“Este app não consegue decodificar este formato de áudio. Baixe o arquivo para reproduzi-lo em outro app.”**, baixe a faixa para reproduzir num programa que aceite seu codec.

## Guias relacionados

- [Use pré-visualizações de mídia](/files/media-preview-controls)
- [Gerencie a fila de áudio](/files/audio-queue)

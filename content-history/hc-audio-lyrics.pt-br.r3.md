---
{
  "articleId": "hc-audio-lyrics",
  "locale": "pt-br",
  "revision": 3,
  "title": "Mostre letras sincronizadas ou incorporadas",
  "summary": "Mostre letras incorporadas ao MP3 no dosya, diferencie marcações LRC de linhas sem tempo e entenda a ausência da aba Letras sem alterar o áudio.",
  "category": "files",
  "articleSlug": "audio-lyrics",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/use-lyrics.ts, apps/web/src/components/audio/lyrics-panel.tsx e packages/audio-player/src/tags/id3.ts. Metadados de áudio em produção não foram alterados. Nenhuma ação em produção foi executada.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "letras de áudio",
    "prévias de mídia e documentos",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "feee6348c42ad140f27efec00dc51234bcacce4e51269d6235d4a66420826579"
}
---
O player web lê os primeiros 262.144 bytes do áudio armazenado numa requisição de intervalo. Em MP3, pode extrair um quadro ID3 USLT ou TXXX identificado como letra. O dosya não busca um arquivo LRC separado na pasta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" alt="Fluxo de letras incorporadas: leitura de metadados de 256 KiB, aba Lyrics condicional, destaque sincronizado e texto sem sincronização." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use a aba Lyrics só se aparecer para o arquivo atual. O dosya a oculta se não encontrar letra incorporada compatível. <a class="workflow-map-full" href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Use MP3 com letra incorporada nos metadados. O analisador compartilhado reconhece ID3 no início do arquivo ou pela extensão MP3. A leitura de MP4 e M4A retorna título, artista, álbum, duração e capa, mas não letras.
- O bloco da letra precisa estar no cabeçalho de metadados do próprio arquivo. Um arquivo vizinho, como song.lrc, não é carregado pelo visualizador web.
- A visualização das letras é somente para leitura. Nenhum texto de letra é enviado, editado nem remetido a serviço externo de busca.

## Etapas

1. Abra o MP3 em **Arquivos** e aguarde a requisição de metadados. Se não houver um metadado de título, o player ainda usa o nome do arquivo.
2. Procure **Letras** ao lado de **A seguir**. A aba só aparece se houver ao menos uma linha não vazia na letra lida dos metadados.
3. Selecione **Letras** e inicie a reprodução. Conteúdo sincronizado aceita marcações de tempo iniciais como **[mm:ss]**, **[mm:ss.xx]** ou **[mm:ss:xxx]**, inclusive várias para uma mesma linha.
4. Confirme que a linha atual fica em negrito quando a reprodução passa pela marcação de tempo. O painel centraliza a linha com movimento suave ou salta sem animação se a redução de movimento estiver ativa.
5. Se não houver marcações de tempo, confira se toda linha não vazia do original aparece em ordem. As linhas ficam paradas, pois não têm marcação de tempo utilizável.
6. Troque de faixa e confira a aba. A aba Letras da faixa anterior é fechada automaticamente se a nova não tiver letras.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visualizador de arquivos do dosya usado para conferir o nome do áudio ativo antes de ler suas letras incorporadas." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confira se a letra corresponde ao arquivo ativo. Os metadados de cada faixa são obtidos e lidos separadamente. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Se as letras não aparecerem

A ausência da aba indica que os primeiros 256 KiB não tinham letras compatíveis não vazias, a requisição falhou ou o analisador do contêiner não fornece letras. Cabeçalhos como **[ar:...]** e linhas vazias com tempo são descartados. Marcações de tempo após texto comum da letra são tratadas como texto, sem sincronização.

O painel tem o estado **Este arquivo não tem letras**, mas o player normalmente oculta a aba Letras se a leitura não retornar linhas. Reprodução e fila continuam sem letras. Baixe o original e examine os metadados num editor específico se precisar confirmá-los ou adicioná-los. Uma edição fora do dosya precisa ser enviada como nova versão para aparecer aqui.

## Resultado esperado

Um metadado incorporado compatível faz a aba Letras aparecer para a faixa. Linhas sincronizadas acompanham a reprodução, as demais ficam legíveis e a ausência de metadados não interrompe o áudio nem altera o arquivo armazenado.

## Guias relacionados

- [Controles de prévia de mídia](/files/media-preview-controls)
- [Veja a prévia de arquivos](/files/preview-files)

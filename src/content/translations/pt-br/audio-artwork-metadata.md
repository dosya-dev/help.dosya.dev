---
{
  "articleId": "hc-audio-artwork-metadata",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira a capa e os metadados de áudio",
  "summary": "Confira título, artista, álbum, capa, taxa de bits e taxa de amostragem no navegador. Entenda a leitura de 256 KiB dos metadados e as alternativas de cada formato.",
  "category": "files",
  "articleSlug": "audio-artwork-metadata",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/audio/use-audio-tags.ts, apps/web/src/components/audio/audio-player.tsx, packages/audio-player/src/tags/parse.ts, packages/audio-player/src/tags/id3.ts e packages/audio-player/src/tags/mp4.ts. Mídia em produção não foi testada.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "capa e metadados de áudio",
    "reprodução avançada de áudio",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "736e287fa587d9c4e7797e096acf69af7af479598d8cca20b4df172de4eb2c7a"
}
---
O player web lê um intervalo de 256 KiB no início do áudio e interpreta os metadados incorporados reconhecidos no navegador. Não grava esses metadados de volta no dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" alt="Conferência de metadados: abrir o player web, comparar título, artista, álbum e capa, conferir a leitura inicial de 256 KiB e os dados alternativos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conferência de metadados de áudio: abra o player web, compare título, artista, álbum e capa, confira a leitura inicial de 256 KiB e os dados alternativos. <a class="workflow-map-full" href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

### Fontes de metadados compatíveis

A leitura de MP3 reconhece título, artista, álbum, capa, letras, taxa de bits e taxa de amostragem em ID3v2.2, v2.3 e v2.4. A de MP4/M4A pode fornecer título, artista, álbum, duração e capa, mas não letras, taxa de bits nem taxa de amostragem neste player. No visualizador web, todos os metadados e os dados da capa precisam estar acessíveis nos primeiros 256 KiB obtidos do arquivo. Se receber mais dados de outro cliente, o analisador compartilhado também rejeita uma capa JPEG ou PNG individual acima de 2 MiB.

## Etapas

1. Abra um áudio no visualizador de arquivos do navegador e aguarde a requisição do intervalo de metadados terminar.
2. Compare o título em destaque no player com o nome do arquivo no dosya. Sem título incorporado, o player remove a extensão e usa o restante do nome.
3. Confira as linhas de artista e álbum. Valores ausentes são omitidos. O dosya não inventa rótulos **Unknown artist** ou **Unknown album**.
4. Confira a área da capa. Se houver capa incorporada válida, ela aparece ali. Caso contrário, aparece um bloco com ícone de áudio e a extensão.
5. Leia os selos abaixo da identificação. Extensão e tamanho do arquivo estão sempre disponíveis. Taxa de bits e taxa de amostragem só aparecem se extraídas pelo analisador.


### Por que metadados corretos podem não aparecer

O visualizador web só pede os bytes `0–262143`. Uma capa grande no início pode ocupar esse intervalo, deixando um quadro ID3 ou átomo MP4 `moov` posterior indisponível. O limite separado de 2 MiB para a capa não amplia a leitura web de 256 KiB. Contêineres incompatíveis também usam dados alternativos sem aviso. O player não mostra erro de leitura de metadados, pois o áudio ainda pode tocar.

Para corrigir os metadados, edite uma cópia local num editor confiável e envie a mídia corrigida como arquivo ou versão desejada. O envio muda o conteúdo na nuvem e pode afetar quem usa a versão atual. Confira o título e a capa depois que os novos dados forem processados.

## Resultado esperado

O player mostra todos os campos compatíveis encontrados no intervalo inicial lido e usa alternativas de nome de arquivo e capa para o restante. Ler metadados não cria um objeto na nuvem nem altera o áudio.

## Guias relacionados

- [Veja a prévia de mídia](/files/media-preview-controls)
- [Resolva metadados de áudio ausentes](/files/audio-troubleshoot-missing-metadata)

---
{
  "articleId": "hc-audio-metadata",
  "locale": "pt-br",
  "revision": 1,
  "title": "Leia título e artista nos metadados de áudio",
  "summary": "Veja quais metadados de áudio o dosya lê na web, no computador e no celular, por que usa o nome do arquivo como alternativa e como resolver metadados ausentes com segurança.",
  "category": "files",
  "articleSlug": "audio-metadata",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/audio/use-audio-tags.ts, packages/audio-player/src/tags/parse.ts, packages/audio-player/src/tags/id3.ts, packages/audio-player/src/tags/mp4.ts, apps/mobile/src/player/metadata/extract.ts e apps/mobile/src/player/metadata/metadataStore.ts. Verificação em 2026-10-14. Não se testou a reprodução em produção nesta revisão.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "metadados de áudio",
    "prévias de mídia e documentos",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "013d33fbd81c62ae7e7ac336b1ef7c46bff92fee970d590471b1c89d51256d3c"
}
---
O dosya lê os metadados de áudio incorporados no cliente que abre o arquivo. Essa leitura não altera o arquivo, não grava correções nem envia os valores de volta ao registro do arquivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" alt="Fluxo de metadados de áudio: faixa aberta, campos incorporados, nome do arquivo como alternativa e limites de leitura por plataforma." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Acompanhe a faixa do título, artista, álbum e capa incorporados até os dados alternativos que o dosya mostra quando não consegue ler um metadado. <a class="workflow-map-full" href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## O que o dosya pode ler

Na web e no app para computador, o dosya pede só os primeiros 262.144 bytes (256 KiB). Reconhece metadados MP3 ID3v2.2, ID3v2.3 e ID3v2.4 e metadados da família MP4 em arquivos `.m4a`, `.mp4` ou `.m4b`. A leitura de MP3 pode fornecer título, artista, álbum, capa, letras, duração, taxa de bits e taxa de amostragem. A de MP4 pode fornecer título, artista, álbum, duração e capa. Capas incorporadas acima de 2 MiB são ignoradas tanto em MP3 com ID3 quanto na família MP4.

O app para celular lê a cópia em cache local, sem fazer requisição de metadados. Aceita a família MP4, além de `.aac` e `.alac`, mas não interpreta metadados se o arquivo em cache passar de 50 MiB. O cache dos dados extraídos usa ID do arquivo, tamanho e data e hora de alteração. Uma versão alterada ou reenviada é lida de novo.

Todo cliente usa o nome do arquivo sem extensão se não houver título incorporado. Web e computador omitem linhas de artista ou álbum ausentes. No celular, a pasta ou o nome da origem pode servir como artista na fila do player. A prévia no celular só mostra capa e metadados em cache depois que o player os extrai.

## Etapas

1. Abra **Arquivos**, escolha um áudio que sua função possa ler e desbloqueie-o antes se usar bloqueio completo de arquivo.
2. Abra a prévia ou o player. Compare título, artista e álbum com os metadados do original, sem considerar só o nome do arquivo.
3. Na web ou no computador, confira os selos abaixo do título. O dosya pode mostrar extensão em maiúsculas, tamanho e taxa de bits ou taxa de amostragem encontrada no MP3.
4. No celular, reproduza o arquivo em cache uma vez se a prévia ainda mostrar só nome ou capa genérica. Volte à prévia após a extração.
5. Se faltar campo, confira o limite da plataforma acima. Um bloco ID3 grande, metadados MP4 após os primeiros 256 KiB, capa acima de 2 MiB ou arquivo no celular acima de 50 MiB podem gerar uma alternativa válida com nome de arquivo.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Referência de prévia do dosya para localizar visualizador e detalhes do arquivo antes de comparar os metadados de áudio exibidos." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Use a entrada do visualizador mostrada aqui e compare os metadados do player com os dados originais conhecidos da faixa. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O player mostra os valores incorporados compatíveis se estiverem presentes e legíveis. Se faltarem ou não puderem ser lidos, usa alternativas sem alterar o áudio armazenado. Falha de decodificação difere de metadado ausente: na web, aparece `This browser can't decode this audio format. Download the file to play it in another app.` e, no computador, `This app can't decode this audio format. Download the file to play it in another app.`

## Resolva problemas

- **O nome do arquivo aparece no lugar do título.** Confirme que o original tem metadado de título compatível dentro do limite de leitura da plataforma.
- **Falta capa, mas aparecem metadados de texto.** Confira a imagem incorporada e mantenha-a com até 2 MiB para MP3 com ID3 ou arquivo da família MP4.
- **O celular mostra metadados antigos.** Confirme que o tamanho ou a data e hora de alteração do arquivo enviado mudou. Esses valores invalidam o cache de metadados no celular.
- **O arquivo não toca.** Baixe e use outro app quando aparecer a mensagem exata de decodificação acima. Mudar metadados não adiciona compatibilidade com codec.

## Guias relacionados

- [Controles de prévia de mídia](/files/media-preview-controls)
- [Veja a prévia de arquivos](/files/preview-files)

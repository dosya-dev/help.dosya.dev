---
{
  "articleId": "hc-media-inspect-audio-tags",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira os metadados de título e artista do áudio",
  "summary": "Confira título, artista, álbum, duração, taxa de bits e taxa de amostragem no celular. Entenda os formatos do analisador, o limite de 50 MiB e as alternativas.",
  "category": "files",
  "articleSlug": "media-inspect-audio-tags",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código em 2026-10-14: apps/mobile/src/player/metadata/extract.ts, apps/mobile/src/player/metadata/id3.ts, apps/mobile/src/player/metadata/mp4.ts e apps/mobile/src/player/InfoSheet.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "conferir metadados incorporados no áudio",
    "inspeção de metadados de mídia",
    "ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "1e7da2ee0b2a0215164bc4814351f1219b18187a9d1f85b2a28b88e9a849f3b3"
}
---
O dosya extrai metadados incorporados no áudio a partir dos bytes em cache no dispositivo. Inicie a reprodução antes de conferir o resultado. Abrir apenas os detalhes gerais do arquivo não executa o analisador de áudio.

<figure class="help-screenshot"><a href="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp"><img src="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho escuro em quatro etapas: arquivo de áudio, detalhes no visualizador, conferência de metadados e atualização." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A sequência mostra como abrir um arquivo de áudio, examinar os detalhes no visualizador, conferir título e artista e reabrir o resultado. <a href="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Caminho de metadados compatível**

O analisador no celular reconhece MP3 com ID3 e arquivos da família MP4, como M4A, M4B, MP4, AAC e ALAC. Se a extensão estiver incorreta, pode identificar o formato pelos bytes. Ele só lê o arquivo inteiro se o tamanho armazenado for de até 50 MiB. Faixas maiores são marcadas como analisadas, sem metadados incorporados, para evitar carregar uma cópia grande em base64 na memória.

## Passo a passo

1. Reproduza o áudio desejado e desbloqueado no reprodutor do dosya para celular e aguarde o início da reprodução. A extração de metadados usa a cópia em cache local e não envia seu conteúdo a um analisador separado no servidor.
2. Selecione **Dados da faixa**. O painel sempre mostra **Tamanho**, **Tipo** e **Alterado em**.
3. Quando disponíveis, compare **Artista**, **Álbum** e **Duração** com a origem. A análise de MP3 também pode adicionar **Taxa de bits** em kbps e **Taxa de amostragem** em kHz.
4. Compare o título do reprodutor. Sem título incorporado, o dosya usa o nome do arquivo sem extensão. Sem artista incorporado, a fila usa o nome da pasta de origem.
5. Após substituir uma faixa, reproduza a versão atual de novo. Os metadados em cache só são aceitos se o ID do arquivo, o tamanho em bytes, a data e hora de modificação e a versão do analisador ainda corresponderem.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Prévia no navegador do arquivo Campaign overview.png com o painel File Details visível." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Esta imagem mostra apenas a estrutura da prévia no navegador. Os metadados incorporados no áudio são conferidos pelo controle **Dados da faixa** no player do celular. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Metadados ausentes ou parciais**

Contêiner incompatível, metadados malformados ou arquivo maior que 50 MiB podem limitar o painel às propriedades do arquivo. A reprodução ainda pode informar a duração de um formato que o analisador não reconhece. MP3 com ID3 oferece mais dados técnicos. A análise da família MP4 não garante taxa de bits nem taxa de amostragem.

A captura de tela do navegador mostra a prévia comum e o painel Details, não o painel **Dados da faixa** do celular. Não espere encontrar campos de áudio incorporados nesse painel do navegador.

## Resultado esperado

O painel **Dados da faixa** no celular mostra cada metadado compatível encontrado nos bytes de áudio em cache e recorre ao nome do arquivo ou da pasta sem alterar a faixa armazenada.

## Guias relacionados

- [Abra a prévia de arquivos](/files/preview-files)
- [Veja os detalhes do arquivo](/files/file-details)

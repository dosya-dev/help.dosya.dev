---
{
  "articleId": "hc-media-troubleshoot-missing-artwork",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva a ausência da capa do álbum",
  "summary": "Recupere a capa do álbum no celular conferindo a análise iniciada pela reprodução, os contêineres compatíveis, o limite de 50 MiB do arquivo e o de 2 MiB da imagem.",
  "category": "files",
  "articleSlug": "media-troubleshoot-missing-artwork",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código em 2026-10-14: apps/mobile/src/player/metadata/extract.ts, apps/mobile/src/player/metadata/id3.ts, apps/mobile/src/player/metadata/mp4.ts e apps/mobile/src/player/InfoSheet.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "resolver ausência de capa do álbum",
    "inspeção de metadados de mídia",
    "ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "975d1b153b783dde83c3b2daeec5ce66dbf747ca6da5ab487c7c3e292184c979"
}
---
A capa do álbum só aparece quando o reprodutor no celular extrai uma imagem incorporada compatível e a grava no cache local de metadados. Não há comando no servidor para atualizar a capa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-light-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho em tema claro: reprodução da faixa atual, inspeção em Track info, validação da capa incorporada e conferência da versão corrigida." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O fluxo de trabalho da capa confere a faixa atual, consulta Track info, valida a capa incorporada e verifica a versão corrigida, sem instruções cortadas. <a class="workflow-map-full" href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-light-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Requisitos da capa**

Inicie a reprodução para o app salvar o áudio em cache e acionar a análise. São compatíveis capas ID3 em MP3 e capas em contêineres da família MP4. O arquivo de áudio completo deve ter até 50 MiB para a análise dos metadados. Capas incorporadas maiores que 2 MiB são ignoradas pelos dois tipos de analisador.

## Passo a passo

1. Reproduza a faixa desejada no app do dosya para celular. Confira se o nome do arquivo, o tamanho e a hora de modificação correspondem à versão esperada.
2. Abra **Dados da faixa**. Se título, artista ou álbum aparecerem sem a capa, a imagem pode estar ausente, grande demais, malformada ou não ter sido gravada no cache local.
3. Confira o áudio de origem em um editor de metadados confiável. Incorpore uma capa JPEG ou PNG ao contêiner compatível e mantenha a imagem com até 2 MiB.
4. Envie o áudio corrigido como a nova versão ou versão de substituição desejada. Reproduzir a versão antiga de novo não corrige bytes que nunca tiveram uma capa utilizável.
5. Reproduza a versão atual e reabra **Dados da faixa**. A chave do cache inclui o ID do arquivo, o tamanho em bytes, a data e hora de modificação e a versão do analisador. Assim, um arquivo alterado é analisado de novo.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Arquivo Campaign overview.png na prévia do navegador com File Details aberto." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O painel do navegador na imagem ajuda a conferir a identidade e a versão do arquivo. A capa do álbum é produzida pelo analisador de áudio no celular após a reprodução. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Se o ícone de nota musical continuar aparecendo**

Arquivos acima de 50 MiB não passam pela leitura completa dos metadados, por decisão do app. Arquivos em contêineres incompatíveis ainda podem ser reproduzidos, mas sem fornecer capa incorporada. Uma falha ao gravar a capa localmente preserva os metadados de texto. Por isso, título e artista podem aparecer ao lado do ícone alternativo. Remover e reinstalar o app pode limpar o cache local, mas não cria uma capa ausente no arquivo de origem.

A captura de tela da prévia no navegador não mostra um processador de capas. Use-a apenas para identificar o arquivo e a versão atuais antes de voltar ao reprodutor do celular.

## Resultado esperado

Uma faixa compatível de até 50 MiB mostra a capa JPEG ou PNG incorporada de até 2 MiB depois que a reprodução aciona uma análise local bem-sucedida.

## Guias relacionados

- [Abra a prévia de arquivos](/files/preview-files)
- [Veja os detalhes do arquivo](/files/file-details)

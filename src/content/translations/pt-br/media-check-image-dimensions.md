---
{
  "articleId": "hc-media-check-image-dimensions",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir dimensões de imagens no dosya",
  "summary": "Leia as dimensões de imagens no visualizador do celular, diferencie tamanho decodificado de metadados do servidor e não confunda uma versão derivada de HEIC com os pixels originais.",
  "category": "files",
  "articleSlug": "media-check-image-dimensions",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 em apps/mobile/src/viewer/stages/ImageStage.tsx, apps/mobile/src/viewer/viewerModel.ts e apps/mobile/src/viewer/imageSource.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "conferir dimensões de imagem",
    "detalhes da inspeção de metadados de mídia",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "85954e39fac94848b819dddf4366e835e330475a5e1e826e74dba6de06b46938"
}
---
O visualizador do dosya no celular recebe as dimensões do decodificador nativo após carregar a imagem. A API de arquivos não armazena nem retorna largura e altura para essa exibição.

<figure class="help-screenshot"><a href="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp"><img src="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho escuro de quatro passos com Files, prévia de imagem, dimensões exibidas e verificação após atualizar." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A imagem do fluxo de trabalho orienta a abrir um arquivo de mídia, comparar prévia e detalhes, confirmar as dimensões exibidas e reabrir a visualização. <a href="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Escolher um arquivo de teste confiável**

Use JPEG ou PNG para verificar as dimensões originais em pixels. O visualizador do celular pode exibir uma miniatura gerada para HEIC. Assim, a largura e a altura informadas podem descrever a versão derivada decodificada, e não o original intacto. Compare com o arquivo de origem antes de usar esses valores para impressão, design ou trabalho forense.

## Passos

1. Abra **Arquivos** no app do dosya para celular e selecione a imagem desejada. Confirme primeiro o nome e a pasta para não confundir uma versão derivada de nome parecido com o original.
2. Aguarde o carregamento terminar. O visualizador ajusta a foto inteira à área disponível, sem recortá-la para preencher a tela.
3. Leia a linha de metadados abaixo do nome. Quando o decodificador informa o tamanho natural, o dosya acrescenta um valor como **4032 x 3024** ao lado do tamanho, do tipo e da data de criação.
4. Gire o dispositivo ou use o zoom na prévia se for útil, mas não interprete o tamanho exibido na tela como uma nova contagem de pixels. Essas operações de visualização não modificam o arquivo.
5. Para uma medição crítica, baixe o original por um cliente permitido e compare suas dimensões com o resultado do visualizador.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Prévia de imagem no navegador com Campaign overview.png e painel Details aberto." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A captura mostra a estrutura comum da prévia e o painel Details. As dimensões de imagem decodificadas nesta tarefa são lidas no visualizador do dosya para celular. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Se as dimensões não aparecerem**

O rótulo de dimensões é dinâmico e só aparece quando o carregador nativo fornece os dois valores, ambos diferentes de zero. Erros de rede, decodificação, acesso ou formato incompatível podem fazer com que apenas os metadados do servidor apareçam. Reconecte-se e tente de novo, confirme que o arquivo não está oculto nem bloqueado para o membro e teste um JPEG ou PNG conhecido.

O visualizador do navegador na imagem mostra a prévia comum de arquivo e o leiaute de **Detalhes**, mas esse painel lateral contém dados de identidade e armazenamento, sem dimensões de imagem decodificadas. Para esta tarefa, use a linha de metadados do visualizador do celular.

## Resultado esperado

Após decodificar uma imagem compatível, o visualizador do celular mostra largura e altura em pixels. Ver, girar ou ampliar a imagem mantém os bytes armazenados e a versão inalterados.

## Guias relacionados

- [Ver prévias de arquivos](/files/preview-files)
- [Ver detalhes do arquivo](/files/file-details)

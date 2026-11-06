---
{
  "articleId": "hc-archive-download-entry",
  "locale": "pt-br",
  "revision": 1,
  "title": "Baixe uma entrada de um arquivo compactado",
  "summary": "Baixe um arquivo compatível de um ZIP, ISO ou IMG sem alterar o arquivo compactado armazenado e respeitando os controles de só visualização.",
  "category": "files",
  "articleSlug": "archive-download-entry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/lib/files/download-gate.ts e apps/api/src/lib/container/refusals.ts. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "baixar entrada de arquivo compactado",
    "ferramentas de arquivo compactado",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "2785e5d77e33de1a6b46b05ef77a86d1b975e62bb79e90fe8a0a1f0d3d0d158c"
}
---
Baixe só um item quando não precisar do ZIP ou da imagem de disco inteira. A operação transmite a entrada escolhida no diretório central e não altera o arquivo compactado armazenado no dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de download de entrada de arquivo compactado: selecionar um arquivo pelo índice e conferir a cópia local salva." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Selecione a linha exata do arquivo compactado, use sua ação de download e confira o arquivo local resultante em vez de baixar o contêiner. <a class="workflow-map-full" href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Requisitos

- A entrada precisa ser um arquivo com método STORE ou DEFLATE. Pastas, itens criptografados e métodos de compressão incompatíveis não podem ser transmitidos.
- O arquivo compactado precisa continuar visível e atender às regras de cópia de bytes. A rota da entrada não verifica separadamente a permissão `download_files` da função. Recusa o arquivo em modo só visualização e qualquer pasta ancestral com restrição de só visualização, bloqueio ou ocultação.
- No navegador, o download usa o destino configurado nele. O app para computador abre a janela nativa para salvar e pede o índice da entrada selecionada, não o arquivo compactado inteiro.

## Etapas

1. Abra o arquivo compactado em **Arquivos** e expanda o diretório que contém o item.
2. Selecione a linha e compare o nome exibido e o tamanho descompactado com o que pretende receber.
3. Selecione **Baixar** no cabeçalho da entrada selecionada. Se o formato não tiver prévia, use **Baixar este arquivo** no cartão alternativo.
4. No app para computador, escolha um destino local na janela do sistema. No navegador, aguarde o download terminar.
5. Abra o item salvo em um app local adequado. Confira o nome, o tamanho e o conteúdo antes de excluir ou alterar o arquivo compactado original.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Conteúdo da imagem selecionada para conferir se a entrada baixada do arquivo compactado corresponde ao nome listado e ao conteúdo visual." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Para um arquivo visual, compare o item baixado com a prévia da entrada e com a legenda de nome e tamanho dentro da prévia do arquivo compactado. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Recusas e recuperação

A requisição de download inclui `dl=1`, que verifica as regras de cópia de bytes após a aprovação da prévia. Um arquivo compactado cujo próprio modo seja só visualização retorna **This file is view-only and cannot be downloaded** com 403. Uma pasta ancestral bloqueada é ocultada por **File not found** com 404. Desbloqueie o bloqueio completo em questão ou peça a um administrador que altere o bloqueio, a ocultação ou o acesso à pasta. Reabrir a mesma URL não contorna essas regras.

Outras respostas do servidor diferenciam os erros:

- **That entry is a folder, not a file.** indica que o índice selecionado aponta para um diretório.
- **This entry is password-protected.** indica que o dosya não consegue descriptografar a entrada.
- **This entry uses … compression, which is not supported.** informa o método incompatível.
- **No such entry in this archive.** pode ocorrer quando a versão escolhida e o índice da entrada já não correspondem.
- **Archive not found in storage.** indica que os metadados existem, mas os bytes do arquivo compactado não podem ser lidos.

O uso de download é contabilizado nos limites de transferência pelo tamanho descompactado da entrada antes da transmissão. Se um limite de uso, de saída de dados ou de transferências simultâneas recusar a operação, aguarde uma transferência ativa terminar ou resolva o limite da conta e tente de novo. Um arquivo local parcial não é um resultado verificado. Remova-o e reinicie o download.

## Resultado esperado

O índice selecionado do arquivo compactado gera exatamente um arquivo local. O conteúdo corresponde à listagem e à prévia. O arquivo compactado na nuvem, seu histórico de versões e todas as outras entradas permanecem intactos.

## Guias relacionados

- [Confira arquivos compactados](/files/archive-preview)
- [Veja prévias de arquivos](/files/preview-files)

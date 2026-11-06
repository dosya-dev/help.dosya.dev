---
{
  "articleId": "hc-preview-office-document",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra a prévia de um documento do Office no dosya",
  "summary": "Abra documentos do Office compatíveis como PDFs convertidos no visualizador web, use o editor quando permitido e entenda os limites de tamanho do original e do PDF renderizado.",
  "category": "files",
  "articleSlug": "preview-office-document",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código em 2026-10-14: apps/web/src/components/office-preview.tsx, apps/web/src/components/file-viewer.tsx, apps/api/src/pages/api/files/[id]/preview-pdf.ts e apps/api/src/lib/onlyoffice/formats.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "prévia de documento do Office",
    "prévias de documentos e dados",
    "ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "4ac983cd0765d0bcd0c8604b813ab5dc0fc5471bfb144bb0c9d378b81e426c0e"
}
---
O visualizador web de **Arquivos** converte documentos do Office compatíveis em PDF quando necessário. DOCX, XLSX e PPTX são editáveis no ONLYOFFICE. DOC, XLS, PPT, ODT, ODS, ODP e RTF também usam a prévia convertida sem edição. Arquivos CSV abrem primeiro na prévia de tabela do dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho da prévia Office web: abrir arquivo compatível, aguardar Loading ou Preparing preview, ler o PDF convertido e escolher Open in editor ou Download quando adequado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho da prévia Office web: abra um arquivo compatível, aguarde Loading ou Preparing preview, leia o PDF convertido e escolha Open in editor ou Download quando adequado. <a class="workflow-map-full" href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A conversão aceita um original de até 50 MB. O componente web não incorpora PDFs convertidos maiores que 20 MB. A prévia corresponde à versão selecionada do arquivo. A conversão da versão atual fica em cache. A de uma versão antiga é temporária.

## Passo a passo

1. Abra o arquivo do Office em **Arquivos** e confira o nome e a versão no visualizador.
2. Aguarde a conclusão de **Carregando prévia…** e, se a conversão já estiver em andamento, de **Preparando prévia…**.
3. Na prévia do Office, leia um cabeçalho, um valor de planilha ou um título de slide para confirmar a versão desejada.
4. Use a barra de PDF para navegar pelas páginas. A prévia não edita o documento de origem.
5. Escolha **Abrir no editor** se o tipo de arquivo e suas permissões permitirem editar. Salvar cria uma nova versão.
6. Se o visualizador exibir o cartão do arquivo como alternativa, escolha **Baixar** e abra o original em um app compatível com o Office.

A prévia web tenta de novo duas vezes após uma resposta 503, usando o valor **Retry-After** do servidor ou 3 segundos por padrão. Falha ao buscar o arquivo, resposta sem sucesso, original acima de 50 MB ou PDF renderizado acima de 20 MB levam ao cartão do arquivo. Um original em modo só visualização ou bloqueado não é convertido em arquivo derivado retido.

## Resultado esperado

Um documento compatível e acessível aparece como PDF legível da versão escolhida. Editar é uma ação explícita separada. Falhas de tamanho, acesso ou conversão preservam a opção **Baixar** para obter o original.

## Guias relacionados

- [Abra a prévia de arquivos](/files/preview-files)
- [Examine um arquivo compactado](/files/archive-preview)

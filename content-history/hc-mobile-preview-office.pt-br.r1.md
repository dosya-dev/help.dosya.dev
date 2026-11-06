---
{
  "articleId": "hc-mobile-preview-office",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ver a prévia de um documento do Office no celular",
  "summary": "Veja prévias de arquivos do Office no celular pela conversão em PDF no servidor. Entenda o limite de 50 MiB do original e como lidar com falhas de preparo ou acesso.",
  "category": "files",
  "articleSlug": "mobile-preview-office",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/mobile/src/viewer/stages/OfficeStage.tsx, apps/mobile/src/viewer/officePreview.ts, apps/mobile/src/viewer/useFilePreview.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação. Código conferido em 2026-10-23: apps/mobile/src/files/fileUrl.ts e apps/mobile/src/viewer/useFilePreview.ts pedem preview-pdf sem parâmetro de versão histórica. A tela Versões no celular oferece restauração, sem seleção de versão para prévia. Confirmados limites de 50 * 1024 * 1024 bytes para original/PDF em apps/api/src/pages/api/files/[id]/preview-pdf.ts e apps/api/src/lib/onlyoffice/convert.ts. Removida a ilustração genérica inspecionada do fluxo de trabalho que repetia a unidade obsoleta 50 MB. Etapas mantidas. Mantida a data original da revisão do artigo completo. Nenhuma conversão em produção.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "celular prévia Office",
    "Prévias de documentos no celular",
    "Ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "c4433b46cb759bd6e9a96b6c617534e33f7bbe2246273024a8ec649a2f6c5994"
}
---
O dosya para celular pede ao servidor a conversão da versão atual dos arquivos do Office compatíveis em PDF. A prévia só permite leitura. A edição fica no editor web. Arquivos com bloqueio completo, apenas para visualização, ocultos ou inacessíveis por outros motivos não são convertidos.

Os formatos incluem DOCX, XLSX, PPTX e as famílias antigas DOC, XLS e PPT aceitas pelo serviço de conversão. O original deve ter no máximo 50 MiB (52.428.800 bytes). O PDF convertido tem o mesmo limite de 50 MiB. A conversão da versão atual pode ficar em cache. A prévia no celular pede a versão atual. Abrir o histórico de versões no celular não seleciona uma versão antiga para a prévia.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" alt="Quatro etapas para abrir um documento do Office, aguardar a conversão e resolver falhas de tamanho ou preparo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abra o arquivo atual do Office, aguarde a conversão em PDF e siga as orientações específicas de download ou nova tentativa se o preparo parar. <a class="workflow-map-full" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra **Arquivos** no espaço de trabalho desejado e selecione o documento do Office pelo nome completo.
2. Se o dosya mostrar um indicador de bloqueio, use um caminho de download permitido. A rota de conversão em PDF não aceita bytes de arquivos de origem com bloqueio completo ou apenas para visualização, mesmo após informar a senha no celular.
3. Aguarde enquanto aparece **Preparando prévia…**. O app verifica de novo a cada 3 segundos e permite 20 tentativas de preparo.
4. Quando o PDF aparecer, percorra as páginas e confira um título ou valor do documento original.
5. Se aparecer **Arquivo grande demais para visualizar. Baixe o arquivo.**, use a ação de baixar. O original ou o PDF convertido excedeu 50 MiB.
6. Se aparecer **This file type cannot be previewed** ou **Não foi possível preparar uma prévia deste arquivo.**, confira o acesso e o formato. Baixe o original ou tente novamente após a recuperação do serviço.

Uma resposta 503 significa que a conversão continua em andamento, não que o documento esteja danificado. Após 20 verificações, cerca de um minuto mais o tempo das requisições, o app para de consultar e informa que a prévia está demorando demais. Formatos incompatíveis têm orientação própria de download. Arquivos ausentes, ocultos, bloqueados e outras falhas usam a mensagem genérica de preparo.

## Resultado esperado

O documento compatível abre como um PDF legível da versão atual. Se a conversão não gerar esse PDF, a prévia termina em um estado específico de tamanho, tipo, tempo limite ou preparo e mantém o original disponível para download.

## Guias relacionados

- [Navegar pelos arquivos no celular](/files/mobile-browse-files)
- [Baixar no celular](/files/mobile-download-file)

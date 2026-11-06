---
{
  "articleId": "hc-desktop-office-preview",
  "locale": "pt-br",
  "revision": 1,
  "title": "Pré-visualize um documento Office no app para computador",
  "summary": "No app para computador, veja arquivos Office convertidos em PDF no servidor. Entenda o limite de 50 MiB do arquivo de origem e recupere a pré-visualização após erros de conversão ou rede.",
  "category": "desktop",
  "articleSlug": "desktop-office-preview",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-14 com apps/desktop/src/renderer/components/files/OfficePreview.tsx, apps/desktop/src/renderer/lib/file-type.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/convert.ts e apps/desktop/tests/e2e/office-preview.spec.ts. Conferidos formatos, limites de 50 MiB, intervalo de novas tentativas de 3 segundos, tempo limite de 20 tentativas, versões e mensagens exatas de falha. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "pré-visualização Office no computador",
    "visualizador de arquivos no computador",
    "ajuda do dosya",
    "armazenamento na nuvem no computador"
  ],
  "sourceRevision": 5,
  "sourceHash": "7fdcd5371b128691fc7b5cc81f968b257ba8c24d4bcf615a9bbc45161ec08a58"
}
---
O app para computador pede ao servidor a conversão em PDF e mostra o resultado num visualizador incorporado, somente leitura. O documento não é convertido só no seu aparelho e a pré-visualização não edita o documento de origem.

<figure class="help-screenshot"><a href="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp" alt="Fluxo de pré-visualização Office: do status de conversão no servidor ao PDF somente leitura na janela do computador." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O dosya converte um documento Office de origem elegível no servidor e incorpora o PDF temporário para leitura. <a href="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Use um arquivo DOCX, XLSX, PPTX, DOC, XLS, PPT, ODT, ODS, ODP, RTF ou CSV de até **50 MiB**. Você precisa estar conectado à conta e poder visualizar o arquivo. Não há controle de função separado para pré-visualização no computador.

## Etapas

1. Abra o arquivo Office em **Arquivos**.
2. Enquanto o servidor converte, deixe o visualizador aberto em **Preparando prévia…**. Se o serviço de conversão estiver ocupado, o app tenta novamente a cada **3 segundos**, até **20 tentativas**.
3. Leia o PDF com os controles incorporados. Esta tela é para visualizar. Use o fluxo de trabalho separado do editor do produto para alterar o conteúdo.
4. Se selecionou uma versão antiga antes de abrir o visualizador, confira as páginas dela. O cache da versão atual é separado das requisições de uma versão específica.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Área Files do dosya no computador com o documento Office de origem antes da conversão em PDF no servidor." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O PDF é uma representação para visualização. O documento Office de origem continua sendo o objeto armazenado de referência. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A URL de blob do PDF temporário é revogada ao fechar o componente. Essa limpeza só afeta o recurso local de pré-visualização, não o documento Office armazenado.

## Resultado esperado

As páginas convertidas ficam legíveis na janela do computador. O objeto original na nuvem e o histórico de versões permanecem iguais.

## Solução de problemas

Após esgotar as tentativas, o app diz **“Esta prévia está demorando demais. Baixe o arquivo.”** Um arquivo de origem acima do limite mostra **“Arquivo grande demais para visualizar. Baixe o arquivo.”**

**“Não é possível visualizar este tipo de arquivo. Baixe o arquivo.”** indica um tipo de conversão não aceito. **“Não foi possível conectar ao servidor.”** indica problema de conexão. **“Não foi possível preparar uma prévia deste arquivo.”** indica outra falha de conversão. Baixe o original se tentar de novo não gerar uma pré-visualização.

## Guias relacionados

- [Instale o app para computador](/desktop/install-and-sign-in)
- [Pré-visualize arquivos](/files/preview-files)

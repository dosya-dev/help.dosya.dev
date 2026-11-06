---
{
  "articleId": "hc-pdf-preview",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra a prévia de um PDF no dosya",
  "summary": "Abra um PDF com carregamento por intervalos de bytes, navegue, use zoom, busque e imprima. Resolva falhas de documentos corrompidos ou incompatíveis sem editar o arquivo.",
  "category": "files",
  "articleSlug": "pdf-preview",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/components/pdf-viewer/pdf-viewer.tsx, apps/web/src/components/pdf-viewer/pdf-toolbar.tsx, apps/web/src/lib/use-pdf-find.ts e apps/web/src/components/pdf-viewer/pdf-viewer.test.tsx. A entrega de PDFs em produção não foi testada e nenhuma ação foi realizada em produção.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "prévia de PDF",
    "prévias de mídia e documentos",
    "ajuda do dosya",
    "armazenamento em nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "2816d9a27e8ce4e171b909a34d17706a9a1fb764a533a54c4e2e9fd1ec74248d"
}
---
O visualizador de PDF web do dosya lê o PDF armazenado por requisições autenticadas de intervalos de bytes. Ele pede blocos de 1 MiB e desativa a busca antecipada do arquivo inteiro. Assim, documentos grandes podem exibir a primeira página sem baixar todos os bytes antes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho da prévia de PDF web com barra lateral de miniaturas, página, zoom, busca, impressão e download para recuperação." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira o total de páginas e uma página mais adiante para confirmar que o documento carregou além da capa. <a class="workflow-map-full" href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Abra um PDF em **Arquivos** e confira o nome, o tamanho e a versão selecionada. O componente de PDF reinicia a página e o zoom quando o arquivo ou a versão muda.
- Desbloqueie arquivos com bloqueio completo antes de solicitar os bytes. Participação no espaço de trabalho, alcance nas pastas, regras de arquivos ocultos e acesso de leitura continuam valendo.
- Formulários interativos, scripts, assinaturas e cores exatas de impressão podem se comportar de forma diferente do que em um app específico de PDF. Baixe o original quando esses recursos forem decisivos.

## Passo a passo

1. Aguarde o indicador de carregamento sumir e confira se a barra mostra a página **1 / _total_**.
2. Digite um número em **Número da página** e pressione Enter ou saia do campo. O dosya lê o inteiro inicial: `2.9` leva à página 2. O resultado fica limitado entre 1 e a última página. Sem inteiro inicial, o campo volta à página atual.
3. Selecione **Mostrar ou ocultar barra lateral** para ver as miniaturas. A preferência da barra lateral fica salva no navegador em **dosya:pdf-sidebar** para outras prévias de PDF.
4. Use **Reduzir**, **Opções de zoom** ou **Ampliar**. O menu oferece **Ajustar à largura**, **Ajustar à página**, 50%, 75%, 100%, 125%, 150% e 200%. Os incrementos de zoom podem chegar a 300%.
5. Selecione **Pesquisar** para buscar texto e percorra os resultados. Rolar atualiza o campo da página atual. Só a página atual e as duas páginas de cada lado mantêm áreas de desenho ativas para controlar o uso de memória.
6. Selecione **Imprimir** só após salvar outros trabalhos. O dosya renderiza todas as páginas na escala 2 em imagens temporárias antes de abrir a janela de impressão do navegador. Documentos longos podem exigir tempo e memória.
7. Use **Baixar** no cabeçalho para salvar o PDF original se a fidelidade da prévia for insuficiente.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visualizador do dosya mostrando onde a identidade do arquivo PDF e o painel de detalhes permanecem visíveis durante a revisão." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O visualizador comum mantém nome, informações de versão e acesso ao download ao redor dos controles específicos de PDF. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Solução de problemas

A mensagem **Não foi possível exibir este PDF**, seguida de **O arquivo pode estar corrompido ou usar recursos não compatíveis.**, significa que o PDF.js não conseguiu abrir o documento. Selecione **Baixar** e teste o original intacto em outro leitor. A primeira página pode demorar por latência da rede, não por corrupção, pois os blocos seguintes são buscados conforme a necessidade.

A impressão é renderizada no dispositivo e não atualiza o arquivo na nuvem. Busca, saltos de página, estado da barra lateral e zoom também mantêm o PDF armazenado e seu histórico de versões intactos.

## Resultado esperado

A barra mostra a contagem correta de páginas, a navegação chega à página solicitada e o zoom ou a busca só atualizam o visualizador. Em caso de falha, é possível baixar o arquivo original sem criar ou substituir dados na nuvem.

## Guias relacionados

- [Controles de prévia de mídia](/files/media-preview-controls)
- [Abra a prévia de arquivos](/files/preview-files)

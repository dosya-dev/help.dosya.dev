---
{
  "articleId": "hc-preview-pdf-load-failure",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas na prévia de um PDF",
  "summary": "Diagnostique falhas na prévia de PDF, use a mensagem exata de erro do visualizador e a ação Baixar e diferencie problemas de acesso ou rede de danos na estrutura do PDF.",
  "category": "files",
  "articleSlug": "preview-pdf-load-failure",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código em 2026-10-14: apps/web/src/components/pdf-viewer/pdf-viewer.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/lib/file-url.ts e apps/api/src/pages/api/files/[id]/raw.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "falha ao carregar prévia de PDF",
    "solução de problemas da prévia de arquivos",
    "ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "b86367bbc7ca3ef505247aebd3b4db866e7d63fd90579dec0b3bfbaedf870ceb"
}
---
O visualizador de PDF web lê o arquivo por intervalos de bytes de 1 MiB e só renderiza páginas próximas da atual. Assim, PDFs grandes podem abrir sem baixar o documento inteiro antes da primeira página.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para recuperar a prévia PDF: conferir a versão, tentar de novo com sessão estável, usar Download no cartão de erro e testar os mesmos bytes em um leitor confiável." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para recuperar a prévia PDF: confira a versão selecionada, tente de novo com sessão estável, use Download no cartão de erro e teste os mesmos bytes em um leitor de PDF confiável. <a class="workflow-map-full" href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Quando o pdf.js não consegue carregar o documento, o visualizador mostra **Não foi possível exibir este PDF** e **O arquivo pode estar corrompido ou usar recursos não compatíveis.** O mesmo cartão oferece **Baixar**. Essa mensagem, sozinha, não identifica se a falha veio dos bytes, da rede, do acesso ou da estrutura do PDF.

## Passo a passo

1. Confira o nome do arquivo e a versão ativa antes de investigar, para não confundir uma revisão antiga com o PDF mais recente.
2. Após uma falha de carregamento, recarregue o visualizador uma vez com a sessão ativa e a conexão estável.
3. Se a prévia mostrar a primeira página, vá à página com o problema relatado e aguarde a renderização das páginas próximas.
4. Quando aparecer **Não foi possível exibir este PDF**, escolha a ação **Baixar** desse cartão.
5. Use **Baixar**, abra os bytes do PDF em um leitor confiável no computador e teste a mesma página.
6. Informe o ID ou o nome do arquivo, a versão, o tamanho, a página com falha e se o arquivo baixado abre. Mantenha o original intacto.

Se o arquivo baixado abrir normalmente, o problema fica restrito à renderização no navegador, à entrega por intervalos ou a um recurso PDF incompatível com o pdf.js. Se outro leitor também rejeitar o mesmo arquivo baixado, obtenha uma nova cópia da origem ou repare-a fora do dosya. Só envie essa cópia como nova versão depois de preservar o original.

## Resultado esperado

O PDF aparece e permite navegar até a página testada, ou o cartão de erro oferece um download intacto para comparar. O diagnóstico diferencia o comportamento da prévia de danos no arquivo de origem armazenado.

## Guias relacionados

- [Abra a prévia de arquivos](/files/preview-files)
- [Resolva prévias incompatíveis](/files/preview-unsupported-download)

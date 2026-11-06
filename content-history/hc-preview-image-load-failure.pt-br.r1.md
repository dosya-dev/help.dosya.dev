---
{
  "articleId": "hc-preview-image-load-failure",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva falhas ao carregar a prévia de uma imagem",
  "summary": "Diagnostique falhas na prévia web no carregamento da miniatura ou do original e na decodificação HEIC. Preserve e teste o arquivo de origem baixado sem editá-lo.",
  "category": "files",
  "articleSlug": "preview-image-load-failure",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código em 2026-10-14: apps/web/src/components/file-preview-image.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/lib/file-url.ts e apps/api/src/pages/api/files/[id]/thumb.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "falha ao carregar prévia de imagem",
    "solução de problemas da prévia de arquivos",
    "ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "eb96dda868c2907bf50946c0e03fe4384b0e419c695eb97cd96e790957029c93"
}
---
O visualizador de imagens web tenta mais de um caminho antes de desistir. Para imagens comuns, solicita a miniatura ao servidor e depois os bytes originais. Para HEIC, pede primeiro uma miniatura WebP e pode recorrer à decodificação no navegador.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para recuperar a prévia de imagem: conferir arquivo e versão, reabrir uma vez, testar o original baixado em app confiável e relatar os fatos exatos da falha." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para recuperar a prévia de imagem: confira arquivo e versão, reabra a imagem uma vez, teste o original baixado em um app de imagens confiável e relate os fatos exatos da falha. <a class="workflow-map-full" href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Se todos os caminhos falharem, o visualizador troca a imagem pelo ícone do tipo de arquivo. Não há um botão específico para tentar de novo nem um erro detalhado de imagem. Abrir outro arquivo ou outra versão reinicia o estado de falha da prévia.

## Passo a passo

1. Na prévia da imagem, confira o nome do arquivo, a versão selecionada e o tamanho exibido no painel de detalhes.
2. Aguarde a sequência de alternativas terminar. Converter HEIC ou carregar um original grande pode demorar mais que carregar uma miniatura comum.
3. Após confirmar que a rede e a sessão estão ativas, feche e reabra a mesma versão da imagem uma vez.
4. Se o ícone substituir a imagem de novo, escolha **Baixar** no cabeçalho para preservar os bytes originais.
5. Abra o download em um app de imagens confiável e confira se o app o decodifica em resolução completa.
6. Informe o nome, a versão, o formato, o tamanho da imagem e se o original baixado abre. Não salve por cima do arquivo de origem durante o diagnóstico.

Se o download funcionar, mas a prévia falhar, há indícios de problema na miniatura ou na decodificação do navegador. Se o download ou a decodificação também falhar, o problema pode envolver acesso, bytes incompletos, extensão enganosa ou corrupção na origem. O limite de memória de 128 MB do Worker pode levar imagens HEIC muito grandes à decodificação no navegador. Essa alternativa é esperada e não significa perda de dados.

## Resultado esperado

A prévia aparece pela miniatura, pelos bytes originais ou pelo caminho HEIC. Caso contrário, o original é baixado intacto e a falha é isolada com detalhes suficientes de versão e formato para investigar.

## Guias relacionados

- [Abra a prévia de arquivos](/files/preview-files)
- [Resolva prévias incompatíveis](/files/preview-unsupported-download)

---
{
  "articleId": "hc-preview-office-processing",
  "locale": "pt-br",
  "revision": 1,
  "title": "Aguarde o processamento da prévia do Office",
  "summary": "Entenda o processamento da prévia do Office, aguarde duas novas tentativas na web ou vinte consultas no celular e escolha Baixar se a conversão não terminar.",
  "category": "files",
  "articleSlug": "preview-office-processing",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código em 2026-10-14: apps/web/src/components/office-preview.tsx, apps/mobile/src/viewer/officePreview.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts e apps/api/src/lib/onlyoffice/convert.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "processamento da prévia do Office",
    "solução de problemas da prévia de arquivos",
    "ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "cb99cf9863553b3f2d8c9bbbbb4749a161c2165e47069041fffe31044bf7b177"
}
---
**Preparando prévia…** indica que outra conversão está usando o bloqueio da versão do arquivo. Enquanto isso, o servidor retorna 503 com **Retry-After: 3**. É um estado temporário, não um pedido para reenviar o documento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho do Office: manter a versão aberta durante as tentativas limitadas, reabrir após expirar o bloqueio de conversão e baixar e relatar a alternativa exata se ela se repetir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho do Office: mantenha a versão selecionada aberta durante as tentativas limitadas, reabra após expirar o bloqueio de conversão e baixe e relate a alternativa exata se ela se repetir. <a class="workflow-map-full" href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O visualizador web faz a requisição inicial e mais duas tentativas. No celular, o visualizador consulta a cada 3 segundos, por até 20 tentativas, correspondendo à duração de 60 segundos do bloqueio de conversão no servidor. Substituir o arquivo repetidamente nesse período cria uma nova versão e outra chave de conversão.

## Passo a passo

1. Deixe o visualizador aberto na versão desejada enquanto **Preparando prévia…** estiver visível.
2. Não envie outro arquivo com o mesmo nome só para reiniciar o processamento. Isso criaria outra versão.
3. Na web, aguarde a requisição inicial e as duas novas tentativas programadas terminarem. No celular, aguarde o ciclo de consultas a cada 3 segundos se encerrar.
4. Quando a prévia em PDF do Office aparecer, confira a versão e um trecho conhecido do conteúdo.
5. Se o visualizador web voltar ao cartão do arquivo ou o celular informar que a prévia demora demais, feche e reabra uma vez depois de o bloqueio de conversão expirar.
6. Use **Baixar** se outra tentativa produzir a mesma alternativa. Depois, informe a versão, o tamanho, o formato do arquivo e a mensagem exata exibida.

Um original acima de 50 MB retorna `too_large` sem conversão. Formato incompatível retorna 415. Falhas do serviço de conversão retornam 502 e a interface oferece uma alternativa, sem continuar consultando indefinidamente. O PDF da versão atual só fica em cache após uma conversão bem-sucedida. Uma tentativa malsucedida não substitui o original do Office.

## Resultado esperado

O processamento gera um PDF da versão intacta do arquivo ou para após tentativas limitadas, com uma alternativa que ainda permite baixar o original. O procedimento não cria uma versão de substituição só para limpar um bloqueio temporário de conversão.

## Guias relacionados

- [Abra a prévia de arquivos](/files/preview-files)
- [Resolva prévias incompatíveis](/files/preview-unsupported-download)

---
{
  "articleId": "hc-map-expand-clusters",
  "locale": "pt-br",
  "revision": 1,
  "title": "Amplie e expanda agrupamentos de fotos no mapa",
  "summary": "Expanda agrupamentos de marcadores, entenda o zoom e coordenadas idênticas nos clientes do dosya e abra o arquivo ou pasta correto com segurança.",
  "category": "files",
  "articleSlug": "map-expand-clusters",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em 2026-10-14 com apps/web/src/lib/map-cluster.ts, apps/web/src/pages/map.tsx, apps/desktop/src/renderer/pages/MapPage.tsx e apps/mobile/src/map/mapHtml.generated.ts. A interação com agrupamentos em produção não foi repetida.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "expandir agrupamentos no mapa",
    "fluxos do mapa de fotos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "52e1d69d7daaa4cb9a4e17650d479a4af23f8625992b3f2503b44dff105a44d9"
}
---
O mapa agrupa coordenadas próximas para não sobrepor centenas de controles numa área densa. O indicador conta itens no agrupamento. Valores acima de 999 usam milhares inteiros abreviados, como `1k`.

<figure class="help-screenshot"><a href="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp"><img src="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp" alt="Fluxo de expansão de agrupamento: marcador numerado, zoom automático, marcadores separados e alternativa para coordenadas idênticas." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Selecione um agrupamento numerado para ampliar seus membros. Use a alternativa quando vários itens tiverem a mesma coordenada e não puderem se separar. <a href="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Mapa** e ache um marcador com contagem maior que um.
2. Selecione o agrupamento. O dosya calcula um nível de expansão e move o mapa até ele. No celular, a animação dura 350 milissegundos.
3. Selecione de novo se ainda puder expandir. O agrupamento usa raio de 60 pixels e para de calcular novos níveis de expansão após o zoom 16.
4. Ao aparecerem marcadores individuais, escolha a miniatura ou o ícone do item desejado, seja arquivo ou pasta.
5. Se o agrupamento não ampliar mais, os membros têm a mesma coordenada ou continuam no raio de 60 pixels no zoom 16. Na web e no computador, selecionar o agrupamento abre o primeiro arquivo entre os itens de amostra. Se a amostra tiver só pastas, nada acontece. O celular abre o primeiro item individual, que pode ser arquivo ou pasta.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referência do app para celular do dosya: selecionar agrupamento que anima até o zoom de expansão antes de abrir um marcador individual." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>O celular expande um agrupamento separável com movimento de 350 ms e depois abre o item individual escolhido na tela de arquivo ou pasta. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Posições próximas se dividem em agrupamentos menores e marcadores individuais com o aumento do zoom. A web e o computador montam a capa com até seis itens de amostra, preferindo miniatura de foto raster quando houver. Um agrupamento só de origens do envio aproximadas pode não se separar porque os itens podem compartilhar a mesma coordenada de rede.

Selecionar agrupamentos nunca edita coordenadas nem conteúdo de arquivos. Só desloca o mapa ou abre um item individual conforme o comportamento da plataforma descrito acima.

## Solução de problemas

- **A contagem não se divide após ampliar várias vezes.** Os itens têm a mesma coordenada ou continuam próximos demais para o raio de 60 pixels no zoom 16. Use a alternativa da plataforma ou abra Arquivos e identifique por pasta e nome.
- **Um agrupamento só de pastas não abre na web ou computador.** A alternativa busca um arquivo na amostra. Ajuste zoom, filtro de pasta ou data, ou abra a pasta por Arquivos.
- **O marcador esperado está fora do agrupamento.** Limpe datas restritivas ou escolha uma pasta mais ampla. Arquivos ocultos, excluídos e bloqueados não estão nos dados do mapa.
- **Envios aproximados dominam um ponto.** Desative **Mostrar locais aproximados** na web ou no computador para deixar visíveis os marcadores EXIF GPS.

## Guias relacionados

- [Explore arquivos no mapa](/files/file-map)
- [Visualize arquivos](/files/preview-files)

---
{
  "articleId": "hc-desktop-map-clusters",
  "locale": "pt-br",
  "revision": 1,
  "title": "Expanda um agrupamento de fotos no computador",
  "summary": "Abra agrupamentos densos no mapa do computador, entenda o limite de agrupamento no zoom 16 e os indicadores de quantidade e lide com arquivos nas mesmas coordenadas.",
  "category": "desktop",
  "articleSlug": "desktop-map-clusters",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código local conferido em 2026-10-14 com apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-cluster.ts, apps/desktop/src/renderer/lib/map/map-pins.ts e apps/desktop/tests/e2e/map.spec.ts. Conferidos raio de 60 pixels, zoom máximo de agrupamento 16, expansão, alternativa para pontos coincidentes, seis amostras representativas, contagens compactas e marcadores só da área visível do mapa. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "agrupamentos do mapa no computador",
    "computador mapa duplicatas e mídia",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "0c2661b46c2555955bba403bacd92d5ba237361fe1d69994e05b6f431aedbf1c"
}
---
O mapa do computador agrupa marcadores próximos para manter áreas densas utilizáveis. Usa um **raio de 60 pixels** até o zoom **16** e recalcula os agrupamentos para a área visível do mapa ao deslocar ou mudar o zoom.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" alt="Agrupamento em Map no computador expandindo até marcadores individuais, com alternativa para coordenadas idênticas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Selecionar um agrupamento aumenta o zoom até separar os marcadores ou abrir um arquivo pela alternativa para coordenadas idênticas. <a class="workflow-map-full" href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Abra **Mapa** com pelo menos dois itens visíveis com localizações próximas. Agrupamentos podem incluir posições EXIF exatas e posições aproximadas do IP do envio quando **Mostrar locais aproximados** está ativo.

## Etapas

1. Encontre um agrupamento numerado. Contagens até 999 são exibidas por inteiro. Acima disso, são abreviadas em milhares: 1.000 aparece como **1k**.
2. Selecione o agrupamento. O mapa faz uma transição suave até o zoom de expansão do Supercluster quando os itens podem se separar.
3. Repita até aparecerem marcadores individuais. Selecione um de arquivo para abrir o visualizador ou um de pasta para navegar até ela.
4. Desloque o mapa e veja que só aparecem marcadores dentro dos limites atuais. O agrupamento pode mudar conforme a área visível do mapa ou o zoom.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Interface do espaço de trabalho do dosya ao redor de Map no computador, para explorar marcadores agrupados." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Selecionar um marcador individual sai de Map para o visualizador do arquivo ou a lista da pasta correspondente. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Um agrupamento pode usar até seis itens representativos internamente. O mapa dá preferência a uma foto em formato raster como capa, quando disponível. Essas amostras não limitam o número no indicador.

## Resultado esperado

Um agrupamento normal se expande até separar marcadores, sem mudar coordenadas ou metadados dos arquivos. A navegação no mapa continua somente leitura.

## Solução de problemas

Itens nas mesmas coordenadas não podem ser separados espacialmente, mesmo no limite de agrupamento. Se um desses agrupamentos contiver um arquivo, selecioná-lo na expansão máxima abre o primeiro arquivo da amostra como alternativa prática.

Se um agrupamento sumir após mudar o zoom ou deslocar o mapa, volte aos limites anteriores ou limpe os filtros de pasta e data. Desativar locais aproximados também pode remover todos os itens de um agrupamento do IP do envio.

## Guias relacionados

- [Explore o mapa](/files/file-map)
- [Revise duplicatas](/files/review-duplicates)

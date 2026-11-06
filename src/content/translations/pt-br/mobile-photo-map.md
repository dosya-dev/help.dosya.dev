---
{
  "articleId": "hc-mobile-photo-map",
  "locale": "pt-br",
  "revision": 1,
  "title": "Explorar fotos com localização no mapa do celular",
  "summary": "Use os marcadores e agrupamentos do mapa do espaço de trabalho no celular, entenda o cache de dados de cinco minutos e abra o arquivo ou a pasta correta a partir de um local.",
  "category": "files",
  "articleSlug": "mobile-photo-map",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 com base em apps/mobile/app/map.tsx, apps/mobile/src/map/api.ts, apps/mobile/src/map/map-page/main.js, apps/mobile/src/map/mapHtml.generated.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "mapa de fotos no celular",
    "ferramentas de arquivos no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "f36fd3ad8acff0c2c94f5658dd4770913f8b5a1349e71fcb5959f6ca1e92b823"
}
---
O **Mapa** no celular exibe arquivos e pastas do espaço de trabalho que têm coordenadas. Só envia ID, longitude, latitude e tipo à página local do mapa. Os marcadores não contêm nomes de arquivo nem miniaturas de fotos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" alt="Mapa de fotos: seleção do espaço de trabalho, expansão de agrupamento ou abertura do primeiro item pelo tipo, abertura de marcador e conferência separada de arquivo ou pasta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mapa de fotos: confirme o espaço de trabalho, expanda um agrupamento ou abra o primeiro item retornado e confira o destino como arquivo ou pasta conforme o tipo registrado no marcador. <a class="workflow-map-full" href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

A consulta dos marcadores trata os dados em cache como atuais por 5 minutos. É um prazo para reutilizá-los, não um intervalo de atualização automática. O mapa enquadra os marcadores uma vez por espaço de trabalho e preserva o deslocamento e o zoom ajustados manualmente ao buscar os dados novamente.

## Etapas

1. Confirme o espaço de trabalho ativo e abra **Ajustes** → **Mapa**.
2. Aguarde o mapa e a consulta dos marcadores. Se houver pontos, leia o indicador **_N_ no mapa**.
3. Desloque o mapa e ajuste o zoom até a área esperada. Toque em um agrupamento para aproximar, mesmo sem nomes de lugares ou sem mapa base.
4. Se o agrupamento não puder se expandir além do limite de zoom do agrupamento, toque nele para abrir o primeiro item retornado, que pode ser um arquivo ou uma pasta.
5. Toque em um marcador de localização para abri-lo. O dosya usa o tipo registrado para escolher a tela de arquivo ou pasta.
6. Para um arquivo, confira o nome, a prévia e os detalhes. Para uma pasta, confira o título e o conteúdo antes de agir.

### Como os agrupamentos funcionam

O MapLibre agrupa coordenadas próximas em um raio de 60 pixels. Com zoom alto, itens nas mesmas coordenadas não se separam em pontos distintos. Nesse caso, tocar nele abre o primeiro item do agrupamento conforme seu tipo registrado. O destino pode ser um visualizador de arquivo ou uma pasta. Volte ao mapa ou use a lista de arquivos para conferir os demais.

A tela mostra a contagem dos marcadores exibidos, sem a divisão do servidor entre GPS, aproximados e pendentes. **Sem fotos com localização** indica uma consulta bem-sucedida sem marcadores. **Mapa não carregado.** indica falha na requisição do espaço de trabalho ou da rede e oferece **Repetir**.

### Sem mapa base ou com envios recentes

O dosya verifica o mapa base separadamente. Se suas partes não estiverem disponíveis, exibe um fundo liso claro ou escuro e mantém as coordenadas. Locais recém-enviados ou recém-identificados pela verificação não iniciam um temporizador de cinco minutos. Depois que o cache ficar desatualizado, abrir novamente a tela Mapa pode buscar os dados de novo. Depois de um erro na requisição, **Repetir** refaz a consulta dos marcadores imediatamente.

## Resultado esperado

O mapa exibe os itens localizados do espaço de trabalho ativo, expande agrupamentos comuns e abre o arquivo ou a pasta correspondente ao tocar no marcador. A falta de nomes de lugares, miniaturas ou partes do mapa base não impede navegar pelos marcadores.

## Guias relacionados

- [Navegar pelos arquivos no celular](/files/mobile-browse-files)
- [Revisar duplicatas](/files/review-duplicates)
